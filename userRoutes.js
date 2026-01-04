const express = require("express");
const auth = require("../middleware/authMiddleware");
const User = require("../models/User");

const router = express.Router();

// GET logged-in user's profile
router.get("/me", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select("-password")
      .populate("likedBooks");

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

// PUT (update) logged-in user's profile
router.put("/me", auth, async (req, res) => {
  try {
    const updates = req.body;

    // Don't allow email change
    delete updates.email;

    const updatedUser = await User.findByIdAndUpdate(req.user._id, updates, { new: true })
      .select("-password");

    res.json(updatedUser);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;