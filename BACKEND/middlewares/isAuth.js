import e from "express";
import jwt from "jsonwebtoken";

const isAuth = async (req, res, next) => {
    try {
        const token = req.cookies.token
        if (!token) {
            return res.status(400).json({ message: "token not found" });
        }
        const verifiToken = await jwt.verify(token, process.env.JWT_SECRET);
        req.userId = verifiToken.userId;

        next();


    } catch (error) {
        return res.status(500).json({ message: "Internal server error", error: error.message });
    }
}

export default isAuth;
