import mongoose from "mongoose";

const gradeSchema = new mongoose.Schema(
  {
    subject: { type: String, required: true },
    score: { type: Number, required: true },
    coefficient: { type: Number, default: 1 },
    professor: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    comment: String,
    recordedAt: { type: Date, default: Date.now },
  },
  { _id: false },
);

const studentSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    className: { type: String, required: true },
    schoolLevel: String,
    dateOfBirth: Date,
    emergencyContact: String,
    parent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    classRef: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Classroom",
    },
    linkedStudentUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    paymentStatus: {
      type: String,
      enum: ["paid", "unpaid"],
      default: "unpaid",
    },
    attendanceRate: {
      type: Number,
      default: 100,
    },
    averageScore: {
      type: Number,
      default: 0,
    },
    grades: [gradeSchema],
  },
  { timestamps: true },
);

export default mongoose.model("Student", studentSchema);
