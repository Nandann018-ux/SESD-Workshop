import express from 'express';
import courseRoutes from './routes/courseRoutes';
import errorHandler from './middlewares/errorHandler';

const app = express();
app.use(express.json());
app.use('/api/courses', courseRoutes);
app.use(errorHandler);
export default app;
