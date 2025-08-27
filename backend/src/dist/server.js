"use strict";
exports.__esModule = true;
var express_1 = require("express");
var dotenv_1 = require("dotenv");
var db_1 = require("./config/db"); // MongoDB connection
var userRoutes_1 = require("./routes/userRoutes");
var chatRoutes_1 = require("./routes/chatRoutes");
var notificationRoutes_1 = require("./routes/notificationRoutes");
var cors_1 = require("cors"); // ✅ Import cors here
dotenv_1["default"].config();
db_1["default"]();
var app = express_1["default"]();
// Enable CORS for all routes
app.use(cors_1["default"]());
// Middleware to safely parse JSON
app.use(express_1["default"].json({ strict: false }));
// Optional: log requests
app.use(function (req, res, next) {
    console.log(req.method, req.url, req.body);
    next();
});
// Routes
app.use("/api/users", userRoutes_1["default"]);
app.use("/api/chats", chatRoutes_1["default"]);
app.use("/api/notifications", notificationRoutes_1["default"]);
// Simple test route
app.get("/", function (req, res) {
    res.send("Ethio Match API is running 🚀");
});
// Error handling middleware
app.use(function (err, req, res, next) {
    console.error(err.stack);
    res.status(500).json({ message: err.message || "Server Error" });
});
var PORT = process.env.PORT || 5000;
app.listen(PORT, function () { return console.log("\uD83D\uDE80 Server running on port " + PORT); });
