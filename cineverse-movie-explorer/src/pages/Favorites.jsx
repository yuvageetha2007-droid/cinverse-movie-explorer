import { Link } from "react-router-dom";
import MovieGrid from "../components/MovieGrid.jsx";
import { useFavorites } from "../context/FavoritesContext.jsx";

export default function Favorites() {
  const { favorites, clearFavorites } = useFavorites();

  return (
    <div className="container">
      <div className="section-head">
        <h1 className="page-title">Your favorites</h1>
        {favorites.length > 0 && (
          <button className="btn btn-outline" onClick={clearFavorites}>Remove all</button>
        )}
      </div>

      {favorites.length === 0 ? (
        <div className="state-box">
          <h3>No favorites yet</h3>
          <p>Tap the heart on any movie to save it here. Your list stays after you refresh the page.</p>
          <Link to="/movies" className="btn">Find movies</Link>
        </div>
      ) : (
        <MovieGrid movies={favorites} />
      )}
    </div>
  );
}
