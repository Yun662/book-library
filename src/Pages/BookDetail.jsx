
import React from "react";
import { useParams } from "react-router-dom";

function BookDetail() {
  const { id } = useParams();

  return (
    <div className="book-detail">
      <h2>Book Details</h2>

      <p>Book ID: {id}</p>
    </div>
  );
}

export default BookDetail;
