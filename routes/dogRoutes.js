const express = require("express");
const router = express.Router();

const {
  createDog,
  getAllDogs,
  getDogById,
  updateDog,
  deleteDog
} = require("../controllers/dogController");

const authenticateToken = require("../middlewares/authMiddleware");
const checkAdmin = require("../middlewares/adminMiddleware");

// Public route to view all adoptable dogs
router.get("/", getAllDogs);

// Public route to view a specific dog by ID
router.get("/:id", getDogById);

// Admin-only routes
router.post("/", authenticateToken, checkAdmin, createDog);
router.patch("/:id", authenticateToken, checkAdmin, updateDog);
router.delete("/:id", authenticateToken, checkAdmin, deleteDog);

module.exports = router;
