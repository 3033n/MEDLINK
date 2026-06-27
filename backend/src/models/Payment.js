import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true
    },
    parent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    amount: {
      type: Number,
      required: true
    },
    periodLabel: {
      type: String,
      required: true,
      trim: true
    },
    dueDate: {
      type: Date,
      required: true
    },
    status: {
      type: String,
      enum: ["paid", "unpaid", "partial"],
      default: "unpaid"
    },
    method: {
      type: String,
      enum: ["cash", "bank-transfer", "card"],
      default: "cash"
    },
    note: String
  },
  { timestamps: true }
);

export default mongoose.model("Payment", paymentSchema);
