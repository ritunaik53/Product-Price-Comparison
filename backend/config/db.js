import mongoose from "mongoose";

const connectDB = async () => {
  console.log("CONNECT_DB FUNCTION CALLED");

  try {
    console.log("Trying to connect to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000, // force timeout
    });
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("DB Error:", error);
    process.exit(1);
  }
};

export default connectDB;
