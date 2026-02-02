import courseRepository from '../repositories/CourseRepository';
import { validateCreateCourse, validateUpdateCourse } from '../utils/validation';
import { ICourse } from '../models/Course';

export class NotFoundError extends Error {
  statusCode = 404;
  constructor(message: string) {
    super(message);
    this.name = 'NotFoundError';
  }
}

export interface ListOptions {
  page?: string;
  limit?: string;
  sortBy?: string;
  order?: string;
}

export interface ListResult {
  items: ICourse[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

const SORT_FIELDS = ['price', 'createdAt'] as const;

class CourseService {
  create(data: unknown): ICourse {
    return courseRepository.create(validateCreateCourse(data));
  }

  getById(id: string | number): ICourse {
    const course = courseRepository.findById(id);
    if (!course) throw new NotFoundError(`Course with id ${id} not found`);
    return course;
  }

  getAll(options: ListOptions = {}): ListResult {
    const page = Math.max(1, parseInt(options.page ?? '', 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(options.limit ?? '', 10) || 10));
    const sortBy = options.sortBy && SORT_FIELDS.includes(options.sortBy as typeof SORT_FIELDS[number]) ? options.sortBy : 'createdAt';
    const order = options.order === 'asc' ? 1 : -1;
    const courses = courseRepository.findAll();
    const sorted = [...courses].sort((a, b) => {
      const aVal = sortBy === 'createdAt' ? new Date(a[sortBy]).getTime() : (a[sortBy as keyof ICourse] as number);
      const bVal = sortBy === 'createdAt' ? new Date(b[sortBy]).getTime() : (b[sortBy as keyof ICourse] as number);
      return order * (aVal > bVal ? 1 : aVal < bVal ? -1 : 0);
    });
    const total = sorted.length;
    const start = (page - 1) * limit;
    return {
      items: sorted.slice(start, start + limit),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  update(id: string | number, data: unknown): ICourse {
    if (!courseRepository.findById(id)) throw new NotFoundError(`Course with id ${id} not found`);
    const validated = validateUpdateCourse(data);
    if (Object.keys(validated).length === 0) return courseRepository.findById(id)!;
    return courseRepository.update(id, validated)!;
  }

  delete(id: string | number): { deleted: true; id: number } {
    if (!courseRepository.delete(id)) throw new NotFoundError(`Course with id ${id} not found`);
    return { deleted: true, id: Number(id) };
  }
}

export default new CourseService();
