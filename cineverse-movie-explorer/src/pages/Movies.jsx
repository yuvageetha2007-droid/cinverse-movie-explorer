import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import SearchBar from "../components/SearchBar.jsx";
import CategoryFilter from "../components/CategoryFilter.jsx";
import MovieGrid from "../components/MovieGrid.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import useDebounce from "../hooks/useDebounce.js";
import { getMovies } from "../services/api.js";

export default function Movies() {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") || "";
  const genre = params.get("genre") || "All";

  const [text, setText] = useState(query);
  const debouncedText = useDebounce(text, 300);

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  // Keep the URL (?q=...&genre=...) in sync with the filters
  const updateParams = (changes) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([key, value]) => {
      if (value && value !== "All") next.set(key, value);
      else next.delete(key);
    });
    setParams(next, { replace: true });
  };

  // When the user stops typing, put the text in the URL
  useEffect(() => {
    if (debouncedText !== query) updateParams({ q: debouncedText });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedText]);

  // Load movies whenever the search text or category changes
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    getMovies({ query, genre })
      .then((data) => !cancelled && setMovies(data))
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [query, genre, attempt]);

  return (
    <div className="container">
      <h1 className="page-title">Movies</h1>
      <SearchBar value={text} onChange={setText} />
      <CategoryFilter active={genre} onChange={(g) => updateParams({ genre: g })} />

      {loading && <Loader />}
      {error && <ErrorMessage message={error} onRetry={() => setAttempt(attempt + 1)} />}

      {!loading && !error && movies.length === 0 && (
        <div className="state-box">
          <h3>No movies found</h3>
          <p>
            Nothing matches {query ? `"${query}"` : "these filters"}
            {genre !== "All" ? ` in ${genre}` : ""}. Check the spelling or try another title or category.
          </p>
          <button
            className="btn"
            onClick={() => {
              setText("");
              setParams({}, { replace: true });
            }}
          >
            Reset filters
          </button>
        </div>
      )}

      {!loading && !error && movies.length > 0 && (
        <>
          <p className="muted result-count">{movies.length} movie{movies.length > 1 ? "s" : ""} found</p>
          <MovieGrid movies={movies} />
        </>
      )}
    </div>
  );
}
