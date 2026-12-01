import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import { getMovieById } from "../services/api.js";
import { useFavorites } from "../context/FavoritesContext.jsx";

function formatRuntime(minutes) {
  if (!minutes) return "N/A";
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}

function formatDate(dateString) {
  if (!dateString) return "N/A";
  return new Date(dateString).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

export default function MovieDetails() {
  const { id } = useParams();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    getMovieById(id)
      .then((data) => !cancelled && setMovie(data))
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [id, attempt]);

  if (loading) return <Loader text="Loading movie details..." />;
  if (error || !movie) {
    return (
      <div className="container">
        <ErrorMessage message={error || "Movie not found."} onRetry={() => setAttempt(attempt + 1)} />
        <p className="center"><Link to="/movies" className="text-link">Back to all movies</Link></p>
      </div>
    );
  }

  const saved = isFavorite(movie.id);

  return (
    <>
      <section className="details-hero" style={{ backgroundImage: `url("${movie.backdrop}")` }}>
        <div className="details-shade" />
        <div className="container details-body">
          <img className="details-poster" src={movie.poster} alt={`${movie.title} poster`} />
          <div className="details-info">
            <Link to="/movies" className="text-link">‹ Back to movies</Link>
            <h1>{movie.title}</h1>
            <div className="meta">
              <span className="rating">★ {Number(movie.rating).toFixed(1)}</span>
              <span>{formatDate(movie.release_date)}</span>
              <span>{formatRuntime(movie.runtime)}</span>
              <span>{movie.language}</span>
            </div>
            <div className="tags">
              {movie.genres.map((g) => (
                <Link key={g} to={`/movies?genre=${encodeURIComponent(g)}`} className="tag">{g}</Link>
              ))}
            </div>
            <p className="overview">{movie.overview}</p>
            <button className={`btn ${saved ? "btn-outline" : ""}`} onClick={() => toggleFavorite(movie)}>
              {saved ? "♥ Remove from favorites" : "♡ Add to favorites"}
            </button>
          </div>
        </div>
      </section>

      <div className="container section">
        <h2>Cast</h2>
        {movie.cast && movie.cast.length > 0 ? (
          <div className="cast-grid">
            {movie.cast.map((person) => (
              <div className="cast-card" key={person.name}>
                {person.photo ? (
                  <img src={person.photo} alt={person.name} loading="lazy" />
                ) : (
                  <div className="avatar">{person.name.charAt(0)}</div>
                )}
                <strong>{person.name}</strong>
                <span className="muted">{person.character}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="muted">Cast information is not available.</p>
        )}
      </div>
    </>
  );
}
