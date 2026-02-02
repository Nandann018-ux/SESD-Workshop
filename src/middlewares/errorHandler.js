const { ValidationError } = require('../utils/validation');

function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  if (err instanceof ValidationError) return res.status(400).json({ error: err.message });
  if (err.name === 'NotFoundError') return res.status(404).json({ error: err.message });
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
}

module.exports = errorHandler;
