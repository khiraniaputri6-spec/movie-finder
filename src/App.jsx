
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import MovieCard from "./components/MovieCard";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

  const fetchMovies = async (title) => {
    setLoading(true);
    setError("");

    try {
      if (!API_KEY) {
        throw new Error("API Key belum ditemukan!");
      }

      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(title)}&type=movie`
      );

      const data = await response.json();

      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setMovies([]);
        setError(data.Error || "Film tidak ditemukan!");
      }
    } catch (err) {
      setMovies([]);
      setError(err.message || "Terjadi kesalahan. Periksa internet.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies("Avengers");
  }, []);

  const handleSearch = () => {
    if (searchQuery.trim() === "") {
      setError("Masukkan judul film terlebih dahulu!");
      setMovies([]);
      return;
    }

    fetchMovies(searchQuery.trim());
  };

  return (
    <div className="app">
      <Navbar />

      <main className="container">
        <h1>Temukan Film Favoritmu</h1>

        <p className="subtitle">
          Cari berbagai film favorit dari seluruh dunia.
        </p>

        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          handleSearch={handleSearch}
        />

        {loading && (
          <p className="message">Loading...</p>
        )}

        {error && (
          <p className="error">{error}</p>
        )}

        {!loading && !error && (
          <div className="movie-list">
            {movies.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
