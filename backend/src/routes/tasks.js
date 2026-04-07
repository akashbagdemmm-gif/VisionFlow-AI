import { Router } from 'express';
import Task from '../models/Task.js';
import { isMongoReady } from '../config/db.js';
import { memory } from '../store/memory.js';

const router = Router();

router.get('/', async (req, res) => {
  if (isMongoReady()) {
    const tasks = await Task.find({ userId: req.user.userId }).sort({ createdAt: -1 });
    return res.json(tasks);
  }

  res.json(memory.tasks.filter((t) => t.userId === req.user.userId));
});

router.post('/', async (req, res) => {
  const payload = { userId: req.user.userId, title: req.body.title, status: req.body.status || 'todo', nodeId: req.body.nodeId };

  if (isMongoReady()) {
    const task = await Task.create(payload);
    return res.status(201).json(task);
  }

  const task = { _id: crypto.randomUUID(), ...payload, createdAt: new Date().toISOString() };
  memory.tasks.push(task);
  return res.status(201).json(task);
});

router.put('/:id', async (req, res) => {
  if (isMongoReady()) {
    const updated = await Task.findOneAndUpdate({ _id: req.params.id, userId: req.user.userId }, req.body, { new: true });
    return updated ? res.json(updated) : res.status(404).json({ message: 'Task not found' });
  }

  const idx = memory.tasks.findIndex((t) => t._id === req.params.id && t.userId === req.user.userId);
  if (idx === -1) return res.status(404).json({ message: 'Task not found' });
  memory.tasks[idx] = { ...memory.tasks[idx], ...req.body };
  return res.json(memory.tasks[idx]);
});

router.delete('/:id', async (req, res) => {
  if (isMongoReady()) {
    const result = await Task.deleteOne({ _id: req.params.id, userId: req.user.userId });
    return res.json({ deleted: result.deletedCount === 1 });
  }

  const before = memory.tasks.length;
  memory.tasks = memory.tasks.filter((t) => !(t._id === req.params.id && t.userId === req.user.userId));
  return res.json({ deleted: memory.tasks.length < before });
});

export default router;
