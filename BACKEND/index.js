import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";
import userRouter from "./routes/user.routes.js";


dotenv.config();

const app = express();

const startServer = async () => {
    try {
        await connectDB();
        const port = process.env.PORT || 5000;
        app.use(express.json())
        app.use(cookieParser())
        app.use("/api/auth",authRouter)
        app.use("/api/user",userRouter) 

        app.listen(port, () => {
            console.log("Server running on port " + port);
        });
    } catch (err) {
        console.error("Failed to start server:", err.message);
        process.exit(1);
    }
};

startServer();