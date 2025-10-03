import React from "react";
import { useParams } from "react-router-dom";
import API from "../api";

function BookSeat() {
  const { id } = useParams();

  const handleBook = async () => {
    await API.post(`/movies/book/${id}`);
    alert("Seat booked!");
  };

  return (
    <div>
      <h2>Book a Seat</h2>
      <button onClick={handleBook}>Confirm Booking</button>
    </div>
  );
}

export default BookSeat;