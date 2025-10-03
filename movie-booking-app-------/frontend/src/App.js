import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import MoviesList from "./components/MoviesList";
import BookSeat from "./components/BookSeat";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MoviesList />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/book/:id" element={<BookSeat />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;