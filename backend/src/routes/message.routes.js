import express from "express";
import Message from "../models/Message.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", protect, async (req, res, next) => {
  try {
    const { studentId } = req.query;
    const messages = await Message.find({
      student: studentId,
      $or: [{ parent: req.user._id }, { professor: req.user._id }]
    })
      .populate("sender", "fullName role")
      .sort({ createdAt: 1 });

    res.json(messages);
  } catch (error) {
    next(error);
  }
});

router.post("/", protect, async (req, res, next) => {
  try {
    const message = await Message.create({
      ...req.body,
      sender: req.user._id,
      readBy: [req.user._id]
    });
    res.status(201).json(message);
  } catch (error) {
    next(error);
  }
});

export default router;
