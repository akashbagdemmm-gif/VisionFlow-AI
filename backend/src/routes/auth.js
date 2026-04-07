import { Router } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { isMongoReady } from '../config/db.js';
import { memory } from '../store/memory.js';

const router = Router();

router.post('/signup', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: 'All fields are required' });

  if (isMongoReady()) {
    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ message: 'User already exists' });
    const user = await User.create({ name, email, password });
    return res.status(201).json({ id: user._id, email: user.email });
  }

  const exists = memory.users.find((u) => u.email === email);
  if (exists) return res.status(409).json({ message: 'User already exists' });
  const user = { _id: crypto.randomUUID(), name, email, password };
  memory.users.push(user);
  return res.status(201).json({ id: user._id, email: user.email });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const user = isMongoReady()
    ? await User.findOne({ email, password })
    : memory.users.find((u) => u.email === email && u.password === password);

  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign({ userId: user._id, email: user.email }, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '1d' });
  res.json({ token });
});

export default router;
