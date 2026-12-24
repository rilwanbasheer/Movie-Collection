import { useEffect } from "react";
import { useMovieStore } from "../store/movieStore";
import MovieCard from "../components/MovieCard";

export default function WatchlistPage() {
  const movies = useMovieStore((state) => state.movies);
  const loading = useMovieStore((state) => state.loading);
  const error = useMovieStore((state) => state.error);
  const fetchMovies = useMovieStore((state) => state.fetchMovies);

  useEffect(() => {
    if (movies.length === 0) {
      fetchMovies();
    }
  }, [movies.length, fetchMovies]);

  if (loading) {
    return <p>Loading watchlist...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  const watchlistMovies = movies.filter(
    (movie) => movie.status === "watchlist"
  );

  return (
    <main>
      <h1>My Watchlist</h1>

      <p>{watchlistMovies.length} movies waiting to be watched</p>

      {watchlistMovies.length === 0 ? (
        <p>Your watchlist is empty.</p>
      ) : (
        <div className="movie-grid">
          {watchlistMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </main>
  );
}
