// middlewares/authorizeUser.js

const Adoption = require("../models/Adoption");

// Middleware to ensure the user owns the adoption request they're trying to access
async function authorizeUser(req, res, next) {
  try {
    const adoptionId = req.params.id;
    const adoption = await Adoption.findById(adoptionId);

    if (!adoption) {
      return res.status(404).json({ error: "Adoption not found" });
    }

    // If the logged-in user isn't the owner and not an admin, deny access
    if (adoption.user.toString() !== req.user.id && !req.user.isAdmin) {
      return res.status(403).json({ error: "You are not authorized to access this adoption request" });
    }

    // If authorized, allow request to continue
    next();
  } catch (err) {
    console.error("Authorization error:", err.message);
    res.status(500).json({ error: "Server error during authorization" });
  }
}

module.exports = authorizeUser;
