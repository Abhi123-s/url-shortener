import React, { useState } from "react";
import "./URLList.css";

function URLList({ urls, allUrls, setUrls }) {
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editOriginal, setEditOriginal] = useState("");

 
  const ensureValidUrl = (link) => {
    if (!link) return "";
    if (link.startsWith("http://") || link.startsWith("https://")) return link;
    return "https://" + link;
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm("Delete this URL?");
    if (!confirmed) return;
    const updated = allUrls.filter((u) => u.id !== id);
    setUrls(updated);
  };

  
  const handleEditStart = (id) => {
    const item = allUrls.find((u) => u.id === id);
    if (!item) return;
    setEditingId(id);
    setEditTitle(item.title || "");
    setEditOriginal(item.original || "");
  };

  
  const handleSave = (id) => {
    if (!editTitle.trim() || !editOriginal.trim()) {
      alert("Title and URL cannot be empty");
      return;
    }
    const updated = allUrls.map((u) =>
      u.id === id ? { ...u, title: editTitle.trim(), original: editOriginal.trim() } : u
    );
    setUrls(updated);
    setEditingId(null);
  };

  const handleCancel = () => {
    setEditingId(null);
  };

  return (
    <div className="url-list">
      {urls.length === 0 ? (
        <p style={{ textAlign: "center" }}>No URLs found.</p>
      ) : (
        urls.map((u) => (
          <div className="url-card" key={u.id}>
            {editingId === u.id ? (
              <>
                <input
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  placeholder="Edit title"
                />
                <input
                  value={editOriginal}
                  onChange={(e) => setEditOriginal(e.target.value)}
                  placeholder="Edit original URL"
                />
                <div className="btn-group">
                  <button onClick={() => handleSave(u.id)}>Save</button>
                  <button onClick={handleCancel}>Cancel</button>
                </div>
              </>
            ) : (
              <>
                <h3>{u.title}</h3>
                <p>
                  <strong>Original:</strong>{" "}
                  <a href={ensureValidUrl(u.original)} target="_blank" rel="noreferrer">
                    {u.original}
                  </a>
                </p>
                <p>
                  <strong>Short:</strong>{" "}
                  
                  <a href={ensureValidUrl(u.original)} target="_blank" rel="noreferrer">
                    {u.short}
                  </a>
                </p>
                <p className="added-time">
                  <small>
                    <strong>Added on:</strong> {u.added}
                  </small>
                </p>

                <div className="btn-group">
                  <button onClick={() => handleEditStart(u.id)}>Edit</button>
                  <button onClick={() => handleDelete(u.id)}>Delete</button>
                </div>
              </>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default URLList;
