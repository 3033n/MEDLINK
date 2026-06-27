import mongoose from "mongoose";

const classroomSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    level: { type: String, required: true, trim: true },
    shift: {
      type: String,
      enum: ["evening", "weekend", "private"],
      default: "evening"
    },
    capacity: { type: Number, default: 24 },
    subjectFocus: [String],
    assignedProfessor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Classroom", classroomSchema);
