class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
    this.statusCode = 400;
  }
}

function validateCreateCourse(data) {
  if (!data.title || typeof data.title !== 'string') throw new ValidationError('Title is required and must be a string');
  const title = data.title.trim();
  if (!title) throw new ValidationError('Title cannot be empty');
  if (data.description !== undefined && typeof data.description !== 'string') throw new ValidationError('Description must be a string');
  if (typeof data.duration !== 'number' || data.duration <= 0) throw new ValidationError('Duration must be a positive number');
  if (typeof data.price !== 'number' || data.price < 0) throw new ValidationError('Price must be a non-negative number');
  return { title, description: data.description?.trim() ?? '', duration: data.duration, price: data.price };
}

function validateUpdateCourse(data) {
  const result = {};
  if (data.title !== undefined) {
    if (typeof data.title !== 'string') throw new ValidationError('Title must be a string');
    const t = data.title.trim();
    if (!t) throw new ValidationError('Title cannot be empty');
    result.title = t;
  }
  if (data.description !== undefined) {
    if (typeof data.description !== 'string') throw new ValidationError('Description must be a string');
    result.description = data.description.trim();
  }
  if (data.duration !== undefined) {
    if (typeof data.duration !== 'number' || data.duration <= 0) throw new ValidationError('Duration must be a positive number');
    result.duration = data.duration;
  }
  if (data.price !== undefined) {
    if (typeof data.price !== 'number' || data.price < 0) throw new ValidationError('Price must be a non-negative number');
    result.price = data.price;
  }
  return result;
}

module.exports = { ValidationError, validateCreateCourse, validateUpdateCourse };
