
import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <h1>Welcome to My Book Library</h1>

      <p>Discover interesting books and explore our collection.</p>

      <Link to="/books">
        Explore Book Catalog
      </Link>
    </div>
  );
}

export default Home;
