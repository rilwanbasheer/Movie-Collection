import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Movie, MovieStatus } from "../types/movie";
import { useMovieStore } from "../store/movieStore";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

interface EditMovieFormProps {
  movie: Movie;
}

function EditMovieForm({ movie }: EditMovieFormProps) {
  const navigate = useNavigate();
  const updateMovie = useMovieStore((state) => state.updateMovie);

  const [title, setTitle] = useState(movie.title);
  const [genre, setGenre] = useState(movie.genre);
  const [releaseYear, setReleaseYear] = useState(String(movie.releaseYear));
  const [director, setDirector] = useState(movie.director);
  const [overview, setOverview] = useState(movie.overview);
  const [status, setStatus] = useState<MovieStatus>(movie.status);
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const year = Number(releaseYear);
    const currentYear = new Date().getFullYear();

    if (!title.trim() || !genre.trim() || !director.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    if (title.trim().length < 2) {
      setError("Movie title must contain at least 2 characters.");
      return;
    }

    if (!Number.isInteger(year) || year < 1888 || year > currentYear) {
      setError("Please enter a valid release year.");
      return;
    }

    const updatedMovie: Movie = {
      ...movie,
      title: title.trim(),
      genre: genre.trim(),
      releaseYear: year,
      director: director.trim(),
      overview: overview.trim(),
      status,
    };

    updateMovie(updatedMovie);
    navigate("/movies");
  }

  return (
    <main>
      <h1>Edit Movie</h1>
      <p>Update the details of {movie.title}.</p>

      <form onSubmit={handleSubmit} className="movie-form">
        <label htmlFor="title">Movie Title *</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          maxLength={100}
          required
        />

        <label htmlFor="genre">Genre *</label>
        <input
          id="genre"
          type="text"
          value={genre}
          onChange={(event) => setGenre(event.target.value)}
          maxLength={50}
          required
        />

        <label htmlFor="releaseYear">Release Year *</label>
        <input
          id="releaseYear"
          type="number"
          value={releaseYear}
          onChange={(event) => setReleaseYear(event.target.value)}
          min="1888"
          max={new Date().getFullYear()}
          step="1"
          required
        />

        <label htmlFor="director">Director *</label>
        <input
          id="director"
          type="text"
          value={director}
          onChange={(event) => setDirector(event.target.value)}
          maxLength={100}
          required
        />

        <label htmlFor="overview">Overview</label>
        <textarea
          id="overview"
          value={overview}
          onChange={(event) => setOverview(event.target.value)}
          maxLength={500}
        />

        <label htmlFor="status">Watch Status</label>
        <select
          id="status"
          value={status}
          onChange={(event) =>
            setStatus(event.target.value as MovieStatus)
          }
        >
          <option value="watchlist">Watchlist</option>
          <option value="watching">Currently Watching</option>
          <option value="watched">Watched</option>
        </select>

        {error && <p role="alert">{error}</p>}

        <button type="submit">Save Changes</button>
      </form>
    </main>
  );
}

export default function EditMoviePage() {
  const { id } = useParams();

  const movies = useMovieStore((state) => state.movies);
  const fetchMovies = useMovieStore((state) => state.fetchMovies);
  const loading = useMovieStore((state) => state.loading);
  const error = useMovieStore((state) => state.error);
  const initialized = useMovieStore((state) => state.initialized);

  const movie = movies.find((item) => item.id === id);

  useEffect(() => {
    if (!initialized) {
      fetchMovies();
    }
  }, [initialized, fetchMovies]);

  if (loading) {
    return <LoadingSpinner message="Loading movie..." />;
  }

  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={fetchMovies}
      />
    );
  }

  if (!movie) {
    return <p>Movie not found.</p>;
  }

  return <EditMovieForm key={movie.id} movie={movie} />;
}
