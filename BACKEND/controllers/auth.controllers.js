import User from "../models/user.models.js";
import bcrypt from "bcryptjs";
import gentoken, { generateOtp } from "../config/token.js";

const normalizePhone = (phone = "") => {
    return String(phone).replace(/\D/g, "");
};

export const resolveLoginQuery = (loginValue) => {
    const input = String(loginValue ?? "").trim();
    const normalizedEmail = input.toLowerCase();
    const normalizedPhone = normalizePhone(input);

    return {
        $or: [
            { email: normalizedEmail },
            { phone: normalizedPhone }
        ]
    };
};

export const resolveSignupIdentity = (payload = {}) => {
    const email = String(payload.email ?? "").trim().toLowerCase();
    const phone = normalizePhone(payload.phone);

    if (!email && !phone) {
        throw new Error("Email or phone number is required");
    }

    return { email, phone };
};

export const signUp = async (req, res) => {
    try {
        const { username, email, phone, password } = req.body;
        const { email: normalizedEmail, phone: normalizedPhone } = resolveSignupIdentity({ email, phone });

        if (normalizedEmail) {
            const existEmail = await User.findOne({ email: normalizedEmail });
            if (existEmail) {
                return res.status(400).json({ message: "Email already exists" });
            }
        }

        if (normalizedPhone) {
            const existPhone = await User.findOne({ phone: normalizedPhone });
            if (existPhone) {
                return res.status(400).json({ message: "Phone number already exists" });
            }
        }

        if (!password || password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters long" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const otp = generateOtp();

        const user = await User.create({
            username,
            email: normalizedEmail,
            phone: normalizedPhone,
            password: hashedPassword,
            otp
        });

        const token = await gentoken(user._id, "7d");

        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.status(201).json({ message: "User registered successfully", user, token, otp });
    } catch (error) {
        return res.status(500).json({ message: error.message || "Internal server error" });
    }
};

export const login = async (req, res) => {
    try {
        const { email, phone, password } = req.body;
        const loginIdentifier = email || phone;
        const query = resolveLoginQuery(loginIdentifier);

        const user = await User.findOne(query);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password" });
        }

        const otp = generateOtp();
        const token = await gentoken(user._id, "7d");

        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.status(200).json({ message: "Login successful", user, token, otp });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

export const logout = async (req, res) => {
    try {
        res.clearCookie("token");
        return res.status(200).json({ message: "Logout successful" });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error", error: error.message });
    }
};