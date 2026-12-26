import { create } from "zustand";
import type { Movie } from "../types/movie";
import { getMovies } from "../services/movieService";

interface MovieState {
  movies: Movie[];
  loading: boolean;
  error: string;
  initialized: boolean;
  fetchMovies: () => Promise<void>;
  addMovie: (movie: Movie) => void;
  updateMovie: (updatedMovie: Movie) => void;
  deleteMovie: (id: string) => void;
}

const STORAGE_KEY = "movie-collection";

export const useMovieStore = create<MovieState>((set, get) => ({
  movies: [],
  loading: false,
  error: "",
  initialized: false,

  fetchMovies: async () => {
    set({ loading: true, error: "" });

    try {
      const savedMovies = localStorage.getItem(STORAGE_KEY);

      if (savedMovies) {
        const movies: Movie[] = JSON.parse(savedMovies);

        if (Array.isArray(movies)) {
          set({ movies, initialized: true });
          return;
        }
      }

      const movies = await getMovies();

      localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));

      set({ movies, initialized: true });
    } catch {
      set({ error: "Unable to load movies." });
    } finally {
      set({ loading: false });
    }
  },

  addMovie: (movie) => {
    const movies = [...get().movies, movie];

    localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
    set({ movies });
  },

  updateMovie: (updatedMovie) => {
    const movies = get().movies.map((movie) =>
      movie.id === updatedMovie.id ? updatedMovie : movie
    );

    localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
    set({ movies });
  },

  deleteMovie: (id) => {
    const movies = get().movies.filter((movie) => movie.id !== id);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
    set({ movies });
  },
}));
