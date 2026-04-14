import { createContext, useContext, useState, type ReactNode } from "react";
import type { Movie } from "../types/movie";

interface MovieContextType {
  favorites: Movie[];
  watchLater: Movie[];
  addToFavorites: (movie: Movie) => void;
  addToWatchLater: (movie: Movie) => void;
  removeFromFavorites: (id: number) => void;
  removeFromWatchLater: (id: number) => void;
}

const MovieContext = createContext<MovieContextType | undefined>(undefined);

export const MovieProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useState<Movie[]>([]);
  const [watchLater, setWatchLater] = useState<Movie[]>([]);

  const addToFavorites = (movie: Movie) => {
    setFavorites((prev) =>
      prev.some((item) => item.id === movie.id) ? prev : [...prev, movie]
    );
  };

  const addToWatchLater = (movie: Movie) => {
    setWatchLater((prev) =>
      prev.some((item) => item.id === movie.id) ? prev : [...prev, movie]
    );
  };

  const removeFromFavorites = (id: number) => {
    setFavorites((prev) => prev.filter((movie) => movie.id !== id));
  };

  const removeFromWatchLater = (id: number) => {
    setWatchLater((prev) => prev.filter((movie) => movie.id !== id));
  };

  return (
    <MovieContext.Provider
      value={{
        favorites,
        watchLater,
        addToFavorites,
        addToWatchLater,
        removeFromFavorites,
        removeFromWatchLater,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};

export const useMovies = () => {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error("useMovies must be used within a MovieProvider");
  }
  return context;
};