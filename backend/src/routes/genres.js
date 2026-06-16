import { Router } from "express";
import { db } from "../db.js";

const router = Router();

// Colores pastel permitidos para las etiquetas de género
export const PASTELS = ["crimson", "sage", "sky", "peach", "lilac", "butter", "ink"];

router.get("/", (req, res) => {
  const rows = db.prepare(`
    SELECT g.*, COUNT(b.id) AS book_count
    FROM genres g LEFT JOIN books b ON b.genre_id = g.id
    GROUP BY g.id ORDER BY g.name ASC
  `).all();
  res.json(rows);
});

router.post("/", (req, res) => {
  const { name, color } = req.body;
  if (!name || !name.trim())
    return res.status(400).json({ error: "El nombre es obligatorio." });
  try {
    const r = db.prepare("INSERT INTO genres (name, color) VALUES (?, ?)")
      .run(name.trim(), PASTELS.includes(color) ? color : "sage");
    res.status(201).json({ id: Number(r.lastInsertRowid), name, color, book_count: 0 });
  } catch (e) {
    res.status(400).json({ error: "Ya existe un género con ese nombre." });
  }
});

router.put("/:id", (req, res) => {
  const existing = db.prepare("SELECT id FROM genres WHERE id = ?").get(req.params.id);
  if (!existing) return res.status(404).json({ error: "Género no encontrado." });
  const { name, color } = req.body;
  if (!name || !name.trim())
    return res.status(400).json({ error: "El nombre es obligatorio." });
  db.prepare("UPDATE genres SET name=?, color=? WHERE id=?")
    .run(name.trim(), PASTELS.includes(color) ? color : "sage", req.params.id);
  res.json({ id: Number(req.params.id), name, color });
});

router.delete("/:id", (req, res) => {
  const r = db.prepare("DELETE FROM genres WHERE id = ?").run(req.params.id);
  if (r.changes === 0) return res.status(404).json({ error: "Género no encontrado." });
  res.status(204).end();
});

export default router;
