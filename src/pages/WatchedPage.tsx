
import { useEffect, useState } from "react";
import type { Movie } from "../types/movie";
import { getMovies } from "../services/movieService";
import MovieCard from "../components/MovieCard";

export default function WatchedPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadMovies() {
      try {
        const data = await getMovies();

        const watchedMovies = data.filter(
          (movie) => movie.status === "watched"
        );

        setMovies(watchedMovies);
      } catch {
        setError("Unable to load watched movies.");
      } finally {
        setLoading(false);
      }
    }

    loadMovies();
  }, []);

  if (loading) {
    return <p>Loading watched movies...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <main>
      <h1>Watched Movies</h1>

      <p>{movies.length} movies watched</p>

      {movies.length === 0 ? (
        <p>You haven't watched any movies yet.</p>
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
