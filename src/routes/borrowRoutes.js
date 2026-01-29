const express = require("express");
const router = express.Router();

const requireRole = require("../middleware/requireRole");
const requireUserId = require("../middleware/requireUserId");
const borrowController = require("../controllers/borrowController");

// User (x-user-role: user & x-user-id: [id])
router.post("/borrow", requireRole("user"), requireUserId, borrowController.borrow);

module.exports = router;
