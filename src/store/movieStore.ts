import { create } from "zustand";
import type { Movie } from "../types/movie";
import { getMovies } from "../services/movieService";

interface MovieState {
  movies: Movie[];
  loading: boolean;
  error: string;
  fetchMovies: () => Promise<void>;
  addMovie: (movie: Movie) => void;
  updateMovie: (updatedMovie: Movie) => void;
  deleteMovie: (id: string) => void;
}

export const useMovieStore = create<MovieState>((set) => ({
  movies: [],
  loading: false,
  error: "",

  fetchMovies: async () => {
    set({ loading: true, error: "" });

    try {
      const movies = await getMovies();
      set({ movies });
    } catch {
      set({ error: "Unable to load movies." });
    } finally {
      set({ loading: false });
    }
  },

  addMovie: (movie) =>
    set((state) => ({
      movies: [...state.movies, movie],
    })),

  updateMovie: (updatedMovie) =>
    set((state) => ({
      movies: state.movies.map((movie) =>
        movie.id === updatedMovie.id ? updatedMovie : movie
      ),
    })),

  deleteMovie: (id) =>
    set((state) => ({
      movies: state.movies.filter((movie) => movie.id !== id),
    })),
}));
