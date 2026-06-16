import { colorFor } from "../lib/colors";
import Stars from "./Stars";

// Tarjeta vertical tipo "lomo de libro" para el carrusel de destacados.
export default function BookSpine({ book, onClick }) {
  const c = colorFor(book.genre?.color);
  return (
    <button
      onClick={onClick}
      className={`group relative flex-shrink-0 w-40 h-64 rounded-card border ${c.border}
        ${c.bg} text-left p-4 flex flex-col justify-between shadow-card
        hover:-translate-y-1 transition-transform`}
    >
      <div>
        <span className={`stamp ${c.text}`}>{book.genre?.name ?? "Sin género"}</span>
        <h3 className="font-display font-bold text-lg leading-snug mt-3 line-clamp-4">
          {book.title}
        </h3>
      </div>
      <div>
        <p className="text-xs text-ink-soft line-clamp-1">{book.author?.name ?? "Anónimo"}</p>
        <div className="flex items-center justify-between mt-2">
          <Stars value={book.rating} />
          <span className="font-mono text-[10px] text-ink-soft">{book.year}</span>
        </div>
      </div>
      <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-crimson" />
    </button>
  );
}
