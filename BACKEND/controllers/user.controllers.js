import User from "../models/user.models.js";

const assessmentValueMap = {
    energy: { Low: 35, Moderate: 60, High: 90 },
    sleep: { Poor: 30, Fair: 60, Good: 90 },
    stress: { Low: 80, Balanced: 70, High: 40 },
    mood: { Low: 30, Neutral: 50, Great: 100, Okay: 70, Stressed: 20 }
};

export const calculateAssessmentScore = (responses = {}) => {
    const keys = ["energy", "sleep", "stress", "mood"];
    const total = keys.reduce((sum, key) => {
        const value = responses[key];
        if (value === undefined || value === null || value === "") {
            return sum;
        }

        const numericValue = assessmentValueMap[key]?.[value];
        if (numericValue === undefined) {
            return sum;
        }

        return sum + numericValue;
    }, 0);

    return Math.min(100, Math.round(total / Math.max(keys.length, 1))); 
};

export const submitAssessment = async (req, res) => {
    try {
        const { energy, sleep, stress, mood } = req.body || {};

        if (!energy || !sleep || !stress || !mood) {
            return res.status(400).json({ message: "All assessment fields are required." });
        }

        const score = calculateAssessmentScore({ energy, sleep, stress, mood });

        const user = await User.findById(req.userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const assessmentEntry = {
            score,
            energy,
            sleep,
            stress,
            mood,
            submittedAt: new Date()
        };

        user.lastAssessment = assessmentEntry;
        user.assessmentHistory = Array.isArray(user.assessmentHistory) ? [assessmentEntry, ...user.assessmentHistory] : [assessmentEntry];
        user.moodHistory = Array.isArray(user.moodHistory) ? [{ mood, recordedAt: new Date() }, ...user.moodHistory] : [{ mood, recordedAt: new Date() }];

        await user.save();

        return res.status(200).json({
            message: "Assessment submitted successfully",
            score,
            result: score >= 70 ? "Healthy range" : score >= 50 ? "Monitor closely" : "Needs attention"
        });
    } catch (error) {
        return res.status(400).json({ message: "Internal server error", error: error.message });
    }
};

export const getCurrentUser = async (req, res) => {
    try {
        const userId = req.userId;
        const user = await User.findById(userId).select("-password");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        return res.status(200).json({ user });
    } catch (error) {
        return res.status(400).json({ message: "Internal server error", error: error.message });
    }
}