import { GENRES } from "../data/movies.js";

export default function CategoryFilter({ active, onChange }) {
  return (
    <div className="chips" role="group" aria-label="Filter by category">
      {["All", ...GENRES].map((genre) => (
        <button
          key={genre}
          className={`chip ${active === genre ? "active" : ""}`}
          onClick={() => onChange(genre)}
        >
          {genre}
        </button>
      ))}
    </div>
  );
}
