// app.js
const express = require("express");
const connectDB = require("./db");
const authRoutes = require("./routes/authRoutes");
const dogRoutes = require("./routes/dogRoutes");
const adoptionRoutes = require("./routes/adoptionRoutes");
const errorHandler = require("./middlewares/errorHandler");

require("dotenv").config();

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());

// Routes
app.use("/api/dogs", dogRoutes); // Example: localhost:3000/api/dogs
app.use("/api/auth", authRoutes);
app.use("/api/adoptions", adoptionRoutes);

// Global error handler (after all routes)
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;

if (require.main === module) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
}

module.exports = app; 
