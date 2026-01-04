require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;

// ================= MIDDLEWARE =================
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());

// ================= MONGODB ====================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.log("❌ MongoDB connection error:", err));

// ================= ROUTES =====================

// Test route
app.get("/", (req, res) => res.send("Server is running!"));

// 🔹 BOOK ROUTES
app.use("/api/books", require(path.join(__dirname, "routes", "bookRoutes.js")));

// 🔹 AUTH ROUTES (JWT + bcrypt + role)
app.use("/api/auth", require(path.join(__dirname, "routes", "authroutes.js")));


// ================= OLD FAKE AUTH (COMMENTED) =================
/*
const userSchema = new mongoose.Schema({
  name: String,
  place: String,
  age: Number,
  email: { type: String, required: true, unique: true },
  education: String,
  contactDetails: String,
  phone: String,
  password: { type: String, required: true },
  role: { type: String, default: "user" },
});

const User = mongoose.model("User", userSchema);

// OLD FAKE REGISTER / LOGIN ROUTES
app.post("/api/auth/register", async (req, res) => {});
app.post("/api/auth/login", async (req, res) => {});
*/

// ================= SERVER =====================
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
