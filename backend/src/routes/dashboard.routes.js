import express from "express";
import User from "../models/User.js";
import Student from "../models/Student.js";
import Session from "../models/Session.js";
import Attendance from "../models/Attendance.js";
import Course from "../models/Course.js";
import Message from "../models/Message.js";
import Notification from "../models/Notification.js";
import Classroom from "../models/Classroom.js";
import Payment from "../models/Payment.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", protect, async (req, res, next) => {
  try {
    let payload = {};

    if (req.user.role === "admin") {
      const [students, professors, sessions, absences, classes, unpaidPayments] = await Promise.all([
        Student.countDocuments(),
        User.countDocuments({ role: "professor" }),
        Session.countDocuments(),
        Attendance.countDocuments({ status: "absent" }),
        Classroom.countDocuments(),
        Payment.countDocuments({ status: { $ne: "paid" } })
      ]);

      payload = {
        stats: { students, professors, sessions, absences, classes, unpaidPayments }
      };
    }

    if (req.user.role === "parent") {
      const students = await Student.find({ parent: req.user._id });
      const notifications = await Notification.find({ recipient: req.user._id })
        .sort({ createdAt: -1 })
        .limit(6);
      payload = {
        children: students,
        notifications
      };
    }

    if (req.user.role === "professor") {
      const [sessions, courses, messages] = await Promise.all([
        Session.find({ professor: req.user._id }).sort({ startTime: 1 }).limit(5),
        Course.find({ professor: req.user._id }).sort({ createdAt: -1 }).limit(5),
        Message.find({ professor: req.user._id }).sort({ createdAt: -1 }).limit(5)
      ]);
      payload = { sessions, courses, messages };
    }

    if (req.user.role === "student") {
      const student = await Student.findOne({ linkedStudentUser: req.user._id });
      const [courses, attendance] = await Promise.all([
        student ? Course.find({ className: student.className }).limit(6) : [],
        student ? Attendance.find({ student: student._id }).limit(10) : []
      ]);
      payload = { student, courses, attendance };
    }

    res.json(payload);
  } catch (error) {
    next(error);
  }
});

export default router;
