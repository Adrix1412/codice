import { Router } from "express";
import { db, BOOK_SELECT, bookWithJoins } from "../db.js";

const router = Router();

// GET /api/books?search=&genre_id=&author_id=&status=&featured=1
router.get("/", (req, res) => {
  const { search, genre_id, author_id, status, featured } = req.query;
  const where = [];
  const params = [];

  if (search) {
    where.push("(b.title LIKE ? OR a.name LIKE ?)");
    params.push(`%${search}%`, `%${search}%`);
  }
  if (genre_id) { where.push("b.genre_id = ?"); params.push(genre_id); }
  if (author_id) { where.push("b.author_id = ?"); params.push(author_id); }
  if (status) { where.push("b.status = ?"); params.push(status); }
  if (featured) { where.push("b.featured = 1"); }

  const sql = BOOK_SELECT +
    (where.length ? ` WHERE ${where.join(" AND ")}` : "") +
    " ORDER BY b.created_at DESC, b.id DESC";

  const rows = db.prepare(sql).all(...params);
  res.json(rows.map(bookWithJoins));
});

router.get("/:id", (req, res) => {
  const row = db.prepare(BOOK_SELECT + " WHERE b.id = ?").get(req.params.id);
  if (!row) return res.status(404).json({ error: "Libro no encontrado." });
  res.json(bookWithJoins(row));
});

router.post("/", (req, res) => {
  const b = req.body;
  if (!b.title || !b.title.trim())
    return res.status(400).json({ error: "El título es obligatorio." });

  const stmt = db.prepare(`
    INSERT INTO books (title, author_id, genre_id, year, pages, rating, status, synopsis, featured)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const r = stmt.run(
    b.title.trim(),
    b.author_id || null,
    b.genre_id || null,
    b.year || null,
    b.pages || null,
    b.rating ?? 0,
    b.status || "Disponible",
    b.synopsis || "",
    b.featured ? 1 : 0
  );
  const row = db.prepare(BOOK_SELECT + " WHERE b.id = ?").get(r.lastInsertRowid);
  res.status(201).json(bookWithJoins(row));
});

router.put("/:id", (req, res) => {
  const existing = db.prepare("SELECT id FROM books WHERE id = ?").get(req.params.id);
  if (!existing) return res.status(404).json({ error: "Libro no encontrado." });

  const b = req.body;
  if (!b.title || !b.title.trim())
    return res.status(400).json({ error: "El título es obligatorio." });

  db.prepare(`
    UPDATE books SET title=?, author_id=?, genre_id=?, year=?, pages=?,
      rating=?, status=?, synopsis=?, featured=?
    WHERE id=?
  `).run(
    b.title.trim(),
    b.author_id || null,
    b.genre_id || null,
    b.year || null,
    b.pages || null,
    b.rating ?? 0,
    b.status || "Disponible",
    b.synopsis || "",
    b.featured ? 1 : 0,
    req.params.id
  );

  const row = db.prepare(BOOK_SELECT + " WHERE b.id = ?").get(req.params.id);
  res.json(bookWithJoins(row));
});

router.delete("/:id", (req, res) => {
  const r = db.prepare("DELETE FROM books WHERE id = ?").run(req.params.id);
  if (r.changes === 0) return res.status(404).json({ error: "Libro no encontrado." });
  res.status(204).end();
});

export default router;
