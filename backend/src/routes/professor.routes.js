import express from "express";
import Professor from "../models/Professor.js";
import User from "../models/User.js";
import Joi from "joi";
import { validateSchema } from "../middleware/validation.middleware.js";
import { createAccountLimiter } from "../middleware/rateLimit.middleware.js";

const router = express.Router();

router.get("/", async (_req, res, next) => {
  try {
    const list = await Professor.find().populate("user");
    res.json(list);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const doc = await Professor.findById(req.params.id).populate("user");
    if (!doc) return res.status(404).json({ message: "Not found" });
    res.json(doc);
  } catch (err) {
    next(err);
  }
});

const professorCreateSchema = Joi.object({
  user: Joi.alternatives()
    .try(Joi.string().hex().length(24), Joi.object())
    .required(),
  bio: Joi.string().optional(),
  qualifications: Joi.any().optional(),
  subjects: Joi.any().optional(),
});

router.post(
  "/",
  createAccountLimiter,
  validateSchema(professorCreateSchema),
  async (req, res, next) => {
    try {
      let userId = req.body.user;

      // if a nested user object is provided, create the User first
      if (req.body.user && typeof req.body.user === "object") {
        const userPayload = { ...req.body.user, role: "professor" };
        const createdUser = await User.create(userPayload);
        userId = createdUser._id;
      }

      if (!userId) {
        return res
          .status(400)
          .json({ message: "Missing user id or user object" });
      }

      const payload = { ...req.body, user: userId };
      const created = await Professor.create(payload);
      const populated = await Professor.findById(created._id).populate("user");
      res.status(201).json(populated);
    } catch (err) {
      next(err);
    }
  },
);

export default router;
