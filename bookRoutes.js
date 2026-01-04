const express = require("express");
const router = express.Router();
const Book = require("../models/Books");
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

// ================= CREATE a book (Admin only) =================
router.post("/", auth, admin, async (req, res) => {
  try {
    const { title, author, publicationYear, genre, description, ISBN, price } = req.body;

    // Validate required fields
    if (!title || !author || !genre || !description) {
      return res.status(400).json({ message: "Title, author, genre, and description are required" });
    }

    // Check for duplicate ISBN
    if (ISBN) {
      const existingBook = await Book.findOne({ ISBN });
      if (existingBook) {
        return res.status(400).json({ message: "Book with this ISBN already exists" });
      }
    }

    const newBook = new Book({ title, author, publicationYear, genre, description, ISBN, price });
    await newBook.save();
    res.status(201).json({ message: "Book added successfully", book: newBook });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});

// ================= UPDATE book (Admin only) =================
router.put("/:id", auth, admin, async (req, res) => {
  try {
    const updateData = req.body; // only update fields sent from frontend

    // Find the book and update only the provided fields
    const book = await Book.findByIdAndUpdate(req.params.id, updateData, {
      new: true // return the updated document
      // removed runValidators to allow partial updates
    });

    if (!book) return res.status(404).json({ message: "Book not found" });

    // Send updated book in response
    res.json({ message: "Book updated successfully", book });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});

// ================= DELETE book (Admin only) =================
router.delete("/:id", auth, admin, async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json({ message: "Book deleted" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});

// ================= GET all books =================
router.get("/", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});

// ================= GET single book by id =================
router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});

// ================= RENT a book =================
router.post("/rent/:id", auth, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    if (book.status === "rented") return res.status(400).json({ message: "Book already rented" });

    book.status = "rented";
    book.rentedBy = [req.user._id]; // save as array
    await book.save();

    req.user.rentedBooksCount = (req.user.rentedBooksCount || 0) + 1;
    await req.user.save();

    res.json({ message: "Book rented successfully", book });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});

// ================= RETURN a book =================
router.post("/return/:id", auth, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    if (book.status === "available") return res.status(400).json({ message: "Book is not rented" });

    book.status = "available";
    book.rentedBy = [];
    await book.save();

    if (req.user.rentedBooksCount && req.user.rentedBooksCount > 0) {
      req.user.rentedBooksCount -= 1;
      await req.user.save();
    }

    res.json({ message: "Book returned successfully", book });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});

// ================= LIKE / UNLIKE a book =================
router.put("/like/:id", auth, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    const userId = req.user._id.toString();
    if (book.likedBy.includes(userId)) {
      book.likedBy = book.likedBy.filter(id => id.toString() !== userId); // unlike
    } else {
      book.likedBy.push(userId); // like
    }

    await book.save();
    res.status(200).json({ message: "Book like toggled", likedBy: book.likedBy });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
