import React from "react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import BackButton from "../components/backbutton";
import Spinner from "../components/Spinner";
import axios from "axios";
import "./ShowBook.css";
const ShowBook = () => {
  const [book, setBook] = useState({});
  const [loading, setLoading] = useState(false);
  const { id } = useParams();

  useEffect(() => {
    setLoading(true);
    axios
      .get(`http://localhost:5555/books/${id}`)
      .then((response) => {
        setBook(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <BackButton />
      <h1>Show Book</h1>
      {loading ? (
        <Spinner />
      ) : (
        <div>
          <div className="book-detail-row">
            <span>Id: </span>
            <span>{book._id}</span>
          </div>
          <div className="book-detail-row">
            <span>Title: </span>
            <span>{book.title}</span>
          </div>
          <div className="book-detail-row">
            <span>Author: </span>
            <span>{book.author}</span>
          </div>
          <div className="book-detail-row">
            <span>Publish Year: </span>
            <span>{book.publishYear}</span>
          </div>
          <div className="book-detail-row">
            <span>Create Time: </span>
            <span>{new Date(book.createdAt).toString()}</span>
          </div>
          <div className="book-detail-row">
            <span>Last Update Time: </span>
            <span>{new Date(book.updatedAt).toString()}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShowBook;
