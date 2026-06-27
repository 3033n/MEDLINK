import express from "express";
import User from "../models/User.js";
import Student from "../models/Student.js";
import Session from "../models/Session.js";
import Classroom from "../models/Classroom.js";
import Payment from "../models/Payment.js";
import { authorize, protect } from "../middleware/auth.middleware.js";
import { generalLimiter } from "../middleware/rateLimit.middleware.js";
import Joi from "joi";
import { validateSchema } from "../middleware/validation.middleware.js";

const router = express.Router();

router.use(protect, authorize("admin"));

router.get("/overview", async (_req, res, next) => {
  try {
    const [parents, professors, students, classes, payments] =
      await Promise.all([
        User.find({ role: "parent" })
          .select("-password")
          .sort({ createdAt: -1 }),
        User.find({ role: "professor" })
          .select("-password")
          .sort({ createdAt: -1 }),
        Student.find()
          .populate("parent", "fullName email")
          .populate("classRef", "name level shift")
          .sort({ createdAt: -1 }),
        Classroom.find()
          .populate("assignedProfessor", "fullName email")
          .sort({ createdAt: -1 }),
        Payment.find()
          .populate("student", "fullName className")
          .populate("parent", "fullName email")
          .sort({ createdAt: -1 }),
      ]);

    res.json({ parents, professors, students, classes, payments });
  } catch (error) {
    next(error);
  }
});

router.get("/users", async (_req, res, next) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    next(error);
  }
});

const adminParentSchema = Joi.object({
  fullName: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).optional(),
  phone: Joi.string().optional(),
});

router.post(
  "/parents",
  generalLimiter,
  validateSchema(adminParentSchema),
  async (req, res, next) => {
    try {
      const parent = await User.create({
        ...req.body,
        role: "parent",
      });

      res.status(201).json(parent);
    } catch (error) {
      next(error);
    }
  },
);

router.post("/professors", async (req, res, next) => {
  try {
    const professor = await User.create({
      ...req.body,
      role: "professor",
    });
    res.status(201).json(professor);
  } catch (error) {
    next(error);
  }
});
const adminProfessorSchema = Joi.object({
  fullName: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).optional(),
  subjects: Joi.any().optional(),
});
router.post(
  "/professors",
  generalLimiter,
  validateSchema(adminProfessorSchema),
  async (req, res, next) => {
    try {
      const professor = await User.create({
        ...req.body,
        role: "professor",
      });
      res.status(201).json(professor);
    } catch (error) {
      next(error);
    }
  },
);

router.put("/users/:id", async (req, res, next) => {
  try {
    const { fullName, email, phone, address, subjects, isActive } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { fullName, email, phone, address, subjects, isActive },
      { new: true },
    ).select("-password");

    res.json(user);
  } catch (error) {
    next(error);
  }
});

router.delete("/users/:id", async (req, res, next) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
  } catch (error) {
    next(error);
  }
});

router.post("/students", async (req, res, next) => {
  try {
    const student = await Student.create(req.body);

    await User.findByIdAndUpdate(student.parent, {
      $addToSet: { linkedStudents: student._id },
    });

    const populatedStudent = await Student.findById(student._id)
      .populate("parent", "fullName email")
      .populate("classRef", "name level shift");

    res.status(201).json(populatedStudent);
  } catch (error) {
    next(error);
  }
});

router.put("/students/:id", async (req, res, next) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    })
      .populate("parent", "fullName email")
      .populate("classRef", "name level shift");

    res.json(student);
  } catch (error) {
    next(error);
  }
});

router.delete("/students/:id", async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);

    if (student) {
      await User.findByIdAndUpdate(student.parent, {
        $pull: { linkedStudents: student._id },
      });
      await Student.findByIdAndDelete(req.params.id);
    }

    res.json({ message: "Student deleted" });
  } catch (error) {
    next(error);
  }
});

router.post("/students/link-user", async (req, res, next) => {
  try {
    const { studentId, email, password } = req.body;
    const student = await Student.findById(studentId);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const studentUser = await User.create({
      fullName: student.fullName,
      email,
      password,
      role: "student",
    });

    student.linkedStudentUser = studentUser._id;
    await student.save();

    res.status(201).json({ student, studentUser });
  } catch (error) {
    next(error);
  }
});

router.post("/classes", async (req, res, next) => {
  try {
    const classroom = await Classroom.create(req.body);
    const populatedClassroom = await Classroom.findById(classroom._id).populate(
      "assignedProfessor",
      "fullName email",
    );
    res.status(201).json(populatedClassroom);
  } catch (error) {
    next(error);
  }
});

router.put("/classes/:id", async (req, res, next) => {
  try {
    const classroom = await Classroom.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      },
    ).populate("assignedProfessor", "fullName email");

    res.json(classroom);
  } catch (error) {
    next(error);
  }
});

router.delete("/classes/:id", async (req, res, next) => {
  try {
    await Classroom.findByIdAndDelete(req.params.id);
    await Student.updateMany(
      { classRef: req.params.id },
      { $unset: { classRef: 1 } },
    );
    res.json({ message: "Class deleted" });
  } catch (error) {
    next(error);
  }
});

router.post("/payments", async (req, res, next) => {
  try {
    const payment = await Payment.create(req.body);

    await Student.findByIdAndUpdate(payment.student, {
      paymentStatus: payment.status === "paid" ? "paid" : "unpaid",
    });

    const populatedPayment = await Payment.findById(payment._id)
      .populate("student", "fullName className")
      .populate("parent", "fullName email");

    res.status(201).json(populatedPayment);
  } catch (error) {
    next(error);
  }
});

router.put("/payments/:id", async (req, res, next) => {
  try {
    const payment = await Payment.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    })
      .populate("student", "fullName className")
      .populate("parent", "fullName email");

    if (payment?.student?._id) {
      await Student.findByIdAndUpdate(payment.student._id, {
        paymentStatus: payment.status === "paid" ? "paid" : "unpaid",
      });
    }

    res.json(payment);
  } catch (error) {
    next(error);
  }
});

router.delete("/payments/:id", async (req, res, next) => {
  try {
    await Payment.findByIdAndDelete(req.params.id);
    res.json({ message: "Payment deleted" });
  } catch (error) {
    next(error);
  }
});

router.post("/classes/assign", async (req, res, next) => {
  try {
    const { sessionId, professorId } = req.body;
    const session = await Session.findByIdAndUpdate(
      sessionId,
      { professor: professorId },
      { new: true },
    );
    res.json(session);
  } catch (error) {
    next(error);
  }
});

export default router;
