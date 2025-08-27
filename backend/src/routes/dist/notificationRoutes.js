"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
exports.__esModule = true;
var express_1 = require("express");
var mongoose_1 = require("mongoose");
var notification_1 = require("../models/notification");
var router = express_1["default"].Router();
// 1️⃣ Get all notifications for a user (with optional read filter & pagination)
router.get("/:userId", function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var userId, _a, read, _b, page, _c, limit, filter, notifications, total, error_1;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                _d.trys.push([0, 3, , 4]);
                userId = req.params.userId;
                _a = req.query, read = _a.read, _b = _a.page, page = _b === void 0 ? 1 : _b, _c = _a.limit, limit = _c === void 0 ? 20 : _c;
                if (!mongoose_1["default"].Types.ObjectId.isValid(userId)) {
                    return [2 /*return*/, res.status(400).json({ message: "Invalid userId" })];
                }
                filter = { recipient: new mongoose_1["default"].Types.ObjectId(userId) };
                if (read === "true")
                    filter.read = true;
                if (read === "false")
                    filter.read = false;
                return [4 /*yield*/, notification_1["default"].find(filter)
                        .sort({ createdAt: -1 })
                        .skip((Number(page) - 1) * Number(limit))
                        .limit(Number(limit))];
            case 1:
                notifications = _d.sent();
                return [4 /*yield*/, notification_1["default"].countDocuments(filter)];
            case 2:
                total = _d.sent();
                res.json({
                    total: total,
                    page: Number(page),
                    limit: Number(limit),
                    notifications: notifications
                });
                return [3 /*break*/, 4];
            case 3:
                error_1 = _d.sent();
                console.error("GET /:userId error:", error_1);
                res.status(500).json({ message: "Failed to fetch notifications", error: error_1.message });
                return [3 /*break*/, 4];
            case 4: return [2 /*return*/];
        }
    });
}); });
// 2️⃣ Mark a notification as read
router.put("/:id/read", function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var id, notification, error_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                id = req.params.id;
                return [4 /*yield*/, notification_1["default"].findByIdAndUpdate(id, { read: true }, { "new": true })];
            case 1:
                notification = _a.sent();
                if (!notification)
                    return [2 /*return*/, res.status(404).json({ message: "Notification not found" })];
                res.json(notification);
                return [3 /*break*/, 3];
            case 2:
                error_2 = _a.sent();
                console.error("PUT /:id/read error:", error_2);
                res.status(500).json({ message: "Failed to update notification", error: error_2.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
// 3️⃣ Create a new notification
router.post("/", function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, recipient, sender, type, message, notification, error_3;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 2, , 3]);
                _a = req.body, recipient = _a.recipient, sender = _a.sender, type = _a.type, message = _a.message;
                if (!recipient || !sender || !type || !message) {
                    return [2 /*return*/, res.status(400).json({ message: "All fields are required" })];
                }
                // Convert recipient and sender to ObjectId
                recipient = new mongoose_1["default"].Types.ObjectId(recipient);
                sender = new mongoose_1["default"].Types.ObjectId(sender);
                return [4 /*yield*/, notification_1["default"].create({ recipient: recipient, sender: sender, type: type, message: message })];
            case 1:
                notification = _b.sent();
                res.status(201).json(notification);
                return [3 /*break*/, 3];
            case 2:
                error_3 = _b.sent();
                console.error("POST / error:", error_3);
                res.status(500).json({ message: "Failed to create notification", error: error_3.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
// 4️⃣ Mark all notifications as read for a user
router.put("/:userId/read-all", function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var userId, result, error_4;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                userId = req.params.userId;
                if (!mongoose_1["default"].Types.ObjectId.isValid(userId)) {
                    return [2 /*return*/, res.status(400).json({ message: "Invalid userId" })];
                }
                return [4 /*yield*/, notification_1["default"].updateMany({ recipient: new mongoose_1["default"].Types.ObjectId(userId), read: false }, { $set: { read: true } })];
            case 1:
                result = _a.sent();
                res.json({ message: result.modifiedCount + " notifications marked as read" });
                return [3 /*break*/, 3];
            case 2:
                error_4 = _a.sent();
                console.error("PUT /:userId/read-all error:", error_4);
                res.status(500).json({ message: "Failed to mark notifications as read", error: error_4.message });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); });
exports["default"] = router;
