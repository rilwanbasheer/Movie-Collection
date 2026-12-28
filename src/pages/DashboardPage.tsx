import { useEffect } from "react";
import { useMovieStore } from "../store/movieStore";
import MovieCard from "../components/MovieCard";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

export default function DashboardPage() {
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
    return <LoadingSpinner message="Loading dashboard..." />;
  }

  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={fetchMovies}
      />
    );
  }

  const watchlistCount = movies.filter(
    (movie) => movie.status === "watchlist"
  ).length;

  const watchingCount = movies.filter(
    (movie) => movie.status === "watching"
  ).length;

  const watchedCount = movies.filter(
    (movie) => movie.status === "watched"
  ).length;

  const recentMovies = [...movies]
    .sort((a, b) => b.dateAdded.localeCompare(a.dateAdded))
    .slice(0, 4);

  return (
    <main>
      <h1>Welcome to Movie Collection</h1>
      <p>Keep track of the movies you love.</p>

      <section className="dashboard-stats">
        <div className="stat-card">
          <h3>Total Movies</h3>
          <p>{movies.length}</p>
        </div>

        <div className="stat-card">
          <h3>Watchlist</h3>
          <p>{watchlistCount}</p>
        </div>

        <div className="stat-card">
          <h3>Currently Watching</h3>
          <p>{watchingCount}</p>
        </div>

        <div className="stat-card">
          <h3>Watched</h3>
          <p>{watchedCount}</p>
        </div>
      </section>

      <section className="recent-section">
        <h2>Recently Added</h2>

        {recentMovies.length === 0 ? (
          <p>No movies have been added yet.</p>
        ) : (
          <div className="movie-grid">
            {recentMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
