const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/authController");
const authenticateToken = require("../middlewares/authMiddleware");

router.post("/register", register);
router.post("/login", login);

// Test protected route
router.get("/protected", authenticateToken, (req, res) => {
  res.json({ message: "Access granted", user: req.user });
});

module.exports = router;
