require("dotenv").config();
const mongoose = require("mongoose");
const Book = require("./models/Books");

const books = [
  {
    title: "Dune",
    author: "Frank Herbert",
    genre: "Science Fiction",
    description: "A desert planet, political intrigue, and the rise of a chosen one.",
    image: "https://covers.openlibrary.org/b/id/8106666-L.jpg"
  },
  {
    title: "Educated",
    author: "Tara Westover",
    genre: "Memoir",
    description: "A woman’s journey from an isolated upbringing to higher education.",
    image: "https://covers.openlibrary.org/b/id/9259256-L.jpg"
  },
  {
    title: "Iron Flame",
    author: "Rebecca Yarros",
    genre: "Fantasy",
    description: "A dragon rider faces war, loyalty, and deadly trials.",
    image: "https://covers.openlibrary.org/b/id/14635823-L.jpg"
  },
  {
    title: "It Ends With Us",
    author: "Colleen Hoover",
    genre: "Romance",
    description: "A powerful love story dealing with difficult choices.",
    image: "https://covers.openlibrary.org/b/id/10389304-L.jpg"
  },
  {
    title: "A Court of Thorns and Roses",
    author: "Sarah J. Maas",
    genre: "Fantasy",
    description: "A mortal girl is drawn into a fae world of magic and danger.",
    image: "https://covers.openlibrary.org/b/id/8231991-L.jpg"
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    genre: "Self Help",
    description: "Small habits create remarkable long-term results.",
    image: "https://covers.openlibrary.org/b/id/9259251-L.jpg"
  },
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    genre: "Finance",
    description: "How people think about money and make financial decisions.",
    image: "https://covers.openlibrary.org/b/id/10523347-L.jpg"
  },
  {
    title: "The Silent Patient",
    author: "Alex Michaelides",
    genre: "Thriller",
    description: "A woman stops speaking after a shocking crime.",
    image: "https://covers.openlibrary.org/b/id/9259250-L.jpg"
  },
  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    genre: "Philosophy",
    description: "A shepherd’s journey to discover his destiny.",
    image: "https://covers.openlibrary.org/b/id/8271991-L.jpg"
  },
  {
    title: "The Midnight Library",
    author: "Matt Haig",
    genre: "Fiction",
    description: "A woman explores alternate lives she could have lived.",
    image: "https://covers.openlibrary.org/b/id/10518870-L.jpg"
  }
  // (You can add the rest later the same way)
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Book.deleteMany(); // clears old books (optional)
    await Book.insertMany(books);
    console.log("✅ Books inserted successfully");
    process.exit();
  } catch (err) {
    console.error("❌ Seeding error:", err);
    process.exit(1);
  }
}

seed();
