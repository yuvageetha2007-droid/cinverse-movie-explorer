export default function SearchBar({ value, onChange }) {
  return (
    <div className="searchbar">
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search movies by title..."
        aria-label="Search movies by title"
      />
      {value && (
        <button className="clear" onClick={() => onChange("")} aria-label="Clear search">✕</button>
      )}
    </div>
  );
}
