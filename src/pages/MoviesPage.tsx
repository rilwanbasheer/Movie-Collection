import { useEffect } from "react";
import MovieCard from "../components/MovieCard";
import { useMovieStore } from "../store/movieStore";

export default function MoviesPage() {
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

      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </main>
  );
}
