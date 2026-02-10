const request = require("supertest");
const { app, _internal } = require("../server");

const seedBooks = [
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
];

beforeEach(() => {
  // Reset the in-memory "database" before every test
  _internal.setBooks(JSON.parse(JSON.stringify(seedBooks)));
});

describe("Books API", () => {
  test("GET /api/books returns all books", async () => {
    const res = await request(app).get("/api/books");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(3);
  });

  test("GET /api/books/:id returns a single book when valid", async () => {
    const res = await request(app).get("/api/books/2");
    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(2);
    expect(res.body.title).toBe("To Kill a Mockingbird");
  });

  test("GET /api/books/:id returns 404 when not found", async () => {
    const res = await request(app).get("/api/books/999");
    expect(res.statusCode).toBe(404);
    expect(res.body).toHaveProperty("error");
  });

  test("POST /api/books creates a book and returns 201", async () => {
    const newBook = {
      title: "Brave New World",
      author: "Aldous Huxley",
      genre: "Dystopian Fiction",
      copiesAvailable: 4,
    };

    const res = await request(app).post("/api/books").send(newBook);

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.title).toBe(newBook.title);

    // Confirm it was added
    const getRes = await request(app).get("/api/books");
    expect(getRes.body.length).toBe(4);
  });

  test("PUT /api/books/:id updates an existing book", async () => {
    const updates = { copiesAvailable: 20 };

    const res = await request(app).put("/api/books/1").send(updates);

    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(1);
    expect(res.body.copiesAvailable).toBe(20);
  });

  test("PUT /api/books/:id returns 404 when not found", async () => {
    const res = await request(app).put("/api/books/999").send({ title: "Nope" });
    expect(res.statusCode).toBe(404);
    expect(res.body).toHaveProperty("error");
  });

  test("DELETE /api/books/:id deletes a book", async () => {
    const res = await request(app).delete("/api/books/3");

    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(3);

    // Confirm it was removed
    const getRes = await request(app).get("/api/books");
    expect(getRes.body.length).toBe(2);
  });

  test("DELETE /api/books/:id returns 404 when not found", async () => {
    const res = await request(app).delete("/api/books/999");
    expect(res.statusCode).toBe(404);
    expect(res.body).toHaveProperty("error");
  });
});
