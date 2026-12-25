const express = require("express");
const router = express.Router();

const { sendRequest, getRequests, acceptRequest, rejectRequest , unfriend, cancelRequest, getFriends, getSentRequests } = require("../controllers/connectionController.js");
const protect = require("../middleware/authMiddleware.js");
const limiter = require("../middleware/rateLimitMiddleware.js");

router.post("/send/:userId",limiter, protect, sendRequest);
router.get("/requests", protect, getRequests);
router.put("/accept/:id", protect, acceptRequest);
router.delete("/reject/:id", protect, rejectRequest);
router.delete("/unfriend/:id", protect, unfriend);
router.delete("/cancel/:id", protect, cancelRequest);
router.get("/allfriends", protect, getFriends);
router.get("/sentrequests", protect, getSentRequests);

module.exports = router;