const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  genre: { type: String, required: true },
  description: { type: String, required: true },

  // ✅ Added publicationYear field
  publicationYear: { type: Number },

  // ✅ Added ISBN field
  ISBN: { type: String },

  // ✅ Added price field
  price: { type: Number, default: 0 },

  image: String,
  status: { type: String, default: "available" }, // for rent

  // changed rentedBy to array to handle multiple rentals if needed
  rentedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: "User", default: null }], 

  likedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
});

module.exports =
  mongoose.models.Book || mongoose.model("Book", bookSchema);
