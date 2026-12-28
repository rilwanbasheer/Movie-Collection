
import { useState } from "react";
import { Link } from "react-router-dom";
import type { Movie } from "../types/movie";
import { useMovieStore } from "../store/movieStore";
import ConfirmDialog from "./ConfirmDialog";

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const deleteMovie = useMovieStore((state) => state.deleteMovie);

  const [showDialog, setShowDialog] = useState(false);
  const [imageError, setImageError] = useState(false);

  function handleDelete() {
    deleteMovie(movie.id);
    setShowDialog(false);
  }

  return (
    <>
      <article className="movie-card">
        <div className="movie-poster">
          {movie.posterUrl && !imageError ? (
            <img
              src={movie.posterUrl}
              alt={`${movie.title} poster`}
              className="movie-poster-image"
              onError={() => setImageError(true)}
            />
          ) : (
            <span>{movie.title.charAt(0)}</span>
          )}
        </div>

        <div className="movie-info">
          <h2>{movie.title}</h2>

          <p>
            {movie.releaseYear} · {movie.genre}
          </p>

          <p>Director: {movie.director}</p>

          <span className={`movie-status ${movie.status}`}>
            {movie.status}
          </span>

          <div className="movie-actions">
            <Link to={`/movies/${movie.id}/edit`} className="edit-button">
              Edit Movie
            </Link>

            <button
              className="delete-button"
              onClick={() => setShowDialog(true)}
            >
              Delete
            </button>
          </div>
        </div>
      </article>

      {showDialog && (
        <ConfirmDialog
          title="Delete Movie"
          message={`Are you sure you want to delete "${movie.title}"?`}
          onConfirm={handleDelete}
          onCancel={() => setShowDialog(false)}
        />
      )}
    </>
  );
}
