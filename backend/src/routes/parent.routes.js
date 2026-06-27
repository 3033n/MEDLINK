import express from "express";
import Parent from "../models/Parent.js";
import User from "../models/User.js";
import Joi from "joi";
import { validateSchema } from "../middleware/validation.middleware.js";
import { createAccountLimiter } from "../middleware/rateLimit.middleware.js";

const router = express.Router();

router.get("/", async (_req, res, next) => {
  try {
    const list = await Parent.find().populate("user children");
    res.json(list);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const doc = await Parent.findById(req.params.id).populate("user children");
    if (!doc) return res.status(404).json({ message: "Not found" });
    res.json(doc);
  } catch (err) {
    next(err);
  }
});

const parentCreateSchema = Joi.object({
  user: Joi.alternatives()
    .try(Joi.string().hex().length(24), Joi.object())
    .required(),
  relation: Joi.string().optional(),
  occupation: Joi.string().optional(),
  children: Joi.any().optional(),
});

router.post(
  "/",
  createAccountLimiter,
  validateSchema(parentCreateSchema),
  async (req, res, next) => {
    try {
      let userId = req.body.user;

      if (req.body.user && typeof req.body.user === "object") {
        const userPayload = { ...req.body.user, role: "parent" };
        const createdUser = await User.create(userPayload);
        userId = createdUser._id;
      }

      if (!userId) {
        return res
          .status(400)
          .json({ message: "Missing user id or user object" });
      }

      const payload = { ...req.body, user: userId };
      const created = await Parent.create(payload);
      const populated = await Parent.findById(created._id).populate(
        "user children",
      );
      res.status(201).json(populated);
    } catch (err) {
      next(err);
    }
  },
);

export default router;
