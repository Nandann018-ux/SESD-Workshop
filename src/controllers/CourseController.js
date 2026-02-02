const courseService = require('../services/CourseService');

function handle(fn) {
  return (req, res, next) => {
    try {
      fn(req, res);
    } catch (err) {
      next(err);
    }
  };
}

class CourseController {
  create(req, res) {
    res.status(201).json(courseService.create(req.body));
  }

  getById(req, res) {
    res.json(courseService.getById(req.params.id));
  }

  getAll(req, res) {
    res.json(courseService.getAll(req.query));
  }

  update(req, res) {
    res.json(courseService.update(req.params.id, req.body));
  }

  delete(req, res) {
    res.json(courseService.delete(req.params.id));
  }
}

const c = new CourseController();
module.exports = {
  create: handle(c.create.bind(c)),
  getById: handle(c.getById.bind(c)),
  getAll: handle(c.getAll.bind(c)),
  update: handle(c.update.bind(c)),
  delete: handle(c.delete.bind(c)),
};
