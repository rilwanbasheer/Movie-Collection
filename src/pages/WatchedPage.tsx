import { useEffect } from "react";
import { useMovieStore } from "../store/movieStore";
import MovieCard from "../components/MovieCard";
import LoadingSpinner from "../components/LoadingSpinner";

export default function WatchedPage() {
  const movies = useMovieStore((state) => state.movies);
  const loading = useMovieStore((state) => state.loading);
  const error = useMovieStore((state) => state.error);
  const fetchMovies = useMovieStore((state) => state.fetchMovies);
  const initialized = useMovieStore((state) => state.initialized);

  useEffect(() => {
    if (!initialized) {
        fetchMovies();
    }
  }, [initialized, fetchMovies]);

  useEffect(() => {
    if (movies.length === 0) {
      fetchMovies();
    }
  }, [movies.length, fetchMovies]);

  if (loading) {
    return <LoadingSpinner message="watched movies..." />;
  }

  if (error) {
    return <p>{error}</p>;
  }

  const watchedMovies = movies.filter(
    (movie) => movie.status === "watched"
  );

  return (
    <main>
      <h1>Watched Movies</h1>

      <p>{watchedMovies.length} movies watched</p>

      {watchedMovies.length === 0 ? (
        <p>You haven't watched any movies yet.</p>
      ) : (
        <div className="movie-grid">
          {watchedMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </main>
  );
}
