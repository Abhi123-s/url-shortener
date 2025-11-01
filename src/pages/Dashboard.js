import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import URLForm from "../components/URLForm";
import URLList from "../components/URLList";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import "./Dashboard.css";

function Dashboard() {
  const user = useSelector((state) => state.auth.user);

  
  const storageKey = user && user.email ? `urls_${user.email}` : "urls_guest";

 
  const initial = (() => {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  })();

  const [urls, setUrls] = useState(initial);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 4;

 
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(urls));
    } catch (e) {
      console.error("Failed to save urls", e);
    }
  }, [urls, storageKey]);

  
  const filtered = urls.filter(
    (u) =>
      (u.title || "").toLowerCase().includes(search.toLowerCase()) ||
      (u.original || "").toLowerCase().includes(search.toLowerCase())
  );

  const start = (page - 1) * perPage;
  const shown = filtered.slice(start, start + perPage);

  return (
    <div className="dashboard-container">
      <h2>Hello, {user?.name || "User"}</h2>

  
      <URLForm urls={urls} setUrls={setUrls} />
      <SearchBar search={search} setSearch={setSearch} />
      <URLList urls={shown} allUrls={urls} setUrls={setUrls} />
      {filtered.length > perPage && (
        <Pagination
          total={filtered.length}
          perPage={perPage}
          setPage={setPage}
          currentPage={page}
        />
      )}
    </div>
  );
}

export default Dashboard;
