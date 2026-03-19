import mongoose from 'mongoose';

export async function connectDB() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ecommerce_backend';

  await mongoose.connect(mongoUri);
  console.log(`MongoDB conectado: ${mongoUri}`);
}
