import { useState, useEffect } from "react";
import { NavLink, Link, useNavigate, useLocation } from "react-router";
import { Search, Menu, X } from "lucide-react";
import { useWatchList } from "../../context/WatchList";
import "./Navbar.css";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/movies", label: "Movies" },
  { to: "/tvshows", label: "TV Shows" },
  { to: "/anime", label: "Anime" },
  { to: "/my-list", label: "My List" },
];

const PLATFORM_MODES = [
  { id: "all", label: "All" },
  { id: "netflix", label: "Netflix" },
  { id: "crunchyroll", label: "Crunchyroll" },
];

export default function Navbar() {
  const { platformMode, setPlatformMode } = useWatchList();
  const [searchText, setSearchText] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    if (location.pathname === "/search") {
      const q = new URLSearchParams(location.search).get("q") || "";
      setSearchText(q);
    } else {
      setSearchText("");
    }
  }, [location.pathname, location.search]);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchText(value);
    if (value.trim()) {
      navigate(`/search?q=${encodeURIComponent(value)}`);
    } else if (location.pathname === "/search") {
      navigate("/search");
    }
  };

  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-bar">
        <div className="navbar-left">
          <Link to="/" className="navbar-brand">
            <span className="navbar-brand-yami">YAMI</span>
            <span className="navbar-brand-flix">FLIX</span>
          </Link>

          <nav className="navbar-nav" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  isActive
                    ? "navbar-link navbar-link-active"
                    : "navbar-link"
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="navbar-right">
          <div
            className="navbar-switcher navbar-switcher-desktop"
            role="group"
            aria-label="Platform Filter"
          >
            {PLATFORM_MODES.map((mode) => (
              <button
                key={mode.id}
                type="button"
                className={`navbar-switch-btn ${
                  platformMode === mode.id
                    ? `navbar-switch-btn-active navbar-switch-btn-${mode.id}`
                    : ""
                }`}
                onClick={() => setPlatformMode(mode.id)}
              >
                {mode.label}
              </button>
            ))}
          </div>

          {location.pathname !== "/search" && (
            <>
              <div className="navbar-search">
                <Search size={16} className="navbar-search-icon" />
                <input
                  type="text"
                  className="navbar-search-input"
                  placeholder="Movies, Animes, etc..."
                  value={searchText}
                  onChange={handleSearchChange}
                  aria-label="Search titles"
                />
              </div>

              <button
                type="button"
                className="navbar-icon-btn navbar-mobile-search-btn"
                aria-label="Open search"
                onClick={() => navigate("/search")}
              >
                <Search size={20} />
              </button>
            </>
          )}

          <button
            type="button"
            className="navbar-icon-btn navbar-menu-btn"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="navbar-drawer">
          <nav className="navbar-drawer-links" aria-label="Mobile Primary">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  isActive
                    ? "navbar-drawer-link navbar-drawer-link-active"
                    : "navbar-drawer-link"
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="navbar-drawer-switcher" role="group" aria-label="Mobile Platform Filter">
            {PLATFORM_MODES.map((mode) => (
              <button
                key={mode.id}
                type="button"
                className={`navbar-switch-btn ${
                  platformMode === mode.id
                    ? `navbar-switch-btn-active navbar-switch-btn-${mode.id}`
                    : ""
                }`}
                onClick={() => {
                  setPlatformMode(mode.id);
                  setMobileMenuOpen(false);
                }}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}