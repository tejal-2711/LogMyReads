// src/components/BookSummary.jsx
import React, { useState } from "react";
import axios from "axios";

function BookSummary() {
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Please enter a book title.");
      return;
    }
    setLoading(true);
    setError("");
    setSummary("");

    try {
      const response = await axios.post("/api/summary", { title });
      setSummary(response.data.summary);
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="book-summary-container">
      <h2>Discover a Book</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter book title…"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Fetching…" : "Get Summary"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}
      {summary && (
        <div className="result">
          <h3>Summary</h3>
          <p>{summary}</p>
        </div>
      )}
    </div>
  );
}

export default BookSummary;
