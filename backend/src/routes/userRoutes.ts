import express from "express";
import { 
  registerUser, 
  loginUser, 
  updateProfile, 
  swipeUser        // <-- Add this!
} from "../controllers/userController";
import { protect } from "../middlewares/authMiddleware";
import { body } from "express-validator";

const router = express.Router();

// Public routes
router.post(
  "/register",
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
    body("sex")
      .isIn(["male", "female"])
      .withMessage("Sex must be 'male' or 'female'"),
  ],
  registerUser
);

router.post("/swipe", protect, swipeUser);

router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  loginUser
);

// Example protected route
router.get("/profile", protect, async (req: any, res) => {
  res.json(req.user); // returns logged-in user info
});

router.put("/profile", protect, updateProfile);

export default router;