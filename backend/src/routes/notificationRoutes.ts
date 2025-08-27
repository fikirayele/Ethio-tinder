import express from "express";
import mongoose from "mongoose";
import Notification from "../models/notification";

const router = express.Router();

// 1️⃣ Get all notifications for a user (with optional read filter & pagination)
router.get("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const { read, page = 1, limit = 20 } = req.query;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid userId" });
    }

    const filter: any = { recipient: new mongoose.Types.ObjectId(userId) };
    if (read === "true") filter.read = true;
    if (read === "false") filter.read = false;

    const notifications = await Notification.find(filter)
      .sort({ createdAt: -1 })
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    const total = await Notification.countDocuments(filter);

    res.json({
      total,
      page: Number(page),
      limit: Number(limit),
      notifications,
    });
  } catch (error) {
    console.error("GET /:userId error:", error);
    res.status(500).json({ message: "Failed to fetch notifications", error: error.message });
  }
});

// 2️⃣ Mark a notification as read
router.put("/:id/read", async (req, res) => {
  try {
    const { id } = req.params;
    const notification = await Notification.findByIdAndUpdate(
      id,
      { read: true },
      { new: true }
    );
    if (!notification)
      return res.status(404).json({ message: "Notification not found" });
    res.json(notification);
  } catch (error) {
    console.error("PUT /:id/read error:", error);
    res.status(500).json({ message: "Failed to update notification", error: error.message });
  }
});

// 3️⃣ Create a new notification
router.post("/", async (req, res) => {
  try {
    let { recipient, sender, type, message } = req.body;

    if (!recipient || !sender || !type || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Convert recipient and sender to ObjectId
    recipient = new mongoose.Types.ObjectId(recipient);
    sender = new mongoose.Types.ObjectId(sender);

    const notification = await Notification.create({ recipient, sender, type, message });
    res.status(201).json(notification);
  } catch (error) {
    console.error("POST / error:", error);
    res.status(500).json({ message: "Failed to create notification", error: error.message });
  }
});

// 4️⃣ Mark all notifications as read for a user
router.put("/:userId/read-all", async (req, res) => {
  try {
    const { userId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid userId" });
    }

    const result = await Notification.updateMany(
      { recipient: new mongoose.Types.ObjectId(userId), read: false },
      { $set: { read: true } }
    );

    res.json({ message: `${result.modifiedCount} notifications marked as read` });
  } catch (error) {
    console.error("PUT /:userId/read-all error:", error);
    res.status(500).json({ message: "Failed to mark notifications as read", error: error.message });
  }
});

export default router;
