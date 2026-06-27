import express from "express";
import Session from "../models/Session.js";
import { authorize, protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", protect, async (req, res, next) => {
  try {
    const { className } = req.query;
    const filter = className ? { className } : {};
    const sessions = await Session.find(filter)
      .populate("professor", "fullName email")
      .sort({ startTime: 1 });
    res.json(sessions);
  } catch (error) {
    next(error);
  }
});

router.post("/", protect, authorize("professor", "admin"), async (req, res, next) => {
  try {
    const payload = {
      ...req.body,
      professor: req.body.professor || req.user._id
    };
    const session = await Session.create(payload);
    res.status(201).json(session);
  } catch (error) {
    next(error);
  }
});

router.put("/:id", protect, authorize("professor", "admin"), async (req, res, next) => {
  try {
    const session = await Session.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(session);
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", protect, authorize("professor", "admin"), async (req, res, next) => {
  try {
    await Session.findByIdAndDelete(req.params.id);
    res.json({ message: "Session deleted" });
  } catch (error) {
    next(error);
  }
});

router.post("/:id/make-up-request", protect, authorize("professor"), async (req, res, next) => {
  try {
    const session = await Session.findByIdAndUpdate(
      req.params.id,
      { status: "make-up-requested" },
      { new: true }
    );
    res.json(session);
  } catch (error) {
    next(error);
  }
});

export default router;
