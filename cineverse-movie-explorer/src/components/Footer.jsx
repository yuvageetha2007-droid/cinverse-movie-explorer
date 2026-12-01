import { USING_TMDB } from "../services/api.js";

export default function Footer() {
  return (
    <footer className="footer">
      <p>CineVerse – Movie Explorer</p>
      <p className="muted">
        {USING_TMDB ? "Movie data provided by TMDB." : "Showing built-in sample movies."}
      </p>
    </footer>
  );
}
