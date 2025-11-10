const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

let books = [];

app.get("/", (req, res) => {
  res.json({ message: "Books API berjalan..." });
});

app.get("/books", (req, res) => {
  res.json(books);
});

app.post("/books", (req, res) => {
  const { title, author } = req.body;
  const newBook = { id: uuidv4(), title, author };
  books.push(newBook);
  res.json(newBook);
});

app.delete("/books/:id", (req, res) => {
  books = books.filter(book => book.id !== req.params.id);
  res.json({ message: "Book deleted" });
});

app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});
