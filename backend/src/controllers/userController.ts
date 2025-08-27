import { Request, Response } from "express";
import { validationResult } from "express-validator";
import User from "../models/User";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/generateToken";
import mongoose from "mongoose";

// Register a new user
export const registerUser = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { name, email, password, sex, bio, phoneNumber, interests, age } = req.body;

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      sex,
      bio,
      phoneNumber,
      interests,
      age,
    });

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      sex: user.sex,
      bio: user.bio,
      phoneNumber: user.phoneNumber,
      interests: user.interests,
      age: user.age,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Login user
export const loginUser = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid email or password" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid email or password" });

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      sex: user.sex,
      bio: user.bio,
      phoneNumber: user.phoneNumber,
      interests: user.interests,
      age: user.age,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Update user profile (protected)
export const updateProfile = async (req: any, res: Response) => {
  try {
    const updates = req.body;
    const userId = req.user._id;

    // Only allow certain fields to be updated
    const allowedFields = ["name", "bio", "phoneNumber", "interests", "age", "sex"];
    const filteredUpdates: any = {};
    allowedFields.forEach(field => {
      if (updates[field] !== undefined) filteredUpdates[field] = updates[field];
    });

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $set: filteredUpdates },
      { new: true, runValidators: true }
    ).select("-password");

    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Swipe user (like/dislike logic, matching)
export const swipeUser = async (req: any, res: Response) => {
  const userId = req.user._id;
  const { targetId, direction } = req.body;

  if (!mongoose.Types.ObjectId.isValid(targetId)) {
    return res.status(400).json({ message: "Invalid target user ID" });
  }

  try {
    const user = await User.findById(userId);
    const targetUser = await User.findById(targetId);

    if (!user || !targetUser) {
      return res.status(404).json({ message: "User not found" });
    }

    if (direction === "right") {
      // Already liked this user?
      if (user.likes.includes(targetId)) {
        return res.status(400).json({ message: "Already liked this user" });
      }

      // Add to likes
      user.likes.push(targetId);

      let match = false;

      // If the target user also liked you, it's a match!
      if (targetUser.likes.includes(userId)) {
        // Add each other to matches if not already matched
        if (!user.matches.includes(targetId)) user.matches.push(targetId);
        if (!targetUser.matches.includes(userId)) targetUser.matches.push(userId);
        match = true;
      }

      await user.save();
      await targetUser.save();

      return res.json({ message: "Swipe recorded", match });
    } else if (direction === "left") {
      // For left swipe, you may log or ignore as needed
      return res.json({ message: "Dislike recorded", match: false });
    } else {
      return res.status(400).json({ message: "Invalid direction" });
    }
  } catch (error) {
    return res.status(500).json({ message: "Server error", error });
  }
};