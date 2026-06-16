import { useEffect, useState } from "react";
import { api } from "../lib/api";
import Modal from "../components/Modal";

const EMPTY = { name: "", nationality: "", bio: "" };

export default function Authors() {
  const [authors, setAuthors] = useState([]);
  const [err, setErr] = useState("");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const load = () => api.authors().then(setAuthors).catch((e) => setErr(e.message));
  useEffect(() => { load(); }, []);

  const openNew = () => { setForm(EMPTY); setModal({ mode: "new" }); };
  const openEdit = (a) => { setForm({ name: a.name, nationality: a.nationality, bio: a.bio }); setModal({ mode: "edit", a }); };

  const save = async () => {
    setErr("");
    if (!form.name.trim()) return setErr("El nombre es obligatorio.");
    try {
      if (modal.mode === "new") await api.createAuthor(form);
      else await api.updateAuthor(modal.a.id, form);
      setModal(null); load();
    } catch (e) { setErr(e.message); }
  };

  const remove = async (id) => {
    try { await api.deleteAuthor(id); setConfirmDelete(null); load(); }
    catch (e) { setErr(e.message); }
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-sky-dark">Catálogo</p>
          <h1 className="font-display font-black text-3xl">Autores</h1>
        </div>
        <button onClick={openNew}
          className="bg-crimson text-paper px-4 py-2 rounded-card font-medium hover:bg-crimson-dark transition">
          + Nuevo autor
        </button>
      </header>

      {err && <p className="text-crimson text-sm">{err}</p>}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {authors.map((a) => (
          <div key={a.id} className="bg-paper border border-ink/10 rounded-card shadow-card p-4">
            <div className="flex justify-between items-start gap-2">
              <div>
                <h3 className="font-display font-bold text-lg">{a.name}</h3>
                <p className="text-xs text-ink-soft">{a.nationality || "Nacionalidad no registrada"}</p>
              </div>
              <span className="stamp text-sky-dark shrink-0">{a.book_count} libro{a.book_count === 1 ? "" : "s"}</span>
            </div>
            {a.bio && <p className="text-sm text-ink-soft mt-2 line-clamp-3">{a.bio}</p>}
            <div className="mt-3 flex gap-3 text-sm">
              <button onClick={() => openEdit(a)} className="text-ink-soft hover:text-ink">Editar</button>
              <button onClick={() => setConfirmDelete(a)} className="text-crimson hover:text-crimson-dark">Eliminar</button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!modal} title={modal?.mode === "new" ? "Nuevo autor" : "Editar autor"}
        onClose={() => setModal(null)}
        footer={
          <>
            <button onClick={() => setModal(null)} className="px-4 py-2 rounded-card border border-ink/15 hover:bg-paper-2">Cancelar</button>
            <button onClick={save} className="px-4 py-2 rounded-card bg-crimson text-paper hover:bg-crimson-dark">Guardar</button>
          </>
        }>
        <div className="space-y-3">
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="input" placeholder="Nombre completo" />
          <input value={form.nationality} onChange={(e) => setForm({ ...form, nationality: e.target.value })}
            className="input" placeholder="Nacionalidad" />
          <textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })}
            className="input min-h-[80px]" placeholder="Biografía breve (opcional)" />
        </div>
      </Modal>

      <Modal open={!!confirmDelete} title="Eliminar autor" onClose={() => setConfirmDelete(null)}
        footer={
          <>
            <button onClick={() => setConfirmDelete(null)} className="px-4 py-2 rounded-card border border-ink/15 hover:bg-paper-2">Cancelar</button>
            <button onClick={() => remove(confirmDelete.id)} className="px-4 py-2 rounded-card bg-crimson text-paper hover:bg-crimson-dark">Eliminar</button>
          </>
        }>
        <p>¿Eliminar a <b>{confirmDelete?.name}</b>? Sus libros quedarán sin autor asignado.</p>
      </Modal>
    </div>
  );
}
