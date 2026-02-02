export class ValidationError extends Error {
  statusCode = 400;
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

export function validateCreateCourse(data: unknown): { title: string; description: string; duration: number; price: number } {
  const d = data as Record<string, unknown>;
  if (!d.title || typeof d.title !== 'string') throw new ValidationError('Title is required and must be a string');
  const title = (d.title as string).trim();
  if (!title) throw new ValidationError('Title cannot be empty');
  if (d.description !== undefined && typeof d.description !== 'string') throw new ValidationError('Description must be a string');
  if (typeof d.duration !== 'number' || d.duration <= 0) throw new ValidationError('Duration must be a positive number');
  if (typeof d.price !== 'number' || d.price < 0) throw new ValidationError('Price must be a non-negative number');
  return {
    title,
    description: (d.description as string)?.trim() ?? '',
    duration: d.duration as number,
    price: d.price as number,
  };
}

export function validateUpdateCourse(data: unknown): Partial<{ title: string; description: string; duration: number; price: number }> {
  const d = data as Record<string, unknown>;
  const result: Partial<{ title: string; description: string; duration: number; price: number }> = {};
  if (d.title !== undefined) {
    if (typeof d.title !== 'string') throw new ValidationError('Title must be a string');
    const t = (d.title as string).trim();
    if (!t) throw new ValidationError('Title cannot be empty');
    result.title = t;
  }
  if (d.description !== undefined) {
    if (typeof d.description !== 'string') throw new ValidationError('Description must be a string');
    result.description = (d.description as string).trim();
  }
  if (d.duration !== undefined) {
    if (typeof d.duration !== 'number' || d.duration <= 0) throw new ValidationError('Duration must be a positive number');
    result.duration = d.duration as number;
  }
  if (d.price !== undefined) {
    if (typeof d.price !== 'number' || d.price < 0) throw new ValidationError('Price must be a non-negative number');
    result.price = d.price as number;
  }
  return result;
}
