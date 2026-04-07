import mongoose from 'mongoose';

const NodeSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, default: '' }
}, { timestamps: true });

export default mongoose.model('Node', NodeSchema);
