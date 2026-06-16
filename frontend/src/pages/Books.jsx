import { useEffect, useState } from "react";
import { api } from "../lib/api";
import Modal from "../components/Modal";
import Stars from "../components/Stars";
import { colorFor } from "../lib/colors";

const EMPTY = {
  title: "", author_id: "", genre_id: "", year: "", pages: "",
  rating: "", status: "Disponible", synopsis: "", featured: false,
};

export default function Books() {
  const [books, setBooks] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [genres, setGenres] = useState([]);
  const [search, setSearch] = useState("");
  const [genreFilter, setGenreFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const [modal, setModal] = useState(null); // {mode: 'new'|'edit', book}
  const [form, setForm] = useState(EMPTY);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const loadBooks = () => {
    api.books({ search, genre_id: genreFilter, status: statusFilter })
      .then(setBooks).catch((e) => setErr(e.message));
  };

  useEffect(() => {
    setLoading(true);
    Promise.all([api.authors(), api.genres()])
      .then(([a, g]) => { setAuthors(a); setGenres(g); })
      .then(loadBooks)
      .catch((e) => setErr(e.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { if (!loading) loadBooks(); }, [search, genreFilter, statusFilter]);

  const openNew = () => { setForm(EMPTY); setModal({ mode: "new" }); };
  const openEdit = (b) => {
    setForm({
      title: b.title, author_id: b.author_id ?? "", genre_id: b.genre_id ?? "",
      year: b.year ?? "", pages: b.pages ?? "", rating: b.rating ?? "",
      status: b.status, synopsis: b.synopsis ?? "", featured: b.featured,
    });
    setModal({ mode: "edit", book: b });
  };

  const save = async () => {
    setErr("");
    const payload = {
      ...form,
      author_id: form.author_id || null,
      genre_id: form.genre_id || null,
      year: form.year ? +form.year : null,
      pages: form.pages ? +form.pages : null,
      rating: form.rating ? +form.rating : 0,
    };
    try {
      if (modal.mode === "new") await api.createBook(payload);
      else await api.updateBook(modal.book.id, payload);
      setModal(null);
      loadBooks();
    } catch (e) {
      setErr(e.message);
    }
  };

  const remove = async (id) => {
    try {
      await api.deleteBook(id);
      setConfirmDelete(null);
      loadBooks();
    } catch (e) {
      setErr(e.message);
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-crimson">Catálogo</p>
          <h1 className="font-display font-black text-3xl">Libros</h1>
        </div>
        <button onClick={openNew}
          className="bg-crimson text-paper px-4 py-2 rounded-card font-medium hover:bg-crimson-dark transition">
          + Nuevo libro
        </button>
      </header>

      {/* Filtros */}
      <div className="flex flex-wrap gap-2">
        <input
          value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por título o autor…"
          className="flex-1 min-w-[200px] bg-paper border border-ink/15 rounded-card px-4 py-2
                     focus:outline-none focus:border-crimson"
        />
        <select value={genreFilter} onChange={(e) => setGenreFilter(e.target.value)}
          className="bg-paper border border-ink/15 rounded-card px-3 py-2 focus:outline-none focus:border-crimson">
          <option value="">Todos los géneros</option>
          {genres.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-paper border border-ink/15 rounded-card px-3 py-2 focus:outline-none focus:border-crimson">
          <option value="">Todos los estados</option>
          <option value="Disponible">Disponible</option>
          <option value="Prestado">Prestado</option>
        </select>
      </div>

      {err && <p className="text-crimson text-sm">{err}</p>}

      {/* Tabla */}
      <div className="bg-paper border border-ink/10 rounded-card shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b border-ink/10 text-ink-soft font-mono text-xs uppercase">
                <th className="px-4 py-3">Título</th>
                <th className="px-4 py-3 hidden sm:table-cell">Autor</th>
                <th className="px-4 py-3 hidden md:table-cell">Género</th>
                <th className="px-4 py-3 hidden lg:table-cell">Año</th>
                <th className="px-4 py-3">Rating</th>
                <th className="px-4 py-3">Estado</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {books.map((b) => {
                const c = colorFor(b.genre?.color);
                return (
                  <tr key={b.id} className="border-b border-ink/5 hover:bg-paper-2/60">
                    <td className="px-4 py-3 font-medium max-w-[220px]">
                      <div className="flex items-center gap-2">
                        {b.featured && <span title="Destacado" className="text-crimson">★</span>}
                        <span className="truncate">{b.title}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell text-ink-soft">{b.author?.name ?? "—"}</td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <span className={`stamp ${c.text}`}>{b.genre?.name ?? "—"}</span>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell text-ink-soft">{b.year ?? "—"}</td>
                    <td className="px-4 py-3"><Stars value={b.rating} /></td>
                    <td className="px-4 py-3">
                      <span className={`stamp ${b.status === "Disponible" ? "text-sage-dark" : "text-crimson-dark"}`}>
                        {b.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <button onClick={() => openEdit(b)} className="text-ink-soft hover:text-ink mr-3">Editar</button>
                      <button onClick={() => setConfirmDelete(b)} className="text-crimson hover:text-crimson-dark">Eliminar</button>
                    </td>
                  </tr>
                );
              })}
              {books.length === 0 && !loading && (
                <tr><td colSpan={7} className="px-4 py-8 text-center text-ink-soft">
                  No hay libros que coincidan con la búsqueda.
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal crear/editar */}
      <Modal
        open={!!modal}
        title={modal?.mode === "new" ? "Nuevo libro" : "Editar libro"}
        onClose={() => setModal(null)}
        footer={
          <>
            <button onClick={() => setModal(null)}
              className="px-4 py-2 rounded-card border border-ink/15 hover:bg-paper-2">Cancelar</button>
            <button onClick={save}
              className="px-4 py-2 rounded-card bg-crimson text-paper hover:bg-crimson-dark">Guardar</button>
          </>
        }
      >
        <div className="space-y-3">
          <Field label="Título">
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="input" placeholder="Título del libro" />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Autor">
              <select value={form.author_id} onChange={(e) => setForm({ ...form, author_id: e.target.value })} className="input">
                <option value="">— Sin autor —</option>
                {authors.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
              </select>
            </Field>
            <Field label="Género">
              <select value={form.genre_id} onChange={(e) => setForm({ ...form, genre_id: e.target.value })} className="input">
                <option value="">— Sin género —</option>
                {genres.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
              </select>
            </Field>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <Field label="Año">
              <input type="number" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} className="input" />
            </Field>
            <Field label="Páginas">
              <input type="number" value={form.pages} onChange={(e) => setForm({ ...form, pages: e.target.value })} className="input" />
            </Field>
            <Field label="Rating (0-5)">
              <input type="number" step="0.1" min="0" max="5" value={form.rating}
                onChange={(e) => setForm({ ...form, rating: e.target.value })} className="input" />
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-3 items-end">
            <Field label="Estado">
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="input">
                <option value="Disponible">Disponible</option>
                <option value="Prestado">Prestado</option>
              </select>
            </Field>
            <label className="flex items-center gap-2 pb-2 cursor-pointer">
              <input type="checkbox" checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                className="accent-crimson w-4 h-4" />
              <span className="text-sm">Destacado (aparece en el carrusel)</span>
            </label>
          </div>
          <Field label="Sinopsis">
            <textarea value={form.synopsis} onChange={(e) => setForm({ ...form, synopsis: e.target.value })}
              className="input min-h-[80px]" placeholder="Breve descripción…" />
          </Field>
          {err && <p className="text-crimson text-sm">{err}</p>}
        </div>
      </Modal>

      {/* Confirmar eliminación */}
      <Modal
        open={!!confirmDelete}
        title="Eliminar libro"
        onClose={() => setConfirmDelete(null)}
        footer={
          <>
            <button onClick={() => setConfirmDelete(null)}
              className="px-4 py-2 rounded-card border border-ink/15 hover:bg-paper-2">Cancelar</button>
            <button onClick={() => remove(confirmDelete.id)}
              className="px-4 py-2 rounded-card bg-crimson text-paper hover:bg-crimson-dark">Eliminar</button>
          </>
        }
      >
        <p>¿Seguro que quieres eliminar <b>{confirmDelete?.title}</b> del catálogo? Esta acción no se puede deshacer.</p>
      </Modal>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-wide text-ink-soft font-mono mb-1">{label}</span>
      {children}
    </label>
  );
}
