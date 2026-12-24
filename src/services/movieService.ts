import type { Movie } from "../types/movie";

const MOVIES_URL = "/movies.json";

export async function getMovies(): Promise<Movie[]> {
  const response = await fetch(MOVIES_URL);

  if (!response.ok) {
    throw new Error("Failed to load movies");
  }

  const movies: Movie[] = await response.json();

  return movies;
}
