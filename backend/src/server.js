import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import authRoutes from './routes/auth.js';
import goalsRoutes from './routes/goals.js';
import tasksRoutes from './routes/tasks.js';
import auth from './middleware/auth.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (_, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes);
app.use('/api/goals', auth, goalsRoutes);
app.use('/api/tasks', auth, tasksRoutes);

const port = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(port, () => console.log(`VisionFlow API running on ${port}`));
});
