import React from "react";
import axios from "axios";

function MovieCard({ movie }) {

  // =========================
  // FAVORITES
  // =========================
  const addToFavorites = async () => {
    try {

      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first ❌");
        return;
      }

      const favoriteData = {
        movie_id:
          movie.imdbID ||
          movie.movie_id ||
          movie.title,

        movie_title: movie.title,

        genre: movie.genre,

        poster: movie.poster
      };

      const response = await axios.post(
        "http://127.0.0.1:8000/favorites/",
        favoriteData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert(
        response.data.message ||
        "Added to Favorites ❤️"
      );

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.detail ||
        "Favorite failed ❌"
      );
    }
  };

  // =========================
  // WATCHLIST
  // =========================
  const addToWatchlist = async () => {
    try {

      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first ❌");
        return;
      }

      const watchlistData = {
        movie_id:
          movie.imdbID ||
          movie.movie_id ||
          movie.title,

        movie_title: movie.title,

        genre: movie.genre,

        poster: movie.poster
      };

      const response = await axios.post(
        "http://127.0.0.1:8000/watchlist/",
        watchlistData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert(
        response.data.message ||
        "Added to Watchlist 📺"
      );

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.detail ||
        "Watchlist failed ❌"
      );
    }
  };

  return (
    <div className="movie-card">

      <img
        src={
          movie.poster &&
          movie.poster !== "N/A"
            ? movie.poster
            : "https://via.placeholder.com/300x450?text=No+Image"
        }
        alt={movie.title}
      />

      <div className="movie-info">

        <h3>{movie.title}</h3>

        <p>{movie.genre}</p>

        <p>{movie.reason}</p>

        <button
          className="fav-btn"
          onClick={addToFavorites}
        >
          ❤️ Favorite
        </button>

        <button
          className="watch-btn"
          onClick={addToWatchlist}
        >
          📺 Watchlist
        </button>

      </div>

    </div>
  );
}

export default MovieCard;