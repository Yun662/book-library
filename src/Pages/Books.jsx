
import React from "react";
import { Link, Outlet, useSearchParams } from "react-router-dom";
import BookCard from "../components/BookCard";

function Books() {
  const [searchParams] = useSearchParams();

  const genre = searchParams.get("genre");

  const books = [
    {
      id: "BK01",
      title: "The Secret Garden",
      author: "Frances Hodgson Burnett",
      genre: "Fiction",
      availability: "Available",
      url: "/books/BK01"
    },
    {
      id: "BK02",
      title: "A Brief History of Time",
      author: "Stephen Hawking",
      genre: "Science",
      availability: "On loan",
      url: "/books/BK02"
    },
    {
      id: "BK03",
      title: "The Time Machine",
      author: "H. G. Wells",
      genre: "Fiction",
      availability: "Available",
      url: "/books/BK03"
    },
    {
      id: "BK04",
      title: "Cosmos",
      author: "Carl Sagan",
      genre: "Science",
      availability: "Available",
      url: "/books/BK04"
    }
  ];

  return (
    <div className="catalog">
      <h1>Book Library</h1>

      <div className="genre-links">
        <Link to="/books?genre=fiction">Fiction</Link>
        <Link to="/books?genre=science">Science</Link>
      </div>

      {genre && (
        <h3>Selected genre: {genre}</h3>
      )}

      <div className="book-container">
        {books.map((book) => (
          <BookCard
            key={book.id}
            id={book.id}
            title={book.title}
            author={book.author}
            genre={book.genre}
            availability={book.availability}
            url={book.url}
          />
        ))}
      </div>

      <Outlet />
    </div>
  );
}

export default Books;
