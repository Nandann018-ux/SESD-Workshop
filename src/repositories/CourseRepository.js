const Course = require('../models/Course');

class CourseRepository {
  constructor() {
    this.courses = [];
    this.nextId = 1;
  }

  create(data) {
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

  findById(id) {
    return this.courses.find((c) => c.id === Number(id)) ?? null;
  }

  findAll() {
    return [...this.courses];
  }

  update(id, data) {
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

  delete(id) {
    const i = this.courses.findIndex((c) => c.id === Number(id));
    if (i === -1) return false;
    this.courses.splice(i, 1);
    return true;
  }
}

module.exports = new CourseRepository();
