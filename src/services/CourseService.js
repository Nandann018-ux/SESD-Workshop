const courseRepository = require('../repositories/CourseRepository');
const { validateCreateCourse, validateUpdateCourse } = require('../utils/validation');

class NotFoundError extends Error {
  constructor(message) {
    super(message);
    this.name = 'NotFoundError';
    this.statusCode = 404;
  }
}

const SORT_FIELDS = ['price', 'createdAt'];

class CourseService {
  create(data) {
    return courseRepository.create(validateCreateCourse(data));
  }

  getById(id) {
    const course = courseRepository.findById(id);
    if (!course) throw new NotFoundError(`Course with id ${id} not found`);
    return course;
  }

  getAll(options = {}) {
    const page = Math.max(1, parseInt(options.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(options.limit, 10) || 10));
    const sortBy = SORT_FIELDS.includes(options.sortBy) ? options.sortBy : 'createdAt';
    const order = options.order === 'asc' ? 1 : -1;
    let courses = courseRepository.findAll();
    courses.sort((a, b) => {
      const aVal = sortBy === 'createdAt' ? new Date(a[sortBy]) : a[sortBy];
      const bVal = sortBy === 'createdAt' ? new Date(b[sortBy]) : b[sortBy];
      return order * (aVal > bVal ? 1 : aVal < bVal ? -1 : 0);
    });
    const total = courses.length;
    const start = (page - 1) * limit;
    return { items: courses.slice(start, start + limit), total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  update(id, data) {
    if (!courseRepository.findById(id)) throw new NotFoundError(`Course with id ${id} not found`);
    const validated = validateUpdateCourse(data);
    if (Object.keys(validated).length === 0) return courseRepository.findById(id);
    return courseRepository.update(id, validated);
  }

  delete(id) {
    if (!courseRepository.delete(id)) throw new NotFoundError(`Course with id ${id} not found`);
    return { deleted: true, id: Number(id) };
  }
}

module.exports = new CourseService();
