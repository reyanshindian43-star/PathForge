import { Routes, Route, Link } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import RoadmapPage from "./pages/RoadmapPage";
import About from "./pages/About";
import { useProgress } from "./hooks/useProgress";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-main">
          <Link to="/" className="footer-brand"><span className="footer-brand-mark">◇</span> PathForge</Link>
          <p>Find your direction, learn the skills, and build something meaningful.</p>
        </div>
        <div className="footer-links">
          <Link to="/">Explore careers</Link>
          <Link to="/about">About PathForge</Link>
          <a href="https://github.com/kamranahmedse/developer-roadmap" target="_blank" rel="noreferrer">Community roadmap ↗</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} PathForge. Built to make learning paths clearer.</span>
        <span>Created by <strong>B. Reyansh</strong></span>
      </div>
    </footer>
  );
}

export default function App() {
  const progress = useProgress();
  return (
    <div className="app-shell">
      <Header />
      <Routes>
        <Route path="/" element={<Home getStats={progress.getStats} />} />
        <Route path="/roadmap/:id" element={<RoadmapPage {...progress} />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<main className="not-found"><h1>Page not found</h1><Link to="/">Return home</Link></main>} />
      </Routes>
      <Footer />
    </div>
  );
}