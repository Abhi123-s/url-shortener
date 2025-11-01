import React, { useState, useEffect } from "react";

function URLForm({ urls, setUrls }) {
  const [title, setTitle] = useState("");
  const [original, setOriginal] = useState("");

  const makeShortId = () => Math.random().toString(36).substring(2, 8);

  const handleAdd = (e) => {
    e.preventDefault();

    if (!title.trim() || !original.trim()) {
      alert("Please enter both title and URL");
      return;
    }

    if (urls.length >= 5) {
      alert("You can only add up to 5 URLs");
      return;
    }

    const shortId = makeShortId();
    const shortUrl = `${window.location.origin}/${shortId}`;

    const newUrl = {
      id: Date.now(),
      title: title.trim(),
      original: original.trim(),
      short: shortUrl,
      shortId,
      added: new Date().toLocaleString(),
    };

    const updated = [...urls, newUrl];
    setUrls(updated);
    localStorage.setItem("urls", JSON.stringify(updated));

    setTitle("");
    setOriginal("");
  };

  return (
    <form className="url-form" onSubmit={handleAdd}>
      <input
        type="text"
        placeholder="Enter Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Enter Original URL"
        value={original}
        onChange={(e) => setOriginal(e.target.value)}
      />
      <button type="submit">Add URL</button>
    </form>
  );
}

export default URLForm;
