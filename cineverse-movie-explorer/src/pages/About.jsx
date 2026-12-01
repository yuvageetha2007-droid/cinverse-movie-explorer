import { USING_TMDB } from "../services/api.js";

export default function About() {
  return (
    <div className="container narrow">
      <h1 className="page-title">About CineVerse</h1>
      <p>
        CineVerse is a movie explorer built with React and React Router. Browse trending films,
        search by title, filter by category, read details and cast, and keep a list of favorites.
      </p>
      <h2>Data source</h2>
      <p>
        {USING_TMDB
          ? "This app is connected to The Movie Database (TMDB) API and shows live movie data."
          : "No TMDB API key was found, so the app is using built-in sample movies. Add a key in the .env file to load live data from TMDB."}
      </p>
      <h2>Built with</h2>
      <ul>
        <li>React 18 with Hooks (useState, useEffect, useContext)</li>
        <li>React Router DOM for page navigation</li>
        <li>localStorage to keep your favorites</li>
        <li>Plain CSS with a responsive layout</li>
      </ul>
      <p className="muted">This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
    </div>
  );
}
