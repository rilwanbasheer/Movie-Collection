import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Movie, MovieStatus } from "../types/movie";
import { useMovieStore } from "../store/movieStore";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

interface FormErrors {
  title?: string;
  genre?: string;
  releaseYear?: string;
  director?: string;
}

type FormField = keyof FormErrors;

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

  const [touched, setTouched] = useState<Partial<Record<FormField, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);

  const currentYear = new Date().getFullYear();

  function validateForm(): FormErrors {
    const newErrors: FormErrors = {};
    const year = Number(releaseYear);

    if (!title.trim()) {
      newErrors.title = "Movie title is required.";
    } else if (title.trim().length < 2) {
      newErrors.title = "Title must contain at least 2 characters.";
    }

    if (!genre.trim()) {
      newErrors.genre = "Genre is required.";
    }

    if (!releaseYear.trim()) {
      newErrors.releaseYear = "Release year is required.";
    } else if (
      !Number.isInteger(year) ||
      year < 1888 ||
      year > currentYear
    ) {
      newErrors.releaseYear =
        `Enter a year between 1888 and ${currentYear}.`;
    }

    if (!director.trim()) {
      newErrors.director = "Director is required.";
    }

    return newErrors;
  }

  const currentErrors = validateForm();

  function shouldShowError(field: FormField) {
    return Boolean(
      (touched[field] || submitted) && currentErrors[field]
    );
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const updatedMovie: Movie = {
      ...movie,
      title: title.trim(),
      genre: genre.trim(),
      releaseYear: Number(releaseYear),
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

      <form onSubmit={handleSubmit} className="movie-form" noValidate>
        <label htmlFor="title">Movie Title *</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          onBlur={() =>
            setTouched((previous) => ({ ...previous, title: true }))
          }
          maxLength={100}
          required
          aria-invalid={shouldShowError("title")}
          aria-describedby={shouldShowError("title") ? "title-error" : undefined}
        />
        {shouldShowError("title") && (
          <p id="title-error" role="alert">
            {currentErrors.title}
          </p>
        )}

        <label htmlFor="genre">Genre *</label>
        <input
          id="genre"
          type="text"
          value={genre}
          onChange={(event) => setGenre(event.target.value)}
          onBlur={() =>
            setTouched((previous) => ({ ...previous, genre: true }))
          }
          maxLength={50}
          required
          aria-invalid={shouldShowError("genre")}
          aria-describedby={shouldShowError("genre") ? "genre-error" : undefined}
        />
        {shouldShowError("genre") && (
          <p id="genre-error" role="alert">
            {currentErrors.genre}
          </p>
        )}

        <label htmlFor="releaseYear">Release Year *</label>
        <input
          id="releaseYear"
          type="number"
          value={releaseYear}
          onChange={(event) => setReleaseYear(event.target.value)}
          onBlur={() =>
            setTouched((previous) => ({ ...previous, releaseYear: true }))
          }
          min="1888"
          max={currentYear}
          step="1"
          required
          aria-invalid={shouldShowError("releaseYear")}
          aria-describedby={
            shouldShowError("releaseYear") ? "releaseYear-error" : undefined
          }
        />
        {shouldShowError("releaseYear") && (
          <p id="releaseYear-error" role="alert">
            {currentErrors.releaseYear}
          </p>
        )}

        <label htmlFor="director">Director *</label>
        <input
          id="director"
          type="text"
          value={director}
          onChange={(event) => setDirector(event.target.value)}
          onBlur={() =>
            setTouched((previous) => ({ ...previous, director: true }))
          }
          maxLength={100}
          required
          aria-invalid={shouldShowError("director")}
          aria-describedby={
            shouldShowError("director") ? "director-error" : undefined
          }
        />
        {shouldShowError("director") && (
          <p id="director-error" role="alert">
            {currentErrors.director}
          </p>
        )}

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

        <button type="submit">
          Save Changes
        </button>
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
