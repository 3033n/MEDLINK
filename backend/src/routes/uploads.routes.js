import express from "express";
import path from "path";
import fs from "fs";
import User from "../models/User.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// GET /api/uploads/cin/:userId  -> returns CIN photo for the given user
router.get("/cin/:userId", protect, async (req, res, next) => {
  try {
    const { userId } = req.params;
    const requester = req.user;

    // only admin or the owner can access
    if (
      requester.role !== "admin" &&
      String(requester._id) !== String(userId)
    ) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const user = await User.findById(userId).select("cinPhotoUrl fullName");
    if (!user || !user.cinPhotoUrl) {
      return res.status(404).json({ message: "CIN photo not found" });
    }

    const filePath = path.isAbsolute(user.cinPhotoUrl)
      ? user.cinPhotoUrl
      : path.resolve(process.cwd(), user.cinPhotoUrl);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ message: "File not found on disk" });
    }

    res.sendFile(filePath);
  } catch (error) {
    next(error);
  }
});

export default router;
