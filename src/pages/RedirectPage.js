import React, { useEffect } from "react";
import { useParams } from "react-router-dom";

export default function RedirectPage() {
  const { shortId } = useParams();

  useEffect(() => {
    try {
      const savedUrls = JSON.parse(localStorage.getItem("urls")) || [];
      const found = savedUrls.find((u) => u.shortId === shortId);
      if (found) {
        window.location.replace(found.original); // instant redirect
      } else {
        alert("Short URL not found!");
        window.location.replace("/dashboard");
      }
    } catch (e) {
      window.location.replace("/dashboard");
    }
  }, [shortId]);

  return <div style={{ textAlign: "center", marginTop: "50px" }}>Redirecting...</div>;
}
