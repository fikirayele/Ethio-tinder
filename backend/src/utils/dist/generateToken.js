"use strict";
exports.__esModule = true;
exports.generateToken = void 0;
var jsonwebtoken_1 = require("jsonwebtoken");
exports.generateToken = function (id) {
    if (!process.env.JWT_SECRET)
        throw new Error("JWT_SECRET not set");
    return jsonwebtoken_1["default"].sign({ id: id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};
