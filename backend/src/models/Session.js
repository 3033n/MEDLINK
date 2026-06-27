import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    className: { type: String, required: true },
    subject: { type: String, required: true },
    professor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    room: String,
    status: {
      type: String,
      enum: ["scheduled", "completed", "make-up-requested"],
      default: "scheduled"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Session", sessionSchema);
