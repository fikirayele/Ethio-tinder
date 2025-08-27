import { Request, Response } from 'express';
import Chat from '../models/Chat';

export const getChats = async (req: Request, res: Response) => {
  const userId = req.userId;
  const chats = await Chat.find({ participants: userId }).populate('participants', 'username avatar');
  res.json(chats);
};

export const sendMessage = async (req: Request, res: Response) => {
  const { chatId, text } = req.body;
  const chat = await Chat.findById(chatId);
  if (!chat) return res.status(404).json({ message: 'Chat not found' });

  chat.messages.push({ sender: req.userId, text, read: false });
  await chat.save();
  res.json(chat);
};
