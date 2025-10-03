import express from "express";
import Movie from "../models/Movie.js";

const router = express.Router();

// Get all movies
router.get("/", async (req, res) => {
  const movies = await Movie.find();
  res.json(movies);
});

// Book a seat
router.post("/book/:id", async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (movie.seatsAvailable > 0) {
      movie.seatsAvailable -= 1;
      await movie.save();
      res.json({ message: "Seat booked successfully!" });
    } else {
      res.status(400).json({ error: "No seats available" });
    }
  } catch (err) {
    res.status(500).json({ error: "Error booking seat" });
  }
});

export default router;