import mongoose from 'mongoose';

const TaskSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  nodeId: { type: String },
  title: { type: String, required: true },
  status: { type: String, enum: ['todo', 'in_progress', 'done'], default: 'todo' }
}, { timestamps: true });

export default mongoose.model('Task', TaskSchema);
