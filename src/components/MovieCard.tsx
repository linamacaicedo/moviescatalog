import type { Movie } from "../types/movie";

interface MovieCardProps {
  movie: Movie;
  onFavorite?: () => void;
  onWatchLater?: () => void;
  onRemove?: () => void;
  showActions?: boolean;
}

const MovieCard = ({
  movie,
  onFavorite,
  onWatchLater,
  onRemove,
  showActions = true,
}: MovieCardProps) => {
  return (
    <div className="movie-card">
      <img src={movie.image} alt={movie.title} className="movie-image" />
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.genre}</p>
        <span>{movie.year}</span>
      </div>

      {showActions ? (
        <div className="movie-buttons">
          <button onClick={onFavorite}>Add to Favorites</button>
          <button onClick={onWatchLater}>Watch Later</button>
        </div>
      ) : (
        <button className="remove-btn" onClick={onRemove}>
          Remove
        </button>
      )}
    </div>
  );
};

export default MovieCard;