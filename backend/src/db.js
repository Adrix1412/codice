import { DatabaseSync } from "node:sqlite";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = process.env.DB_PATH || path.join(__dirname, "..", "data", "codice.db");

export const db = new DatabaseSync(DB_PATH);

db.exec(`
  CREATE TABLE IF NOT EXISTS authors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    nationality TEXT DEFAULT '',
    bio TEXT DEFAULT ''
  );

  CREATE TABLE IF NOT EXISTS genres (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    color TEXT NOT NULL DEFAULT 'sage'
  );

  CREATE TABLE IF NOT EXISTS books (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    author_id INTEGER REFERENCES authors(id) ON DELETE SET NULL,
    genre_id INTEGER REFERENCES genres(id) ON DELETE SET NULL,
    year INTEGER,
    pages INTEGER,
    rating REAL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'Disponible',
    synopsis TEXT DEFAULT '',
    featured INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

export function bookWithJoins(row) {
  if (!row) return row;
  return {
    id: row.id,
    title: row.title,
    year: row.year,
    pages: row.pages,
    rating: row.rating,
    status: row.status,
    synopsis: row.synopsis,
    featured: !!row.featured,
    created_at: row.created_at,
    author_id: row.author_id,
    genre_id: row.genre_id,
    author: row.author_name ? { id: row.author_id, name: row.author_name } : null,
    genre: row.genre_name
      ? { id: row.genre_id, name: row.genre_name, color: row.genre_color }
      : null,
  };
}

export const BOOK_SELECT = `
  SELECT b.*, a.name AS author_name,
         g.name AS genre_name, g.color AS genre_color
  FROM books b
  LEFT JOIN authors a ON a.id = b.author_id
  LEFT JOIN genres g ON g.id = b.genre_id
`;
