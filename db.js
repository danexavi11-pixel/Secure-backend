import mongoose from 'mongoose';

const uri = "mongodb+srv://Aliceuser:Dane.xavi.11@mybackend.uztzqgd.mongodb.net/myapp?appName=Mybackend";

async function connectDB() {
  try {
    await mongoose.connect(uri);
    console.log("MongoDB connected successfully");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  }
}

export { connectDB };
