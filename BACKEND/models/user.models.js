import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true
    },
    email: {
      type: String,
      unique: true,
      sparse: true,
      lowercase: true,
      trim: true,
      default: ""
    },
    phone: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
      default: ""
    },
    password: {
      type: String,
      required: true
    },
    lastAssessment: {
      score: Number,
      energy: String,
      sleep: String,
      stress: String,
      mood: String,
      submittedAt: Date
    },
    assessmentHistory: [{
      score: Number,
      energy: String,
      sleep: String,
      stress: String,
      mood: String,
      submittedAt: {
        type: Date,
        default: Date.now
      }
    }],
    moodHistory: [{
      mood: String,
      note: String,
      recordedAt: {
        type: Date,
        default: Date.now
      }
    }],
    fitnessRecords: [{
      type: String,
      value: Number,
      unit: String,
      recordedAt: {
        type: Date,
        default: Date.now
      }
    }]
  },
  {
    timestamps: true
  }
);

const User = mongoose.model("User", userSchema);
export default User;