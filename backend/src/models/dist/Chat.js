"use strict";
exports.__esModule = true;
var mongoose_1 = require("mongoose");
var messageSchema = new mongoose_1.Schema({
    sender: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true },
    text: { type: String, required: true },
    read: { type: Boolean, "default": false },
    createdAt: { type: Date, "default": Date.now }
}, { _id: false });
var chatSchema = new mongoose_1.Schema({
    participants: [{ type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true }],
    messages: [messageSchema],
    lastMessage: messageSchema
}, { timestamps: true });
exports["default"] = mongoose_1["default"].model("Chat", chatSchema);
