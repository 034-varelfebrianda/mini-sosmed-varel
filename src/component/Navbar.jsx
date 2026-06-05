import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";
import "./Navbar.css";

const navItems = ["Beranda", "Explore", "Pesan", "Profil"];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const searchRef = useRef(null);
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  const handleResize = useCallback(() => {
    const mobile = window.innerWidth <= 768;
    setIsMobile(mobile);
    if (!mobile) setMenuOpen(false);
  }, []);

  const handleToggleMenu = useCallback(() => {
    setMenuOpen((prev) => !prev);
  }, []);

  const handleNavLinkClick = useCallback(() => {
    if (isMobile) setMenuOpen(false);
  }, [isMobile]);

  useEffect(() => {
    if (!isMobile && searchRef.current) {
      searchRef.current.focus();
    }
  }, [isMobile]);

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [handleResize]);

  return (
    <nav className={`navbar ${darkMode ? "dark" : ""}`}>
      <div className="logo">VarelApp</div>

      <div className="search-box">
        <input
          ref={searchRef}
          type="text"
          placeholder="Cari teman..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <button
        className="burger"
        aria-label="Toggle navigation menu"
        onClick={handleToggleMenu}
        type="button"
      >
        ☰
      </button>

      <ul className={`nav-links ${menuOpen || !isMobile ? "active" : ""}`}>
        {navItems.map((item) => (
          <li key={item} onClick={handleNavLinkClick}>
            {item}
          </li>
        ))}
        <li>
          <button className="theme-btn" onClick={toggleTheme} type="button">
            {darkMode ? "☀ Light" : "🌙 Dark"}
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;