import express from "express";
import cors from "cors";

import { db } from "./db.js";
import booksRouter from "./routes/books.js";
import authorsRouter from "./routes/authors.js";
import genresRouter from "./routes/genres.js";
import statsRouter from "./routes/stats.js";
import { seedIfEmpty } from "./seed.js";

// Siembra datos demo solo la primera vez (BD vacía). En deploys posteriores
// con volumen persistente, esto NO toca los datos que ya guardó el usuario.
seedIfEmpty();

const app = express();
const PORT = process.env.PORT || 4000;

const allowedOrigins = (process.env.CORS_ORIGIN || "").split(",").filter(Boolean);
app.use(cors({
  origin: allowedOrigins.length ? allowedOrigins : true,
}));
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ ok: true, name: "Códice API" }));
app.use("/api/books", booksRouter);
app.use("/api/authors", authorsRouter);
app.use("/api/genres", genresRouter);
app.use("/api/stats", statsRouter);

// 404 para rutas /api/* desconocidas
app.use("/api", (req, res) => res.status(404).json({ error: "Ruta no encontrada." }));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Error interno del servidor." });
});

const server = app.listen(PORT, () => {
  console.log(`Códice API corriendo en http://localhost:${PORT}`);
});

function shutdown() {
  server.close(() => {
    db.close();
    process.exit(0);
  });
}
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
