# 📚 Códice · Catálogo de Libros

Aplicación full-stack de catálogo/biblioteca con **CRUD completo**, dashboard con estadísticas,
carrusel de destacados y filtros por género y estado.

> Stack: **React (Vite + Tailwind)** · **Node.js + Express** · **SQLite (node:sqlite nativo)**  
> Deploy: **Railway** (backend) + **Vercel** (frontend)

---

## 📁 Estructura

```
codice/
├── backend/           # Node.js + Express + SQLite
│   ├── src/
│   │   ├── db.js      # conexión y esquema SQLite
│   │   ├── seed.js    # 6 géneros, 22 autores, 32 libros de demo
│   │   ├── server.js  # app Express + rutas
│   │   └── routes/    # books, authors, genres, stats
│   ├── data/          # codice.db (se genera al arrancar)
│   └── railway.json
└── frontend/          # React + Vite + Tailwind
    └── src/
        ├── pages/     # Dashboard, Books, Authors, Genres
        ├── components/ # Sidebar, Carousel, BookSpine, Modal...
        └── lib/       # api.js, colors.js
```

---

## ▶️ Correr en local

Necesitas **Node.js 22+**. Abre **dos terminales**.

### 1) Backend

```bash
cd backend
npm install
npm start
# El servidor arranca en http://localhost:4000
# La BD se siembra automáticamente si está vacía (32 libros demo)
# Para resembrar manualmente: npm run seed
```

### 2) Frontend

```bash
cd frontend
cp .env.example .env     # (Mac/Linux) o: copy .env.example .env (Windows)
npm install
npm run dev
# Abre http://localhost:5174
```

### Probar la app

1. **Resumen** — dashboard con estadísticas, carrusel de destacados y distribución por género.
2. **Libros** — tabla con búsqueda de texto, filtro por género/estado, y botones Editar/Eliminar.  
   Clic en **+ Nuevo libro** para crear desde el modal.
3. **Autores / Géneros** — misma mecánica CRUD, en tarjetas con colores pastel.

---

## 🌐 API REST

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/stats` | Estadísticas del dashboard |
| GET | `/api/books?search=&genre_id=&status=&featured=` | Lista de libros (filtrable) |
| POST | `/api/books` | Crear libro |
| PUT | `/api/books/:id` | Editar libro |
| DELETE | `/api/books/:id` | Eliminar libro |
| GET/POST/PUT/DELETE | `/api/authors` | CRUD de autores |
| GET/POST/PUT/DELETE | `/api/genres` | CRUD de géneros |

---

## 🎨 Diseño

Paleta tipo "catálogo de biblioteca": fondo **papel** (#FAF6EF), tinta **negra** (#211C18),
rojo **carmesí** (#C81D3F) como acento principal, más pasteles por género
(Salvia · Cielo · Durazno · Lila · Mantequilla · Tinta).  
Tipografías: **Fraunces** (serif display) · **Work Sans** (UI) · **Space Mono** (datos/badges).

---

## 🚀 Deploy

### Backend → Railway
1. Sube el repo a GitHub (ver abajo).
2. En Railway: **New Project → Deploy from GitHub**, root = `backend`.
3. Variables de entorno: `PORT` (Railway lo pone automático), `DB_PATH=/data/codice.db`.
4. Agrega un **Volume** en `/data` para que la BD persista entre deploys.
5. Variable `CORS_ORIGIN=https://tu-frontend.vercel.app`.

### Frontend → Vercel
1. **New Project → Import** el mismo repo, root = `frontend`.
2. Variable: `VITE_API_URL=https://tu-backend.up.railway.app`.
3. Deploy — Vercel detecta Vite automáticamente.

---

## 🐙 Subir a GitHub

```bash
git init
git add .
git commit -m "Códice: catálogo de libros full-stack con CRUD y dashboard"
git branch -M main
git remote add origin https://github.com/Adrix1412/codice.git
git push -u origin main
```

---

Hecho por **Adrián Durán** · COTEPECOS · Desarrollo Web · 2026
