import { useEffect, useState } from "react";
import type { Movie } from "../types/movie";
import { getMovies } from "../services/movieService";
import MovieCard from "../components/MovieCard";

export default function WatchlistPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadMovies() {
      try {
        const data = await getMovies();

        const watchlistMovies = data.filter(
          (movie) => movie.status === "watchlist"
        );

        setMovies(watchlistMovies);
      } catch {
        setError("Unable to load your watchlist.");
      } finally {
        setLoading(false);
      }
    }

    loadMovies();
  }, []);

  if (loading) {
    return <p>Loading watchlist...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <main>
      <h1>My Watchlist</h1>

      <p>{movies.length} movies waiting to be watched</p>

      {movies.length === 0 ? (
        <p>Your watchlist is empty.</p>
      ) : (
        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </main>
  );
}
