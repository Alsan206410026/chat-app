const express = require("express");
const router = express.Router();
const { register, login,logout, getMe } = require("../controllers/authController.js");
const protect = require("../middleware/authMiddleware.js");
const limiter = require("../middleware/rateLimitMiddleware.js");

router.post("/register",limiter, register);
router.post("/login", limiter, login);
router.post("/logout", protect, logout);
router.get("/getUser", protect, getMe);

module.exports = router;