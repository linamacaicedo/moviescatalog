import MovieCard from "../components/MovieCard";
import { useMovies } from "../context/MovieContext";

const Saved = () => {
  const {
    favorites,
    watchLater,
    removeFromFavorites,
    removeFromWatchLater,
  } = useMovies();

  return (
    <div className="page">
      <h2>Saved Movies</h2>

      <section className="saved-section">
        <h3>Favorites</h3>
        {favorites.length === 0 ? (
          <p className="empty-message">No has agregado películas aún.</p>
        ) : (
          <div className="grid">
            {favorites.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                showActions={false}
                onRemove={() => removeFromFavorites(movie.id)}
              />
            ))}
          </div>
        )}
      </section>

      <section className="saved-section">
        <h3>Watch Later</h3>
        {watchLater.length === 0 ? (
          <p className="empty-message">No has agregado películas aún.</p>
        ) : (
          <div className="grid">
            {watchLater.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                showActions={false}
                onRemove={() => removeFromWatchLater(movie.id)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Saved;