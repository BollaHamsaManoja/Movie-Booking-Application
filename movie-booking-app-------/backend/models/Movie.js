import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
  title: String,
  description: String,
  seatsAvailable: Number
});

export default mongoose.model("Movie", movieSchema);