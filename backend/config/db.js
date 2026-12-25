const mongoose = require("mongoose");

const connectDB = async () => {
  // Reuse an active connection (important for serverless deployments like Vercel)
  if (mongoose.connection.readyState === 1) {
    return;
  }

  const mongoURI = process.env.MONGO_URI;

  if (!mongoURI) {
    throw new Error("MONGO_URI is not defined in the .env file");
  }

  try {
    const conn = await mongoose.connect(mongoURI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    throw error;
  }
};

module.exports = connectDB;
