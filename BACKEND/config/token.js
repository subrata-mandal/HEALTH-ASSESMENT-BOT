import jwt from "jsonwebtoken";

export const generateOtp = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};

export const gentoken = async (id, expiresIn = "7d") => {
    try {
        const token = jwt.sign({ userId: id }, process.env.JWT_SECRET, { expiresIn });
        return token;
    } catch (error) {
        throw error;
    }
};

export default gentoken;