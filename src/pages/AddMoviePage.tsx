import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Movie, MovieStatus } from "../types/movie";
import { useMovieStore } from "../store/movieStore";

interface FormErrors {
  title?: string;
  genre?: string;
  releaseYear?: string;
  director?: string;
  overview?: string;
}

type FormField = keyof FormErrors;

export default function AddMoviePage() {
  const navigate = useNavigate();
  const addMovie = useMovieStore((state) => state.addMovie);

  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [releaseYear, setReleaseYear] = useState("");
  const [director, setDirector] = useState("");
  const [overview, setOverview] = useState("");
  const [status, setStatus] = useState<MovieStatus>("watchlist");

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

    const newMovie: Movie = {
      id: crypto.randomUUID(),
      title: title.trim(),
      genre: genre.trim(),
      releaseYear: Number(releaseYear),
      director: director.trim(),
      posterUrl: "",
      overview: overview.trim(),
      status,
      dateAdded: new Date().toISOString().split("T")[0],
    };

    addMovie(newMovie);
    navigate("/movies");
  }

  return (
    <main>
      <h1>Add a Movie</h1>
      <p>Add a new movie to your collection.</p>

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
          placeholder="Enter movie title"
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
          placeholder="Enter genre"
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
          placeholder="e.g. 2024"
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
          placeholder="Enter director's name"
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
          onBlur={() =>
            setTouched((previous) => ({ ...previous, overview: true }))
          }
          placeholder="Write a short movie description"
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
          Add Movie
        </button>
      </form>
    </main>
  );
}
