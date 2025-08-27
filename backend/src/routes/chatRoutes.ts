import express from "express";
import Chat from "../models/Chat";
import { protect } from "../middlewares/authMiddleware";

const router = express.Router();

// Get all chats for the logged-in user
router.get("/", protect, async (req: any, res) => {
  try {
    const chats = await Chat.find({ participants: req.user._id })
      .populate("participants", "name email")
      .populate("messages.sender", "name email");
    res.json(chats);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

// Create a new chat
router.post("/", protect, async (req: any, res) => {
  const { recipientId } = req.body;
  if (!recipientId) {
    return res.status(400).json({ message: "Recipient required" });
  }
  try {
    // Check if chat already exists
    let chat = await Chat.findOne({
      participants: { $all: [req.user._id, recipientId], $size: 2 },
    });
    if (!chat) {
      chat = await Chat.create({
        participants: [req.user._id, recipientId],
        messages: [],
      });
    }
    res.json(chat);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

// Send a message in a chat
router.post("/:chatId/message", protect, async (req: any, res) => {
  const { text } = req.body;
  try {
    const chat = await Chat.findById(req.params.chatId);
    if (!chat) return res.status(404).json({ message: "Chat not found" });

    const message = {
      sender: req.user._id,
      text,
      read: false,
      createdAt: new Date(),
    };

    chat.messages.push(message);
    chat.lastMessage = message;
    await chat.save();

    res.json(chat);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

export default router;
