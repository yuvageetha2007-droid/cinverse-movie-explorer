import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext.jsx";

export default function MovieCard({ movie }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(movie.id);

  return (
    <article className="card">
      <Link to={`/movie/${movie.id}`} className="card-link">
        <div className="card-poster">
          <img src={movie.poster} alt={`${movie.title} poster`} loading="lazy" />
          <span className="rating">★ {Number(movie.rating).toFixed(1)}</span>
        </div>
        <div className="card-info">
          <h3>{movie.title}</h3>
          <p className="muted">
            {movie.year}
            {movie.genres && movie.genres[0] ? `, ${movie.genres[0]}` : ""}
          </p>
        </div>
      </Link>
      <button
        className={`heart ${saved ? "active" : ""}`}
        onClick={() => toggleFavorite(movie)}
        aria-label={saved ? `Remove ${movie.title} from favorites` : `Add ${movie.title} to favorites`}
        aria-pressed={saved}
      >
        {saved ? "♥" : "♡"}
      </button>
    </article>
  );
}
