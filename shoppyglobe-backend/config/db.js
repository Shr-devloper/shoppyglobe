import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.example.MONGO_URI);
    console.log("MongoDB Connected");
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
};

export default connectDB;
