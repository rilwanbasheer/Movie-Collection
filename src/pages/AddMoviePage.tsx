import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Movie, MovieStatus } from "../types/movie";
import { useMovieStore } from "../store/movieStore";

export default function AddMoviePage() {
  const navigate = useNavigate();
  const addMovie = useMovieStore((state) => state.addMovie);

  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [releaseYear, setReleaseYear] = useState("");
  const [director, setDirector] = useState("");
  const [overview, setOverview] = useState("");
  const [status, setStatus] = useState<MovieStatus>("watchlist");

  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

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

    const newMovie: Movie = {
      id: crypto.randomUUID(),
      title: title.trim(),
      genre: genre.trim(),
      releaseYear: year,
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

      <form onSubmit={handleSubmit} className="movie-form">
        <label htmlFor="title">Movie Title *</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Enter movie title"
        />

        <label htmlFor="genre">Genre *</label>
        <input
          id="genre"
          type="text"
          value={genre}
          onChange={(event) => setGenre(event.target.value)}
          placeholder="Enter genre"
        />

        <label htmlFor="releaseYear">Release Year *</label>
        <input
          id="releaseYear"
          type="number"
          value={releaseYear}
          onChange={(event) => setReleaseYear(event.target.value)}
          placeholder="e.g. 2024"
        />

        <label htmlFor="director">Director *</label>
        <input
          id="director"
          type="text"
          value={director}
          onChange={(event) => setDirector(event.target.value)}
          placeholder="Enter director's name"
        />

        <label htmlFor="overview">Overview</label>
        <textarea
          id="overview"
          value={overview}
          onChange={(event) => setOverview(event.target.value)}
          placeholder="Write a short movie description"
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

        <button type="submit">Add Movie</button>
      </form>
    </main>
  );
}
