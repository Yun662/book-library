
import React from "react";
import {
  HashRouter,
  Routes,
  Route
} from "react-router-dom";

import Home from "./Pages/Home.jsx";
import Books from "./Pages/Books.jsx";
import BookDetails from "./Pages/BookDetail.jsx";
function App() {
  return (
    <HashRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/books" element={<Books />}>
          <Route path=":id" element={<BookDetails />} />
        </Route>

      </Routes>
    </HashRouter>
  );
}

export default App;
