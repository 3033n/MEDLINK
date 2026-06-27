import mongoose from "mongoose";

const parentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    relation: String,
    children: [{ type: mongoose.Schema.Types.ObjectId, ref: "Student" }],
    occupation: String,
    emergencyContactAlt: String,
    notes: String,
  },
  { timestamps: true },
);

export default mongoose.model("Parent", parentSchema);
