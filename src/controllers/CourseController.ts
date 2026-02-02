import { Request, Response, NextFunction } from 'express';
import courseService, { ListOptions } from '../services/CourseService';

function handle(fn: (req: Request, res: Response) => void) {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      fn(req, res);
    } catch (err) {
      next(err);
    }
  };
}

class CourseController {
  create(req: Request, res: Response): void {
    res.status(201).json(courseService.create(req.body));
  }

  getById(req: Request, res: Response): void {
    res.json(courseService.getById(req.params.id));
  }

  getAll(req: Request, res: Response): void {
    res.json(courseService.getAll(req.query as ListOptions));
  }

  update(req: Request, res: Response): void {
    res.json(courseService.update(req.params.id, req.body));
  }

  delete(req: Request, res: Response): void {
    res.json(courseService.delete(req.params.id));
  }
}

const c = new CourseController();
export default {
  create: handle(c.create.bind(c)),
  getById: handle(c.getById.bind(c)),
  getAll: handle(c.getAll.bind(c)),
  update: handle(c.update.bind(c)),
  delete: handle(c.delete.bind(c)),
};
