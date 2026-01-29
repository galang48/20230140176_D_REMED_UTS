const express = require("express");
const router = express.Router();

const requireRole = require("../middleware/requireRole");
const bookController = require("../controllers/bookController");

// Public
router.get("/books", bookController.getAll);
router.get("/books/:id", bookController.getById);

// Admin (x-user-role: admin)
router.post("/books", requireRole("admin"), bookController.create);
router.put("/books/:id", requireRole("admin"), bookController.update);
router.delete("/books/:id", requireRole("admin"), bookController.remove);

module.exports = router;
