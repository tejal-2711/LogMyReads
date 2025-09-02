import React, { useEffect, useState } from "react";
import axios from "axios";
import Spinner from "../components/Spinner";
import { Link } from "react-router-dom";
import { AiOutlineEdit } from "react-icons/ai";
import { BsInfoCircle } from "react-icons/bs";
import { MdOutlineAddBox, MdOutlineDelete } from "react-icons/md";
import BooksCard from "../components/home/BooksCard";
import BooksTable from "../components/home/BooksTable";
import "../index.css";
import homeicon from "../images/mainpageicon-removebg-preview.png";
import RecommendedBooks from "../components/RecommendedBooks";
import BookSummary from "../components/BookSummary";

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showType, setShowType] = useState("table");
  useEffect(() => {
    setLoading(true);
    axios
      .get("http://localhost:5555/books")
      .then((response) => {
        console.log(response.data);
        setBooks(response.data.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);
  return (
    <div className="p-4">
      <div>
        <button className="topbutton" onClick={() => setShowType("table")}>
          Table
        </button>
        <button className="topbutton" onClick={() => setShowType("card")}>
          Card
        </button>
      </div>
      <h1 className="title">LogMyReads</h1>
      <div className="homeicon">
        <img src={homeicon} alt="Book" />
      </div>

      <h2>A personal catalogue of your reading journey</h2>
      <div style={{ alignItems: "center" }}>
        <Link to={`/books/create`}>
          <button className="addButton">Add your latest read!</button>
        </Link>
      </div>
      {loading ? (
        <Spinner />
      ) : showType === "table" ? (
        <BooksTable books={books} />
      ) : (
        <BooksCard books={books} />
      )}

      <RecommendedBooks searchTerm="fantasy" />
      <BookSummary />
    </div>
  );
};

export default Home;
