import express from "express";
import cors from "cors";
import sqlite3 from "sqlite3";
import bodyParser from "body-parser";
import { randomUUID } from "crypto";

const app = express();
app.use(cors());
app.use(bodyParser.json());

// SQLite database
const db = new sqlite3.Database("blog.db");

// Create table 
db.run(`CREATE TABLE IF NOT EXISTS posts (
  id TEXT PRIMARY KEY,
  title TEXT,
  content TEXT,
  createdAt TEXT
)`);

// Get all posts
app.get("/posts", (_, res) => {
  db.all("SELECT * FROM posts ORDER BY createdAt DESC", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Get single post
app.get("/posts/:id", (req, res) => {
  const id = req.params.id;
  db.get("SELECT * FROM posts WHERE id = ?", [id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: "Post not found" });
    res.json(row);
  });
});

// Create new post
app.post("/posts", (req, res) => {
  const { title, content } = req.body;
  const id = randomUUID();
  const createdAt = new Date().toISOString();

  db.run(
    "INSERT INTO posts (id, title, content, createdAt) VALUES (?, ?, ?, ?)",
    [id, title, content, createdAt],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id, title, content, createdAt });
    }
  );
});

// Delete post
app.delete("/posts/:id", (req, res) => {
  const id = req.params.id;
  db.run("DELETE FROM posts WHERE id = ?", [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
});

app.listen(5000, () => console.log("Backend running at http://localhost:5000"));
