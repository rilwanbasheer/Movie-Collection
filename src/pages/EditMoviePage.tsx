import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Movie, MovieStatus } from "../types/movie";
import { useMovieStore } from "../store/movieStore";

export default function EditMoviePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const movies = useMovieStore((state) => state.movies);
  const updateMovie = useMovieStore((state) => state.updateMovie);
  const fetchMovies = useMovieStore((state) => state.fetchMovies);
  const loading = useMovieStore((state) => state.loading);
  const initialized = useMovieStore((state) => state.initialized);

  const movie = movies.find((item) => item.id === id);

  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [releaseYear, setReleaseYear] = useState("");
  const [director, setDirector] = useState("");
  const [overview, setOverview] = useState("");
  const [status, setStatus] = useState<MovieStatus>("watchlist");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!initialized) {
      fetchMovies();
    }
  }, [initialized, fetchMovies]);

  useEffect(() => {
    if (movie) {
      setTitle(movie.title);
      setGenre(movie.genre);
      setReleaseYear(String(movie.releaseYear));
      setDirector(movie.director);
      setOverview(movie.overview);
      setStatus(movie.status);
    }
  }, [movie]);

  if (loading) {
    return <p>Loading movie...</p>;
  }

  if (initialized && !movie) {
    return <p>Movie not found.</p>;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!movie) {
      return;
    }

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
      <p>Update the details of {movie?.title}.</p>

      <form onSubmit={handleSubmit} className="movie-form">
        <label htmlFor="title">Movie Title *</label>
        <input
          id="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />

        <label htmlFor="genre">Genre *</label>
        <input
          id="genre"
          value={genre}
          onChange={(event) => setGenre(event.target.value)}
        />

        <label htmlFor="releaseYear">Release Year *</label>
        <input
          id="releaseYear"
          type="number"
          value={releaseYear}
          onChange={(event) => setReleaseYear(event.target.value)}
        />

        <label htmlFor="director">Director *</label>
        <input
          id="director"
          value={director}
          onChange={(event) => setDirector(event.target.value)}
        />

        <label htmlFor="overview">Overview</label>
        <textarea
          id="overview"
          value={overview}
          onChange={(event) => setOverview(event.target.value)}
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
