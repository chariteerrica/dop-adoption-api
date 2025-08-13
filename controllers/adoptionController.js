const Adoption = require("../models/Adoption");

exports.createAdoption = async (req, res) => {
  try {
    const { dog, message } = req.body;
    const adoption = new Adoption({
      user: req.user.id, // from JWT
      dog,
      message,
    });
    await adoption.save();
    res.status(201).json(adoption);
  } catch (err) {
    res.status(400).json({ error: "Adoption request failed" });
  }
};

exports.getUserAdoptions = async (req, res) => {
  try {
    const adoptions = await Adoption.find({ user: req.user.id }).populate("dog");
    res.json(adoptions);
  } catch (err) {
    res.status(500).json({ error: "Failed to get adoptions" });
  }
};

// Approve or Reject an adoption request
exports.updateAdoptionStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ error: "Invalid status value" });
    }

    const adoption = await Adoption.findById(id).populate("user dog");
    if (!adoption) {
      return res.status(404).json({ error: "Adoption request not found" });
    }

    adoption.status = status;
    await adoption.save();

    res.json({ message: `Adoption ${status}`, adoption });
  } catch (err) {
    res.status(500).json({ error: "Failed to update status" });
  }
};

// Get all adoption requests (admin only)
exports.getAllAdoptions = async (req, res) => {
  try {
    const adoptions = await Adoption.find().populate("user dog");
    res.json(adoptions);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch adoptions" });
  }
};
