import mongoose from "mongoose";

const professorSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    bio: String,
    qualifications: [String],
    office: String,
    subjects: [String],
    hireDate: Date,
    rating: { type: Number, default: 0 },
    avatarUrl: String,
  },
  { timestamps: true },
);

export default mongoose.model("Professor", professorSchema);
