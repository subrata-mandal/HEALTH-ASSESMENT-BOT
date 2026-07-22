import mongoose from "mongoose";
import dotenv from "dotenv";


dotenv.config();



const connectDB = async () => {
    const maxRetries = 5;
    let retries = 0;

    while (retries < maxRetries) {
        try {
            await mongoose.connect(process.env.MONGO_URI, {
                serverSelectionTimeoutMS: 5000,
            });
            console.log(process.env.MONGO_URI)
            console.log("✓ MongoDB Connected Successfully");
            return;
        } catch (err) {
            retries++;
            console.error(`MongoDB Connection Error (Attempt ${retries}/${maxRetries}):`, err.message);
            if (retries < maxRetries) {
                console.log(`Retrying in 2 seconds...`);
                await new Promise(resolve => setTimeout(resolve, 2000));
            }
        }
    }
    const message = "MongoDB connection failed after maximum retries.";
    console.error("⚠", message);
    console.error("Make sure MongoDB is running or update MONGO_URI in .env");
    throw new Error(message);
};

export default connectDB;