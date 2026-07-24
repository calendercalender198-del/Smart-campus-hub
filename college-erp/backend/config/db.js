const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/college-erp");
    console.log("MongoDB connected successfully");
  } catch (err) {
    console.warn("MongoDB connection warning (offline mode enabled):", err.message);
  }
};

module.exports = connectDB;

