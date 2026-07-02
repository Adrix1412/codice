import { Router } from "express";
import { db } from "../db.js";

const router = Router();

export const PASTELS = ["crimson", "sage", "sky", "peach", "lilac", "butter", "ink"];

// Helper para validar colores (funciona en JS estándar)
const getValidColor = (color) => PASTELS.includes(color) ? color : "sage";

router.get("/", (req, res) => {
  const query = `
    SELECT g.*, COUNT(b.id) AS book_count
    FROM genres g LEFT JOIN books b ON b.genre_id = g.id
    GROUP BY g.id ORDER BY g.name ASC
  `;
  res.json(db.prepare(query).all());
});

router.post("/", (req, res) => {
  const { name, color } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({ error: "El nombre es obligatorio." });
  }

  try {
    const cleanName = name.trim();
    const cleanColor = getValidColor(color);
    
    const r = db.prepare("INSERT INTO genres (name, color) VALUES (?, ?)")
      .run(cleanName, cleanColor);
      
    res.status(201).json({ id: Number(r.lastInsertRowid), name: cleanName, color: cleanColor, book_count: 0 });
  } catch (e) {
    res.status(400).json({ error: "Ya existe un género con ese nombre." });
  }
});

router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { name, color } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({ error: "El nombre es obligatorio." });
  }
  
  const existing = db.prepare("SELECT id FROM genres WHERE id = ?").get(id);
  if (!existing) return res.status(404).json({ error: "Género no encontrado." });

  const cleanName = name.trim();
  const cleanColor = getValidColor(color);

  db.prepare("UPDATE genres SET name=?, color=? WHERE id=?")
    .run(cleanName, cleanColor, id);

  res.json({ id: Number(id), name: cleanName, color: cleanColor });
});

router.delete("/:id", (req, res) => {
  const r = db.prepare("DELETE FROM genres WHERE id = ?").run(req.params.id);
  if (r.changes === 0) return res.status(404).json({ error: "Género no encontrado." });
  res.status(204).end();
});

export default router;