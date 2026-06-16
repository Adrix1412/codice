import { useEffect, useState } from "react";
import { api } from "../lib/api";
import Modal from "../components/Modal";
import { colorFor, PASTELS, PASTEL_LABELS } from "../lib/colors";

const EMPTY = { name: "", color: "sage" };

export default function Genres() {
  const [genres, setGenres] = useState([]);
  const [err, setErr] = useState("");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const load = () => api.genres().then(setGenres).catch((e) => setErr(e.message));
  useEffect(() => { load(); }, []);

  const openNew = () => { setForm(EMPTY); setModal({ mode: "new" }); };
  const openEdit = (g) => { setForm({ name: g.name, color: g.color }); setModal({ mode: "edit", g }); };

  const save = async () => {
    setErr("");
    if (!form.name.trim()) return setErr("El nombre es obligatorio.");
    try {
      if (modal.mode === "new") await api.createGenre(form);
      else await api.updateGenre(modal.g.id, form);
      setModal(null); load();
    } catch (e) { setErr(e.message); }
  };

  const remove = async (id) => {
    try { await api.deleteGenre(id); setConfirmDelete(null); load(); }
    catch (e) { setErr(e.message); }
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-sage-dark">Catálogo</p>
          <h1 className="font-display font-black text-3xl">Géneros</h1>
        </div>
        <button onClick={openNew}
          className="bg-crimson text-paper px-4 py-2 rounded-card font-medium hover:bg-crimson-dark transition">
          + Nuevo género
        </button>
      </header>

      {err && <p className="text-crimson text-sm">{err}</p>}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {genres.map((g) => {
          const c = colorFor(g.color);
          return (
            <div key={g.id} className={`border rounded-card shadow-card p-4 ${c.bg} ${c.border}`}>
              <div className="flex justify-between items-start gap-2">
                <h3 className="font-display font-bold text-lg">{g.name}</h3>
                <span className={`stamp ${c.text} shrink-0`}>{g.book_count} libro{g.book_count === 1 ? "" : "s"}</span>
              </div>
              <p className={`text-xs mt-1 ${c.text}`}>Color: {PASTEL_LABELS[g.color] ?? g.color}</p>
              <div className="mt-3 flex gap-3 text-sm">
                <button onClick={() => openEdit(g)} className="text-ink-soft hover:text-ink">Editar</button>
                <button onClick={() => setConfirmDelete(g)} className="text-crimson hover:text-crimson-dark">Eliminar</button>
              </div>
            </div>
          );
        })}
      </div>

      <Modal open={!!modal} title={modal?.mode === "new" ? "Nuevo género" : "Editar género"}
        onClose={() => setModal(null)}
        footer={
          <>
            <button onClick={() => setModal(null)} className="px-4 py-2 rounded-card border border-ink/15 hover:bg-paper-2">Cancelar</button>
            <button onClick={save} className="px-4 py-2 rounded-card bg-crimson text-paper hover:bg-crimson-dark">Guardar</button>
          </>
        }>
        <div className="space-y-3">
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="input" placeholder="Nombre del género" />
          <div>
            <span className="block text-xs uppercase tracking-wide text-ink-soft font-mono mb-2">Color</span>
            <div className="flex flex-wrap gap-2">
              {PASTELS.map((p) => {
                const c = colorFor(p);
                return (
                  <button key={p} type="button" onClick={() => setForm({ ...form, color: p })}
                    className={`w-9 h-9 rounded-full ${c.solid} border-2
                      ${form.color === p ? "border-ink" : "border-transparent"}`}
                    title={PASTEL_LABELS[p]} />
                );
              })}
            </div>
          </div>
        </div>
      </Modal>

      <Modal open={!!confirmDelete} title="Eliminar género" onClose={() => setConfirmDelete(null)}
        footer={
          <>
            <button onClick={() => setConfirmDelete(null)} className="px-4 py-2 rounded-card border border-ink/15 hover:bg-paper-2">Cancelar</button>
            <button onClick={() => remove(confirmDelete.id)} className="px-4 py-2 rounded-card bg-crimson text-paper hover:bg-crimson-dark">Eliminar</button>
          </>
        }>
        <p>¿Eliminar el género <b>{confirmDelete?.name}</b>? Los libros con este género quedarán sin clasificar.</p>
      </Modal>
    </div>
  );
}
