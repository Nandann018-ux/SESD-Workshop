export interface ICourse {
  id: number;
  title: string;
  description: string;
  duration: number;
  price: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCourseInput {
  title: string;
  description?: string;
  duration: number;
  price: number;
}

export interface UpdateCourseInput {
  title?: string;
  description?: string;
  duration?: number;
  price?: number;
}

export class Course implements ICourse {
  id: number;
  title: string;
  description: string;
  duration: number;
  price: number;
  createdAt: string;
  updatedAt: string;

  constructor(data: Partial<ICourse> & { title: string; duration: number; price: number }) {
    this.id = data.id!;
    this.title = data.title;
    this.description = data.description ?? '';
    this.duration = data.duration;
    this.price = data.price;
    this.createdAt = data.createdAt!;
    this.updatedAt = data.updatedAt!;
  }
}
