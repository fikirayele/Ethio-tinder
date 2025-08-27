import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db";   // MongoDB connection
import userRoutes from "./routes/userRoutes";
import chatRoutes from "./routes/chatRoutes";
import notificationRoutes from "./routes/notificationRoutes";
import cors from "cors"; // ✅ Import cors here

dotenv.config();
connectDB();

const app = express();

// Enable CORS for all routes
app.use(cors());

// Middleware to safely parse JSON
app.use(express.json({ strict: false }));

// Optional: log requests
app.use((req, res, next) => {
  console.log(req.method, req.url, req.body);
  next();
});

// Routes
app.use("/api/users", userRoutes);
app.use("/api/chats", chatRoutes);
app.use("/api/notifications", notificationRoutes);

// Simple test route
app.get("/", (req, res) => {
  res.send("Ethio Match API is running 🚀");
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: err.message || "Server Error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
