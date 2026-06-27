import express from "express";
import User from "../models/User.js";
import Student from "../models/Student.js";
import Parent from "../models/Parent.js";
import generateToken from "../utils/generateToken.js";
import { protect } from "../middleware/auth.middleware.js";
import upload from "../middleware/upload.middleware.js";
import Joi from "joi";
import { validateSchema } from "../middleware/validation.middleware.js";
import { createAccountLimiter } from "../middleware/rateLimit.middleware.js";

const router = express.Router();

const parentRegisterSchema = Joi.object({
  fullName: Joi.string().min(3).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  phone: Joi.string().optional(),
  students: Joi.any().optional(),
});

router.post(
  "/register-parent",
  createAccountLimiter,
  upload.single("cinPhoto"),
  validateSchema(parentRegisterSchema),
  async (req, res, next) => {
    try {
      const { fullName, email, password, phone, students = [] } = req.body;

      const existing = await User.findOne({ email });
      if (existing) {
        return res.status(400).json({ message: "Email already used" });
      }

      const cinPath = req.file ? req.file.path : undefined;

      const parent = await User.create({
        fullName,
        email,
        password,
        phone,
        role: "parent",
        cinPhotoUrl: cinPath,
      });

      // A parent can onboard multiple children during registration.
      const createdStudents = [];

      for (const studentData of students) {
        const student = await Student.create({
          fullName: studentData.fullName,
          className: studentData.className,
          schoolLevel: studentData.schoolLevel,
          parent: parent._id,
        });
        createdStudents.push(student);
      }

      parent.linkedStudents = createdStudents.map((student) => student._id);
      await parent.save();

      // create Parent profile document linking to the user
      await Parent.create({
        user: parent._id,
        children: createdStudents.map((s) => s._id),
      });

      res.status(201).json({
        token: generateToken(parent),
        user: {
          id: parent._id,
          fullName: parent.fullName,
          email: parent.email,
          role: parent.role,
          cinPhotoUrl: parent.cinPhotoUrl,
        },
        students: createdStudents,
      });
    } catch (error) {
      next(error);
    }
  },
);

router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.json({
      token: generateToken(user),
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        linkedStudents: user.linkedStudents,
        subjects: user.subjects,
      },
    });
  } catch (error) {
    next(error);
  }
});

router.get("/me", protect, async (req, res, next) => {
  try {
    const studentIds = req.user.linkedStudents || [];
    const students = await Student.find({ _id: { $in: studentIds } });
    res.json({ user: req.user, students });
  } catch (error) {
    next(error);
  }
});

export default router;
