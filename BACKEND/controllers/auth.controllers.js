import User from "../models/user.models.js";
import bcrypt from "bcryptjs";
import gentoken from "../config/token.js";

 export const signUp = async (req, res) => {
    try {
        const { username, email, password } = req.body; 

        const existEmail = await User.findOne({ email });
        if (existEmail) {
            return res.status(400).json({ message: "Email already exists" });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters long" })

        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user= await User.create({
            username,
            email,
            password: hashedPassword
        });

        const token = await gentoken(user._id);

        res.cookie("token", token, {
            httpOnly: true,
            secure: false, // Set to true in production
            sameSite: "strict",
            maxAge:7 * 24 * 60 * 60 * 1000 // 7 day
        });

        return res.status(201).json({ message: "User registered successfully", user, token });


    } catch (error) {
        return res.status(500).json({ message: "Internal server error", error: error.message });
    }
}

export const login = async (req, res) => {
    try {
        const {email, password } = req.body; 

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password" });
        }

        const token = await gentoken(user._id);

        res.cookie("token", token, {
            httpOnly: true,
            secure: false, // Set to true in production
            sameSite: "strict",
            maxAge:7 * 24 * 60 * 60 * 1000 // 7 day
        });

        return res.status(200).json({ message: "Login successful", user, token });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error", error: error.message });
    }
}

export const logout = async (req, res) => {
    try {
        res.clearCookie("token");
        return res.status(200).json({ message: "Logout successful" });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error", error: error.message });
    }
}