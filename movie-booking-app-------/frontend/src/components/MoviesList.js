import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";

function MoviesList() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function fetchMovies() {
      const { data } = await API.get("/movies");
      setMovies(data);
    }
    fetchMovies();
  }, []);

  return (
    <div>
      <h2>Movies</h2>
      {movies.map((m) => (
        <div key={m._id}>
          <h3>{m.title}</h3>
          <p>{m.description}</p>
          <p>Seats Available: {m.seatsAvailable}</p>
          <Link to={`/book/${m._id}`}>Book</Link>
        </div>
      ))}
    </div>
  );
}

export default MoviesList;