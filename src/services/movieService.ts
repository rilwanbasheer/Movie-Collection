import type { Movie } from "../types/movie";

const MOVIES_URL = `${import.meta.env.BASE_URL}movies.json`;

export async function getMovies(): Promise<Movie[]> {
  const response = await fetch(MOVIES_URL);

  if (!response.ok) {
    throw new Error("Failed to load movies");
  }

  const movies: unknown = await response.json();

  if (!Array.isArray(movies)) {
    throw new Error("Invalid movie data");
  }

  return movies as Movie[];
}
