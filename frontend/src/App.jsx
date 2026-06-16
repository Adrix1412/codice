import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Books from "./pages/Books";
import Authors from "./pages/Authors";
import Genres from "./pages/Genres";

export default function App() {
  const [page, setPage] = useState("dashboard");

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <Sidebar page={page} setPage={setPage} />
      <main className="flex-1 px-4 sm:px-6 lg:px-10 py-6 md:py-8 max-w-6xl mx-auto w-full">
        {page === "dashboard" && <Dashboard setPage={setPage} />}
        {page === "books" && <Books />}
        {page === "authors" && <Authors />}
        {page === "genres" && <Genres />}
      </main>
    </div>
  );
}
