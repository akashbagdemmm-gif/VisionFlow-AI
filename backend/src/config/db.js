import mongoose from 'mongoose';

let mongoReady = false;

export async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.warn('MONGO_URI not set, running with in-memory fallback.');
    return;
  }

  try {
    await mongoose.connect(uri, { dbName: 'visionflow' });
    mongoReady = true;
    console.log('MongoDB connected');
  } catch (error) {
    console.warn(`MongoDB unavailable (${error.message}), using in-memory fallback.`);
  }
}

export function isMongoReady() {
  return mongoReady;
}
