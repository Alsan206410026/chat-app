const express = require("express");
const router = express.Router();

const { getUsers, getUserById } = require("../controllers/userController.js");
const protect = require("../middleware/authMiddleware.js");

router.get("/", protect, getUsers);
router.get("/:id", protect, getUserById);

module.exports = router;