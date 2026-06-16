const API = import.meta.env.VITE_API_URL || "http://localhost:4000";

async function req(path, opts = {}) {
  const res = await fetch(`${API}/api${path}`, {
    headers: { "Content-Type": "application/json" },
    ...opts,
  });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Error ${res.status}`);
  return data;
}

const qs = (params = {}) => {
  const clean = Object.fromEntries(
    Object.entries(params).filter(([, v]) => v !== "" && v != null)
  );
  const s = new URLSearchParams(clean).toString();
  return s ? `?${s}` : "";
};

export const api = {
  stats: () => req("/stats"),

  books: (params) => req(`/books${qs(params)}`),
  book: (id) => req(`/books/${id}`),
  createBook: (data) => req("/books", { method: "POST", body: JSON.stringify(data) }),
  updateBook: (id, data) => req(`/books/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteBook: (id) => req(`/books/${id}`, { method: "DELETE" }),

  authors: () => req("/authors"),
  createAuthor: (data) => req("/authors", { method: "POST", body: JSON.stringify(data) }),
  updateAuthor: (id, data) => req(`/authors/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteAuthor: (id) => req(`/authors/${id}`, { method: "DELETE" }),

  genres: () => req("/genres"),
  createGenre: (data) => req("/genres", { method: "POST", body: JSON.stringify(data) }),
  updateGenre: (id, data) => req(`/genres/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteGenre: (id) => req(`/genres/${id}`, { method: "DELETE" }),
};
