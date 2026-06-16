import { useEffect, useState } from "react";
import { api } from "../lib/api";
import StatCard from "../components/StatCard";
import Carousel from "../components/Carousel";
import BookSpine from "../components/BookSpine";
import { colorFor } from "../lib/colors";

export default function Dashboard({ setPage }) {
  const [data, setData] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    api.stats().then(setData).catch((e) => setErr(e.message));
  }, []);

  if (err) return <p className="text-crimson">Error: {err}</p>;
  if (!data) return <p className="text-ink-soft">Cargando catálogo…</p>;

  const { totals, byGenre, featured, recent } = data;
  const maxGenre = Math.max(...byGenre.map((g) => g.count), 1);

  return (
    <div className="space-y-10">
      <header>
        <p className="font-mono text-xs uppercase tracking-widest text-crimson">
          Catálogo general
        </p>
        <h1 className="font-display font-black text-3xl md:text-4xl mt-1">
          Buenas, Adrix — esto es tu biblioteca
        </h1>
      </header>

      {/* Stats */}
      <section className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <StatCard label="Libros" value={totals.books} accent="crimson" />
        <StatCard label="Autores" value={totals.authors} accent="sky" />
        <StatCard label="Géneros" value={totals.genres} accent="sage" />
        <StatCard label="Prestados" value={totals.loaned} accent="ink" />
        <StatCard label="Rating prom." value={totals.avg_rating ?? "—"} accent="crimson" />
      </section>

      {/* Destacados — carrusel */}
      <section>
        <div className="flex items-center justify-between mb-4 gap-2">
          <h2 className="font-display font-bold text-xl">Destacados de la Cosmere y más</h2>
          <button onClick={() => setPage("books")}
            className="text-sm font-medium text-crimson hover:underline shrink-0">
            Ver todo →
          </button>
        </div>
        <Carousel>
          {featured.map((b) => (
            <BookSpine key={b.id} book={b} onClick={() => setPage("books")} />
          ))}
        </Carousel>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        {/* Distribución por género */}
        <div className="bg-paper border border-ink/10 rounded-card shadow-card p-5">
          <h2 className="font-display font-bold text-lg mb-4">Distribución por género</h2>
          <div className="space-y-3">
            {byGenre.map((g) => {
              const c = colorFor(g.color);
              return (
                <div key={g.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{g.name}</span>
                    <span className="font-mono text-ink-soft">{g.count}</span>
                  </div>
                  <div className="h-2 rounded-full bg-ink/5">
                    <div
                      className={`h-2 rounded-full ${c.solid}`}
                      style={{ width: `${(g.count / maxGenre) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recién agregados */}
        <div className="bg-paper border border-ink/10 rounded-card shadow-card p-5">
          <h2 className="font-display font-bold text-lg mb-4">Añadidos recientemente</h2>
          <ul className="divide-y divide-ink/10">
            {recent.map((b) => {
              const c = colorFor(b.genre?.color);
              return (
                <li key={b.id} className="py-2.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-medium truncate">{b.title}</p>
                    <p className="text-xs text-ink-soft truncate">{b.author?.name}</p>
                  </div>
                  <span className={`stamp shrink-0 ${c.text}`}>{b.genre?.name}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
