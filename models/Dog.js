const mongoose = require("mongoose");

const dogSchema = new mongoose.Schema({
  name: { type: String, required: true },
  breed: String,
  age: Number,
  gender: String,
  description: String,
  image: String, // URL to an image
  available: { type: Boolean, default: true }
});

module.exports = mongoose.model("Dog", dogSchema);
