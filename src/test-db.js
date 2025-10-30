import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

async function testConnection() {
  try {
    await mongoose.connect(process.env.MONGO_URL, {
      dbName: 'freelance_hub'
    });
    console.log('✅ MongoDB connected successfully!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Failed to connect to MongoDB', err);
    process.exit(1);
  }
}

testConnection();
