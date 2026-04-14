import MovieCard from "../components/MovieCard";
import { movies } from "../data/movies";
import { useMovies } from "../context/MovieContext";

const Catalogue = () => {
  const { addToFavorites, addToWatchLater } = useMovies();

  return (
    <div className="page">
      <h2>Movie Catalogue</h2>
      <div className="grid">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onFavorite={() => addToFavorites(movie)}
            onWatchLater={() => addToWatchLater(movie)}
          />
        ))}
      </div>
    </div>
  );
};

export default Catalogue;