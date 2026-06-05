import { useContext, useEffect, useRef, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Footer() {
  const { darkMode } = useContext(ThemeContext);
  const [year, setYear] = useState(new Date().getFullYear());
  const [visitors, setVisitors] = useState(1245);
  const footerRef = useRef(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisitors((prev) => prev + 1);
    }, 5000);

    return () =>
      clearInterval(interval);
  }, []);

  useEffect(() => {
    if (footerRef.current) {
      footerRef.current.setAttribute(
        "title",
        "Footer Social App"
      );
    }
  }, []);

  return (
    <footer ref={footerRef} className={`footer ${darkMode ? "dark-footer" : ""}`}>
      <div className="footer-row">
        <div className="footer-brand">
          <h2>VarelApp</h2>
          <p>Platform sosial media sederhana untuk berbagi cerita dan pengalaman.</p>
        </div>

        <div className="footer-links">
          <a href="#">Beranda</a>
          <a href="#">Explore</a>
          <a href="#">Pesan</a>
          <a href="#">Profil</a>
        </div>

        <div className="footer-status">
          <p>© {year} VarelApp</p>
          <p>Pengunjung Online: {visitors}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;