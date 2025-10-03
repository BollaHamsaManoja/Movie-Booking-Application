import mongoose from "mongoose";
import Movie from "./models/Movie.js";
import dotenv from "dotenv";

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log(err));

const sampleMovies = [
  { title: "Inception", description: "A thief who enters dreams.", seatsAvailable: 50 },
  { title: "Avengers: Endgame", description: "The Avengers fight Thanos.", seatsAvailable: 100 },
  { title: "Interstellar", description: "Explorers travel through a wormhole.", seatsAvailable: 75 },
  { title: "The Dark Knight", description: "Batman faces the Joker.", seatsAvailable: 60 }
];

async function seedDB() {
  try {
    await Movie.deleteMany({});
    await Movie.insertMany(sampleMovies);
    console.log("✅ Sample movies inserted!");
    mongoose.connection.close();
  } catch (err) {
    console.log("❌ Error inserting movies:", err);
  }
}

seedDB();