import { Router } from "express";
import { db } from "../db.js";

const router = Router();

router.get("/", (req, res) => {
  const rows = db.prepare(`
    SELECT a.*, COUNT(b.id) AS book_count
    FROM authors a LEFT JOIN books b ON b.author_id = a.id
    GROUP BY a.id ORDER BY a.name ASC
  `).all();
  res.json(rows);
});

router.post("/", (req, res) => {
  const { name, nationality, bio } = req.body;
  if (!name || !name.trim())
    return res.status(400).json({ error: "El nombre es obligatorio." });
  const r = db.prepare("INSERT INTO authors (name, nationality, bio) VALUES (?, ?, ?)")
    .run(name.trim(), nationality || "", bio || "");
  res.status(201).json({ id: Number(r.lastInsertRowid), name, nationality, bio, book_count: 0 });
});

router.put("/:id", (req, res) => {
  const existing = db.prepare("SELECT id FROM authors WHERE id = ?").get(req.params.id);
  if (!existing) return res.status(404).json({ error: "Autor no encontrado." });
  const { name, nationality, bio } = req.body;
  if (!name || !name.trim())
    return res.status(400).json({ error: "El nombre es obligatorio." });
  db.prepare("UPDATE authors SET name=?, nationality=?, bio=? WHERE id=?")
    .run(name.trim(), nationality || "", bio || "", req.params.id);
  res.json({ id: Number(req.params.id), name, nationality, bio });
});

router.delete("/:id", (req, res) => {
  const r = db.prepare("DELETE FROM authors WHERE id = ?").run(req.params.id);
  if (r.changes === 0) return res.status(404).json({ error: "Autor no encontrado." });
  res.status(204).end();
});

export default router;
