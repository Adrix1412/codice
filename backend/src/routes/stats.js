import { Router } from "express";
import { db, BOOK_SELECT, bookWithJoins } from "../db.js";

const router = Router();

router.get("/", (req, res) => {
  const totals = db.prepare(`
    SELECT
      (SELECT COUNT(*) FROM books) AS books,
      (SELECT COUNT(*) FROM authors) AS authors,
      (SELECT COUNT(*) FROM genres) AS genres,
      (SELECT COUNT(*) FROM books WHERE status = 'Prestado') AS loaned,
      (SELECT ROUND(AVG(rating), 2) FROM books) AS avg_rating
  `).get();

  const byGenre = db.prepare(`
    SELECT g.name, g.color, COUNT(b.id) AS count
    FROM genres g LEFT JOIN books b ON b.genre_id = g.id
    GROUP BY g.id ORDER BY count DESC
  `).all();

  const featured = db.prepare(BOOK_SELECT + " WHERE b.featured = 1 ORDER BY b.rating DESC")
    .all().map(bookWithJoins);

  const recent = db.prepare(BOOK_SELECT + " ORDER BY b.created_at DESC, b.id DESC LIMIT 6")
    .all().map(bookWithJoins);

  res.json({ totals, byGenre, featured, recent });
});

export default router;
