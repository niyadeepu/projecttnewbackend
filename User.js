require("dotenv").config();
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  place: { type: String, required: true },
  age: { type: Number, required: true },
  email: { type: String, required: true, unique: true },
  education: { type: String, required: true },
  contactDetails: { type: String, required: true }, // ✅ added
  phone: { type: String, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["user", "admin"], default: "user" },
  blocked: { type: Boolean, default: false },
  likedBooks: [{ type: mongoose.Schema.Types.ObjectId, ref: "Book" }],
  rentedBooksCount: { type: Number, default: 0 }
});

module.exports = mongoose.models.User || mongoose.model("User", userSchema);
