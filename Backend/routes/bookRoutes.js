import express from "express";
import axios from "axios";
import Book from "../models/Book.js";
const router = express.Router();
router.get("/search", async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ message: "Search query is required" });
    }
    const response = await axios.get(
      `https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&limit=10`
    );
    const books = response.data.docs.map(book => ({
      title: book.title,
      author: book.author_name?.[0] || "Unknown",
      year: book.first_publish_year || "N/A",
      cover: book.cover_i
        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
        : "https://via.placeholder.com/150"
    }));
    res.json(books);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Error fetching books" });
  }
});
router.post("/add", async (req, res) => {
  try {
    const book = new Book(req.body);
    const savedBook = await book.save();
    res.status(201).json(savedBook);
  } catch (error) {
    res.status(500).json({ message: "Error adding book" });
  }
});
router.get("/", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: "Error fetching saved books" });
  }
});
router.delete("/:id", async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);
    if (!deletedBook) {
      return res.status(404).json({ message: "Book not found" });
    }
    res.json({ message: "Book removed successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error removing book" });
  }
});
export default router;