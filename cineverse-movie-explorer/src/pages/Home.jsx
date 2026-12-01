import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Banner from "../components/Banner.jsx";
import MovieGrid from "../components/MovieGrid.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import { getTrending, getPopular } from "../services/api.js";
import { GENRES } from "../data/movies.js";

export default function Home() {
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    Promise.all([getTrending(), getPopular()])
      .then(([t, p]) => {
        if (cancelled) return;
        setTrending(t);
        setPopular(p);
      })
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} onRetry={() => setAttempt(attempt + 1)} />;

  return (
    <>
      <Banner movies={trending.slice(0, 5)} />

      <div className="container">
        <section className="section">
          <div className="section-head">
            <h2>Trending this week</h2>
            <Link to="/movies" className="text-link">See all movies</Link>
          </div>
          <MovieGrid movies={trending.slice(0, 8)} />
        </section>

        <section className="section">
          <h2>Popular movies</h2>
          <MovieGrid movies={popular.slice(0, 8)} />
        </section>

        <section className="section">
          <h2>Browse by category</h2>
          <div className="chips">
            {GENRES.map((genre) => (
              <Link key={genre} className="chip" to={`/movies?genre=${encodeURIComponent(genre)}`}>
                {genre}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
