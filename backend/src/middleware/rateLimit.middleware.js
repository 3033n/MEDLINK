import rateLimit from "express-rate-limit";

export const createAccountLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // limit account creations per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Too many accounts created from this IP, please try again later.",
  },
});

export const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
});
