
import { useEffect, useState } from "react";
import type { Movie } from "../types/movie";
import { getMovies } from "../services/movieService";
import MovieCard from "../components/MovieCard";

export default function DashboardPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadMovies() {
      try {
        const data = await getMovies();
        setMovies(data);
      } catch (error) {
        console.error("Failed to load movies", error);
      } finally {
        setLoading(false);
      }
    }

    loadMovies();
  }, []);

  if (loading) {
    return <p>Loading dashboard...</p>;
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

        <div className="movie-grid">
          {recentMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </main>
  );
}
