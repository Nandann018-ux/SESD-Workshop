import { Course, ICourse } from '../models/Course';

export type CreateCourseData = Pick<ICourse, 'title' | 'description' | 'duration' | 'price'>;
export type UpdateCourseData = Partial<CreateCourseData>;

class CourseRepository {
  private courses: ICourse[] = [];
  private nextId = 1;

  create(data: CreateCourseData): ICourse {
    const now = new Date().toISOString();
    const course = new Course({
      id: this.nextId++,
      title: data.title,
      description: data.description ?? '',
      duration: data.duration,
      price: data.price,
      createdAt: now,
      updatedAt: now,
    });
    this.courses.push(course);
    return course;
  }

  findById(id: string | number): ICourse | null {
    return this.courses.find((c) => c.id === Number(id)) ?? null;
  }

  findAll(): ICourse[] {
    return [...this.courses];
  }

  update(id: string | number, data: UpdateCourseData): ICourse | null {
    const course = this.findById(id);
    if (!course) return null;
    const now = new Date().toISOString();
    course.title = data.title ?? course.title;
    course.description = data.description ?? course.description;
    course.duration = data.duration ?? course.duration;
    course.price = data.price ?? course.price;
    course.updatedAt = now;
    return course;
  }

  delete(id: string | number): boolean {
    const i = this.courses.findIndex((c) => c.id === Number(id));
    if (i === -1) return false;
    this.courses.splice(i, 1);
    return true;
  }
}

export default new CourseRepository();
