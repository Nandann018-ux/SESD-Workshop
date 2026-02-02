const express = require('express');
const courseRoutes = require('./routes/courseRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();
app.use(express.json());
app.use('/api/courses', courseRoutes);
app.use(errorHandler);
module.exports = app;
