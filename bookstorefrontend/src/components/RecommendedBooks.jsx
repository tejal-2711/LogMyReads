import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Recommend.css";
import cuteicon from "../images/read-animal-removebg-preview.png";

const RecommendedBooks = ({ searchTerm = "novel" }) => {
  const [recommended, setRecommended] = useState([]);
  const [query, setQuery] = useState("fiction");
  useEffect(() => {
    axios
      .get("/api/recommend?q=selfhelp") // adjust query if needed
      .then((res) => {
        console.log("API Response:", res.data);
        setRecommended(res.data); // Make sure res.data is an array
      })
      .catch((err) => {
        console.error("Failed to fetch recommendations:", err);
      });
  }, []);
  //   useEffect(() => {
  //     axios
  //       .get(`/api/recommend?q=${searchTerm}`)
  //       .then((res) => setRecommended(res.data))
  //       .catch((err) => console.error("Error fetching recommendations", err));
  //   }, [searchTerm]);
  const fetchRecommendations = () => {
    axios
      .get(`/api/recommend?q=${encodeURIComponent(query)}`)
      .then((res) => {
        console.log("API Response:", res.data);
        setRecommended(res.data); // Make sure the API returns an array
      })
      .catch((err) => {
        console.error("Failed to fetch recommendations:", err);
      });
  };

  return (
    <div className="recommend-section">
      <h2>Find your next read!</h2>

      <input
        type="text"
        placeholder="Enter a topic (e.g. mystery)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: "0.5rem", marginRight: "0.5rem" }}
      />

      <button className="recButton" onClick={fetchRecommendations}>
        Find Recommendations
      </button>

      <br></br>
      <br />
      <div className="recommend-grid">
        {recommended.map((book) => (
          <div key={book.id} className="recommend-card">
            <img src={book.thumbnail} alt={book.title} />
            <h3>{book.title}</h3>
            <p style={{ backgroundColor: "rgb(172, 159, 172)" }}>
              {book.authors?.join(", ")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecommendedBooks;
