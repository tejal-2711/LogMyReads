import React from "react";
import { Link } from "react-router-dom";
import { PiBookOpenTextLight } from "react-icons/pi";
import { BiUserCircle } from "react-icons/bi";
import { AiOutlineEdit } from "react-icons/ai";
import { BsInfoCircle } from "react-icons/bs";
import { MdOutlineDelete } from "react-icons/md";
import "./BooksCard.css";
import bookicon from "../../images/book-icon-removebg-preview.png";

const BooksCard = ({ books }) => {
  return (
    <div className="books-container">
      {books.map((item) => (
        <div className="book-card" key={item._id}>
          <div className="book-data">
            <h2>{item.publishYear}</h2>

            <img src={bookicon} alt="Rotating" className="rotating-image" />

            <h2>{item.title}</h2>
          </div>
          <div className="book-actions">
            <Link to={`/books/details/${item._id}`}>
              <BsInfoCircle />
            </Link>
            <Link to={`/books/edit/${item._id}`}>
              <AiOutlineEdit />
            </Link>
            <Link to={`/books/delete/${item._id}`}>
              <MdOutlineDelete />
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BooksCard;
