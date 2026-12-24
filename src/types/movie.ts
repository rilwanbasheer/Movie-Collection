export type MovieStatus = "watchlist" | "watching" | "watched";

export interface Movie {
  id: string;
  title: string;
  genre: string;
  releaseYear: number;
  director: string;
  posterUrl: string;
  overview: string;
  status: MovieStatus;
  rating?: number;
  dateAdded: string;
}
