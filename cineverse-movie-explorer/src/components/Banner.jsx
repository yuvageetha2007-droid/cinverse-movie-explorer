import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Banner({ movies }) {
  const [index, setIndex] = useState(0);

  // Change the slide every 6 seconds
  useEffect(() => {
    if (movies.length < 2) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % movies.length), 6000);
    return () => clearInterval(timer);
  }, [movies.length]);

  if (movies.length === 0) return null;
  const movie = movies[index];

  return (
    <section className="banner" style={{ backgroundImage: `url("${movie.backdrop}")` }}>
      <div className="banner-shade" />
      <div className="banner-content" key={movie.id}>
        <p className="banner-tag">Now trending</p>
        <h1>{movie.title}</h1>
        <p className="muted">
          {movie.year} &nbsp;★ {Number(movie.rating).toFixed(1)}
          {movie.genres && movie.genres.length > 0 ? `  ${movie.genres.slice(0, 3).join(", ")}` : ""}
        </p>
        <p className="banner-text">{movie.overview}</p>
        <Link to={`/movie/${movie.id}`} className="btn">View details</Link>
      </div>
      <div className="dots">
        {movies.map((m, i) => (
          <button
            key={m.id}
            className={i === index ? "active" : ""}
            onClick={() => setIndex(i)}
            aria-label={`Show ${m.title}`}
          />
        ))}
      </div>
    </section>
  );
}
