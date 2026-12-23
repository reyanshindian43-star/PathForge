import { Routes, Route, Link } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import RoadmapPage from "./pages/RoadmapPage";
import About from "./pages/About";
import { useProgress } from "./hooks/useProgress";

function Footer() {
  const githubURL = "https://github.com/reyanshindian43-star";
  const discordURL = "https://discord.com/invite/KTZHmUWPQ4"; // Replace with your Discord URL

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-main">
          <Link to="/" className="footer-brand">
            <span className="footer-brand-mark">◇</span> PathForge
          </Link>
          <p>
            Find your direction, learn the skills, and build something
            meaningful.
          </p>

          {/* Added Social Buttons */}
          <div className="social-buttons-container">
            <a
              href={githubURL}
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn btn-github"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="social-icon"
                aria-hidden="true"
              >
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.75-1.32-3.75-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.51 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.14a10.64 10.64 0 0 1 5.57 0c2.13-1.44 3.06-1.14 3.06-1.14.61 1.54.23 2.68.12 2.96.72.78 1.14 1.78 1.14 3 0 4.28-2.61 5.22-5.1 5.5.4.35.76 1.03.76 2.08V22c0 .29.2.64.77.53A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
              GitHub
              <span>↗</span>
            </a>

            <a
              href={discordURL}
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn btn-discord"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="social-icon"
                aria-hidden="true"
              >
                <path d="M19.27 5.34A18.2 18.2 0 0 0 14.8 3.96a.07.07 0 0 0-.08.04c-.19.34-.4.78-.55 1.13a16.7 16.7 0 0 0-5.02 0c-.15-.36-.37-.79-.56-1.13a.08.08 0 0 0-.08-.04 18.15 18.15 0 0 0-4.47 1.38.07.07 0 0 0-.03.03C1.16 9.52.38 13.57.77 17.57a.09.09 0 0 0 .03.06 18.3 18.3 0 0 0 5.48 2.76.08.08 0 0 0 .09-.03c.42-.58.79-1.19 1.1-1.83a.08.08 0 0 0-.04-.11 12.1 12.1 0 0 1-1.72-.82.08.08 0 0 1-.01-.13c.12-.09.23-.19.34-.28a.08.08 0 0 1 .08-.01c3.6 1.65 7.5 1.65 11.05 0a.08.08 0 0 1 .08.01c.11.1.22.19.34.28a.08.08 0 0 1-.01.13c-.55.32-1.12.6-1.72.82a.08.08 0 0 0-.04.11c.32.64.69 1.25 1.1 1.83a.08.08 0 0 0 .09.03 18.25 18.25 0 0 0 5.49-2.76.09.09 0 0 0 .03-.06c.46-4.62-.77-8.64-3.25-12.2a.07.07 0 0 0-.03-.03ZM8.4 14.7c-1.08 0-1.97-.99-1.97-2.2s.87-2.2 1.97-2.2c1.11 0 1.99 1 1.97 2.2 0 1.21-.87 2.2-1.97 2.2Zm7.28 0c-1.08 0-1.97-.99-1.97-2.2s.86-2.2 1.97-2.2c1.1 0 1.99 1 1.97 2.2 0 1.21-.87 2.2-1.97 2.2Z" />
              </svg>
              Discord
              <span>↗</span>
            </a>
          </div>
        </div>

        <div className="footer-links">
          <Link to="/">Explore careers</Link>
          <Link to="/about">About PathForge</Link>
          <a
            href="https://github.com/reyanshindian43-star"
            target="_blank"
            rel="noopener noreferrer"
          >
            Community roadmap ↗
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} PathForge. Built to make learning paths
          clearer.
        </span>
        <span>
          Created by <strong>B. Reyansh</strong>
        </span>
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
        <Route
          path="*"
          element={
            <main className="not-found">
              <h1>Page not found</h1>
              <Link to="/">Return home</Link>
            </main>
          }
        />
      </Routes>
      <Footer />
    </div>
  );
}
