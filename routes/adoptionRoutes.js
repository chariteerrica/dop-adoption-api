const express = require("express");
const router = express.Router();
const {
  createAdoption,
  getUserAdoptions,
  updateAdoptionStatus,
  getAllAdoptions
} = require("../controllers/adoptionController");
const authenticateToken = require("../middlewares/authMiddleware");
const checkAdmin = require("../middlewares/adminMiddleware");

// 🐾 Submit adoption request
router.post("/", authenticateToken, createAdoption);

// 📋 View my adoption requests
router.get("/mine", authenticateToken, getUserAdoptions);

// Admin-only routes
router.get("/", authenticateToken, checkAdmin, getAllAdoptions);
router.patch("/:id/status", authenticateToken, checkAdmin, updateAdoptionStatus);

module.exports = router;
