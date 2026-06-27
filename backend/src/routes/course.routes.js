import express from "express";
import Course from "../models/Course.js";
import { authorize, protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", protect, async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.className) filter.className = req.query.className;
    if (req.query.subject) filter.subject = req.query.subject;

    const courses = await Course.find(filter)
      .populate("professor", "fullName")
      .sort({ publishedAt: -1 });

    res.json(courses);
  } catch (error) {
    next(error);
  }
});

router.post("/", protect, authorize("professor", "admin"), async (req, res, next) => {
  try {
    const course = await Course.create({
      ...req.body,
      professor: req.user._id
    });
    res.status(201).json(course);
  } catch (error) {
    next(error);
  }
});

router.put("/:id", protect, authorize("professor", "admin"), async (req, res, next) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(course);
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", protect, authorize("professor", "admin"), async (req, res, next) => {
  try {
    await Course.findByIdAndDelete(req.params.id);
    res.json({ message: "Course deleted" });
  } catch (error) {
    next(error);
  }
});

export default router;
