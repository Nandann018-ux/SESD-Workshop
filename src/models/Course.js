class Course {
  constructor({ id, title, description, duration, price, createdAt, updatedAt }) {
    this.id = id;
    this.title = title;
    this.description = description ?? '';
    this.duration = duration;
    this.price = price;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}

module.exports = Course;
