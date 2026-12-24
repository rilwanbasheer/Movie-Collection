
import { useEffect, useState } from "react";
import type { Movie } from "../types/movie";
import { getMovies } from "../services/movieService";

export default function MoviesPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadMovies() {
      try {
        const data = await getMovies();
        setMovies(data);
      } catch {
        setError("Unable to load movies. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadMovies();
  }, []);

  if (loading) {
    return <p>Loading movies...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (movies.length === 0) {
    return <p>No movies found.</p>;
  }

  return (
    <main>
      <h1>My Movie Collection</h1>

      <p>{movies.length} movies in your collection</p>

      <div>
        {movies.map((movie) => (
          <article key={movie.id}>
            <h2>{movie.title}</h2>
            <p>{movie.releaseYear} · {movie.genre}</p>
            <p>Director: {movie.director}</p>
            <p>Status: {movie.status}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
