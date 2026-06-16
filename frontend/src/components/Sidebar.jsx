const ITEMS = [
  { id: "dashboard", label: "Resumen", icon: "◧" },
  { id: "books", label: "Libros", icon: "▤" },
  { id: "authors", label: "Autores", icon: "✎" },
  { id: "genres", label: "Géneros", icon: "◍" },
];

export default function Sidebar({ page, setPage }) {
  return (
    <aside className="w-full md:w-60 md:min-h-screen bg-ink text-paper flex md:flex-col">
      <div className="px-6 py-6 hidden md:block">
        <div className="font-display text-3xl font-black tracking-tight">Códice</div>
        <p className="text-paper/50 text-xs mt-1 font-mono">CATÁLOGO · BIBLIOTECA</p>
      </div>
      <nav className="flex md:flex-col w-full md:px-3 md:gap-1 justify-around md:justify-start">
        {ITEMS.map((it) => (
          <button
            key={it.id}
            onClick={() => setPage(it.id)}
            className={`flex items-center gap-3 px-4 py-3 md:px-4 md:rounded-card text-sm font-medium transition
              ${page === it.id
                ? "bg-crimson text-paper"
                : "text-paper/70 hover:bg-paper/10 hover:text-paper"}`}
          >
            <span className="text-base">{it.icon}</span>
            <span className="hidden sm:inline">{it.label}</span>
          </button>
        ))}
      </nav>
      <div className="hidden md:block mt-auto px-6 py-6 text-paper/40 text-xs">
        <p className="font-mono">FICHA Nº 001-2026</p>
        <p className="mt-1">Adrián Durán · COTEPECOS</p>
      </div>
    </aside>
  );
}
