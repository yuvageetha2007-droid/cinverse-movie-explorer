import { sampleMovies, makePoster, makeBackdrop } from "../data/movies.js";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/";

// true when a TMDB key exists in the .env file
export const USING_TMDB = Boolean(API_KEY);

const GENRE_IDS = { Action: 28, Comedy: 35, Romance: 10749, Horror: 27, Thriller: 53, "Sci-Fi": 878, Drama: 18, Animation: 16 };
const ID_TO_NAME = Object.fromEntries(Object.entries(GENRE_IDS).map(([name, id]) => [id, name]));

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/* ---------- TMDB helpers ---------- */
async function tmdb(path, params = {}) {
  const query = new URLSearchParams({ api_key: API_KEY, language: "en-US", ...params });
  const res = await fetch(`${BASE_URL}${path}?${query}`);
  if (!res.ok) throw new Error(`TMDB request failed (${res.status}). Please check your API key.`);
  return res.json();
}

function fromTmdbList(m) {
  return {
    id: m.id,
    title: m.title,
    release_date: m.release_date || "",
    year: m.release_date ? m.release_date.slice(0, 4) : "N/A",
    rating: Math.round((m.vote_average || 0) * 10) / 10,
    genres: (m.genre_ids || []).map((id) => ID_TO_NAME[id]).filter(Boolean),
    overview: m.overview || "No description available.",
    poster: m.poster_path ? `${IMG_URL}w500${m.poster_path}` : makePoster(m.title),
    backdrop: m.backdrop_path ? `${IMG_URL}w1280${m.backdrop_path}` : makeBackdrop(m.title),
  };
}

function fromTmdbDetails(m) {
  const base = fromTmdbList(m);
  return {
    ...base,
    genres: (m.genres || []).map((g) => (g.name === "Science Fiction" ? "Sci-Fi" : g.name)),
    runtime: m.runtime || 0,
    language: (m.spoken_languages && m.spoken_languages[0] && m.spoken_languages[0].english_name) || m.original_language,
    cast: ((m.credits && m.credits.cast) || []).slice(0, 8).map((c) => ({
      name: c.name,
      character: c.character,
      photo: c.profile_path ? `${IMG_URL}w185${c.profile_path}` : null,
    })),
  };
}

/* ---------- Public functions used by the pages ---------- */
export async function getTrending() {
  if (USING_TMDB) {
    const data = await tmdb("/trending/movie/week");
    return data.results.map(fromTmdbList);
  }
  await wait(500);
  return [...sampleMovies].sort((a, b) => b.year - a.year).slice(0, 10);
}

export async function getPopular() {
  if (USING_TMDB) {
    const data = await tmdb("/movie/popular");
    return data.results.map(fromTmdbList);
  }
  await wait(500);
  return [...sampleMovies].sort((a, b) => b.rating - a.rating).slice(0, 10);
}

// query = search text, genre = category name (or "All" / empty)
export async function getMovies({ query = "", genre = "" } = {}) {
  const hasGenre = genre && genre !== "All";

  if (USING_TMDB) {
    let results;
    if (query.trim()) {
      const data = await tmdb("/search/movie", { query: query.trim() });
      results = data.results.map(fromTmdbList);
      if (hasGenre) results = results.filter((m) => m.genres.includes(genre));
    } else {
      const params = { sort_by: "popularity.desc" };
      if (hasGenre) params.with_genres = GENRE_IDS[genre];
      const data = await tmdb("/discover/movie", params);
      results = data.results.map(fromTmdbList);
    }
    return results;
  }

  await wait(300);
  const text = query.trim().toLowerCase();
  return sampleMovies.filter(
    (m) => m.title.toLowerCase().includes(text) && (!hasGenre || m.genres.includes(genre))
  );
}

export async function getMovieById(id) {
  if (USING_TMDB) {
    const data = await tmdb(`/movie/${id}`, { append_to_response: "credits" });
    return fromTmdbDetails(data);
  }
  await wait(400);
  const movie = sampleMovies.find((m) => String(m.id) === String(id));
  if (!movie) throw new Error("We couldn't find that movie.");
  return movie;
}
