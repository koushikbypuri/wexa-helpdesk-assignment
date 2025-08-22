const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require("cors");
const morgan = require("morgan");

// Load env variables
dotenv.config();
console.log("✅ Loaded ENV:", {
  PORT: process.env.PORT,
  MONGO_URI: process.env.MONGO_URI,
  JWT_SECRET: process.env.JWT_SECRET
});


const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

// ✅ Import routes
const authRoutes = require("./routes/authRoutes");

// ✅ Use routes
app.use("/api/auth", authRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Helpdesk API is running ✅");
});

const PORT = process.env.PORT || 8080;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/helpdesk";

// Connect to MongoDB
mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 })
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error("❌ MongoDB connection error:", err.message);
  });

const ticketRoutes = require("./routes/ticketRoutes");
app.use("/api/tickets", ticketRoutes);
