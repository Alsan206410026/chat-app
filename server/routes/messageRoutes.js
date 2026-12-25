const express = require("express");
const router = express.Router();

const {
    sendMessage,
    getMessages
} = require("../controllers/messageController.js");

const protect = require("../middleware/authMiddleware.js");

router.post("/send", protect, sendMessage);
router.get("/:userId", protect, getMessages);

module.exports = router;