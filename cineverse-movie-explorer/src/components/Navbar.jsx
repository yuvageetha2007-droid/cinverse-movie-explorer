import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext.jsx";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { favorites } = useFavorites();
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand" onClick={close}>
          Cine<span>Verse</span>
        </Link>

        <button
          className="menu-btn"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>

        <nav className={`nav-links ${open ? "open" : ""}`}>
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/movies" onClick={close}>Movies</NavLink>
          <NavLink to="/favorites" onClick={close}>
            Favorites
            {favorites.length > 0 && <span className="badge">{favorites.length}</span>}
          </NavLink>
          <NavLink to="/about" onClick={close}>About</NavLink>
        </nav>
      </div>
    </header>
  );
}
