import express from "express";
import Student from "../models/Student.js";
import Notification from "../models/Notification.js";
import { authorize, protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", protect, async (req, res, next) => {
  try {
    let students = [];

    if (req.user.role === "parent") {
      students = await Student.find({ parent: req.user._id });
    } else if (req.user.role === "student") {
      students = await Student.find({ linkedStudentUser: req.user._id });
    } else {
      students = await Student.find().populate("parent", "fullName email");
    }

    res.json(students);
  } catch (error) {
    next(error);
  }
});

router.post("/:studentId/grades", protect, authorize("professor", "admin"), async (req, res, next) => {
  try {
    const { subject, score, coefficient, comment } = req.body;
    const student = await Student.findById(req.params.studentId);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    student.grades.push({
      subject,
      score,
      coefficient,
      comment,
      professor: req.user._id
    });

    const totalScores = student.grades.reduce((sum, item) => sum + item.score, 0);
    student.averageScore = Number((totalScores / student.grades.length).toFixed(2));

    await student.save();

    // Basic smart suggestion for the MVP.
    if (student.averageScore < 10) {
      await Notification.create({
        recipient: student.parent,
        student: student._id,
        type: "suggestion",
        title: "Extra support suggested",
        body: `${student.fullName} may benefit from extra tutoring sessions.`
      });
    }

    res.status(201).json(student);
  } catch (error) {
    next(error);
  }
});

router.get("/:studentId/performance", protect, async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.studentId);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const suggestion =
      student.averageScore < 10
        ? "Low performance detected: recommend rattrapage or extra support sessions."
        : "Performance is stable.";

    res.json({
      student,
      suggestion
    });
  } catch (error) {
    next(error);
  }
});

export default router;
