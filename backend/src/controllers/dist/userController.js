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
exports.swipeUser = exports.updateProfile = exports.loginUser = exports.registerUser = void 0;
var express_validator_1 = require("express-validator");
var User_1 = require("../models/User");
var bcryptjs_1 = require("bcryptjs");
var generateToken_1 = require("../utils/generateToken");
var mongoose_1 = require("mongoose");
// Register a new user
exports.registerUser = function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var errors, _a, name, email, password, sex, bio, phoneNumber, interests, age, userExists, salt, hashedPassword, user, error_1;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                errors = express_validator_1.validationResult(req);
                if (!errors.isEmpty()) {
                    return [2 /*return*/, res.status(400).json({ errors: errors.array() })];
                }
                _b.label = 1;
            case 1:
                _b.trys.push([1, 6, , 7]);
                _a = req.body, name = _a.name, email = _a.email, password = _a.password, sex = _a.sex, bio = _a.bio, phoneNumber = _a.phoneNumber, interests = _a.interests, age = _a.age;
                return [4 /*yield*/, User_1["default"].findOne({ email: email })];
            case 2:
                userExists = _b.sent();
                if (userExists) {
                    return [2 /*return*/, res.status(400).json({ message: "User already exists" })];
                }
                return [4 /*yield*/, bcryptjs_1["default"].genSalt(10)];
            case 3:
                salt = _b.sent();
                return [4 /*yield*/, bcryptjs_1["default"].hash(password, salt)];
            case 4:
                hashedPassword = _b.sent();
                return [4 /*yield*/, User_1["default"].create({
                        name: name,
                        email: email,
                        password: hashedPassword,
                        sex: sex,
                        bio: bio,
                        phoneNumber: phoneNumber,
                        interests: interests,
                        age: age
                    })];
            case 5:
                user = _b.sent();
                res.status(201).json({
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    sex: user.sex,
                    bio: user.bio,
                    phoneNumber: user.phoneNumber,
                    interests: user.interests,
                    age: user.age,
                    token: generateToken_1.generateToken(user._id)
                });
                return [3 /*break*/, 7];
            case 6:
                error_1 = _b.sent();
                res.status(500).json({ message: "Server error", error: error_1 });
                return [3 /*break*/, 7];
            case 7: return [2 /*return*/];
        }
    });
}); };
// Login user
exports.loginUser = function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var errors, _a, email, password, user, isMatch, error_2;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                errors = express_validator_1.validationResult(req);
                if (!errors.isEmpty()) {
                    return [2 /*return*/, res.status(400).json({ errors: errors.array() })];
                }
                _b.label = 1;
            case 1:
                _b.trys.push([1, 4, , 5]);
                _a = req.body, email = _a.email, password = _a.password;
                return [4 /*yield*/, User_1["default"].findOne({ email: email })];
            case 2:
                user = _b.sent();
                if (!user)
                    return [2 /*return*/, res.status(400).json({ message: "Invalid email or password" })];
                return [4 /*yield*/, bcryptjs_1["default"].compare(password, user.password)];
            case 3:
                isMatch = _b.sent();
                if (!isMatch)
                    return [2 /*return*/, res.status(400).json({ message: "Invalid email or password" })];
                res.json({
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    sex: user.sex,
                    bio: user.bio,
                    phoneNumber: user.phoneNumber,
                    interests: user.interests,
                    age: user.age,
                    token: generateToken_1.generateToken(user._id)
                });
                return [3 /*break*/, 5];
            case 4:
                error_2 = _b.sent();
                res.status(500).json({ message: "Server error", error: error_2 });
                return [3 /*break*/, 5];
            case 5: return [2 /*return*/];
        }
    });
}); };
// Update user profile (protected)
exports.updateProfile = function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var updates_1, userId, allowedFields, filteredUpdates_1, updatedUser, error_3;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                updates_1 = req.body;
                userId = req.user._id;
                allowedFields = ["name", "bio", "phoneNumber", "interests", "age", "sex"];
                filteredUpdates_1 = {};
                allowedFields.forEach(function (field) {
                    if (updates_1[field] !== undefined)
                        filteredUpdates_1[field] = updates_1[field];
                });
                return [4 /*yield*/, User_1["default"].findByIdAndUpdate(userId, { $set: filteredUpdates_1 }, { "new": true, runValidators: true }).select("-password")];
            case 1:
                updatedUser = _a.sent();
                res.json(updatedUser);
                return [3 /*break*/, 3];
            case 2:
                error_3 = _a.sent();
                res.status(500).json({ message: "Server error", error: error_3 });
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); };
// Swipe user (like/dislike logic, matching)
exports.swipeUser = function (req, res) { return __awaiter(void 0, void 0, void 0, function () {
    var userId, _a, targetId, direction, user, targetUser, match, error_4;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                userId = req.user._id;
                _a = req.body, targetId = _a.targetId, direction = _a.direction;
                if (!mongoose_1["default"].Types.ObjectId.isValid(targetId)) {
                    return [2 /*return*/, res.status(400).json({ message: "Invalid target user ID" })];
                }
                _b.label = 1;
            case 1:
                _b.trys.push([1, 8, , 9]);
                return [4 /*yield*/, User_1["default"].findById(userId)];
            case 2:
                user = _b.sent();
                return [4 /*yield*/, User_1["default"].findById(targetId)];
            case 3:
                targetUser = _b.sent();
                if (!user || !targetUser) {
                    return [2 /*return*/, res.status(404).json({ message: "User not found" })];
                }
                if (!(direction === "right")) return [3 /*break*/, 6];
                // Already liked this user?
                if (user.likes.includes(targetId)) {
                    return [2 /*return*/, res.status(400).json({ message: "Already liked this user" })];
                }
                // Add to likes
                user.likes.push(targetId);
                match = false;
                // If the target user also liked you, it's a match!
                if (targetUser.likes.includes(userId)) {
                    // Add each other to matches if not already matched
                    if (!user.matches.includes(targetId))
                        user.matches.push(targetId);
                    if (!targetUser.matches.includes(userId))
                        targetUser.matches.push(userId);
                    match = true;
                }
                return [4 /*yield*/, user.save()];
            case 4:
                _b.sent();
                return [4 /*yield*/, targetUser.save()];
            case 5:
                _b.sent();
                return [2 /*return*/, res.json({ message: "Swipe recorded", match: match })];
            case 6:
                if (direction === "left") {
                    // For left swipe, you may log or ignore as needed
                    return [2 /*return*/, res.json({ message: "Dislike recorded", match: false })];
                }
                else {
                    return [2 /*return*/, res.status(400).json({ message: "Invalid direction" })];
                }
                _b.label = 7;
            case 7: return [3 /*break*/, 9];
            case 8:
                error_4 = _b.sent();
                return [2 /*return*/, res.status(500).json({ message: "Server error", error: error_4 })];
            case 9: return [2 /*return*/];
        }
    });
}); };
