import type { Movie } from "../types/movie";

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <article className="movie-card">
      <div className="movie-poster">
        <span>{movie.title.charAt(0)}</span>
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
      </div>
    </article>
  );
}
