import { Router } from 'express';
import Node from '../models/Node.js';
import { isMongoReady } from '../config/db.js';
import { memory } from '../store/memory.js';

const router = Router();

router.get('/', async (req, res) => {
  if (isMongoReady()) {
    const goals = await Node.find({ userId: req.user.userId }).sort({ createdAt: -1 });
    return res.json(goals);
  }

  return res.json(memory.nodes.filter((g) => g.userId === req.user.userId));
});

router.post('/', async (req, res) => {
  const payload = { userId: req.user.userId, title: req.body.title, description: req.body.description || '' };

  if (isMongoReady()) {
    const goal = await Node.create(payload);
    return res.status(201).json(goal);
  }

  const goal = { _id: crypto.randomUUID(), ...payload, createdAt: new Date().toISOString() };
  memory.nodes.push(goal);
  return res.status(201).json(goal);
});

router.put('/:id', async (req, res) => {
  if (isMongoReady()) {
    const updated = await Node.findOneAndUpdate({ _id: req.params.id, userId: req.user.userId }, req.body, { new: true });
    return updated ? res.json(updated) : res.status(404).json({ message: 'Goal not found' });
  }

  const idx = memory.nodes.findIndex((g) => g._id === req.params.id && g.userId === req.user.userId);
  if (idx === -1) return res.status(404).json({ message: 'Goal not found' });
  memory.nodes[idx] = { ...memory.nodes[idx], ...req.body };
  return res.json(memory.nodes[idx]);
});

router.delete('/:id', async (req, res) => {
  if (isMongoReady()) {
    const result = await Node.deleteOne({ _id: req.params.id, userId: req.user.userId });
    return res.json({ deleted: result.deletedCount === 1 });
  }

  const before = memory.nodes.length;
  memory.nodes = memory.nodes.filter((g) => !(g._id === req.params.id && g.userId === req.user.userId));
  return res.json({ deleted: memory.nodes.length < before });
});

export default router;
