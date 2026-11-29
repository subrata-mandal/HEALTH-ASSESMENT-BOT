import mongoose from "mongoose";

const assessmentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    score: {
      type: Number,
      required: true
    },
    energy: {
      type: String,
      required: true
    },
    sleep: {
      type: String,
      required: true
    },
    stress: {
      type: String,
      required: true
    },
    mood: {
      type: String,
      required: true
    },
    submittedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

const Assessment = mongoose.model("Assessment", assessmentSchema);
export default Assessment;
