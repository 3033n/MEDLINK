import express from "express";
import Attendance from "../models/Attendance.js";
import Student from "../models/Student.js";
import Notification from "../models/Notification.js";
import { authorize, protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", protect, async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.studentId) filter.student = req.query.studentId;
    if (req.query.sessionId) filter.sessionId = req.query.sessionId;

    const attendance = await Attendance.find(filter)
      .populate("student", "fullName className parent")
      .populate("markedBy", "fullName");

    res.json(attendance);
  } catch (error) {
    next(error);
  }
});

router.post("/mark", protect, authorize("professor", "admin"), async (req, res, next) => {
  try {
    const { sessionId, records } = req.body;
    const savedRecords = [];

    for (const record of records) {
      const attendance = await Attendance.findOneAndUpdate(
        { student: record.studentId, sessionId },
        {
          student: record.studentId,
          sessionId,
          status: record.status,
          note: record.note,
          markedBy: req.user._id
        },
        { upsert: true, new: true }
      );

      const student = await Student.findById(record.studentId);

      // Absence alerts are pushed immediately to the linked parent account.
      if (student && record.status === "absent") {
        await Notification.create({
          recipient: student.parent,
          student: student._id,
          type: "absence",
          title: "Absence alert",
          body: `${student.fullName} was marked absent.`
        });
      }

      savedRecords.push(attendance);
    }

    res.status(201).json(savedRecords);
  } catch (error) {
    next(error);
  }
});

export default router;
