import mongoose from 'mongoose';

// ✅ دالة الاتصال ب MongoDB
export async function connectMongo(url) {
  if (!url) {
    throw new Error('❌ MONGO_URL is required');
  }

  try {
    await mongoose.connect(url, { dbName: 'freelance_hub' });
    console.log('✅ MongoDB connected successfully');
  } catch (err) {
    console.error('❌ Failed to connect to MongoDB:', err.message);
    process.exit(1);
  }
}
