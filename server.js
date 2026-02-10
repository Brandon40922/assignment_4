const express = require("express");
const app = express();

app.use(express.json());

// Books for bookstore API
let books = [
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    genre: "Fiction",
    copiesAvailable: 5,
  },
  {
    id: 2,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    genre: "Fiction",
    copiesAvailable: 3,
  },
  {
    id: 3,
    title: "1984",
    author: "George Orwell",
    genre: "Dystopian Fiction",
    copiesAvailable: 7,
  },
  // Add more books if you'd like!
];

/**
 * GET /api/books - Retrieve all books
 */
app.get("/api/books", (req, res) => {
  res.status(200).json(books);
});

/**
 * GET /api/books/:id - Retrieve a specific book by ID
 */
app.get("/api/books/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }

  res.status(200).json(book);
});

/**
 * POST /api/books - Add a new book
 */
app.post("/api/books", (req, res) => {
  const { title, author, genre, copiesAvailable } = req.body;

  // (Not required by prompt, but prevents broken data)
  if (!title || !author || !genre || copiesAvailable === undefined) {
    return res.status(400).json({
      error: "title, author, genre, and copiesAvailable are required",
    });
  }

  const newBook = {
    id: books.length + 1, // assignment says to use this simple method
    title,
    author,
    genre,
    copiesAvailable,
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

/**
 * PUT /api/books/:id - Update an existing book
 */
app.put("/api/books/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }

  // Update properties directly (only if provided)
  const { title, author, genre, copiesAvailable } = req.body;

  if (title !== undefined) book.title = title;
  if (author !== undefined) book.author = author;
  if (genre !== undefined) book.genre = genre;
  if (copiesAvailable !== undefined) book.copiesAvailable = copiesAvailable;

  res.status(200).json(book);
});

/**
 * DELETE /api/books/:id - Remove a book
 */
app.delete("/api/books/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Book not found" });
  }

  const deletedBook = books.splice(index, 1)[0];
  res.status(200).json(deletedBook);
});

// Export app for testing with Supertest
module.exports = { app, _internal: { setBooks: (newBooks) => (books = newBooks) } };

// Only start server if this file is run directly (npm start)
if (require.main === module) {
  app.listen(3000, () => {
    console.log("Server running on port 3000");
  });
}











