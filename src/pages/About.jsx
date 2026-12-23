import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Compass,
  GraduationCap,
  Route,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <main className="about-page">
      <Link to="/" className="back-link">
        <ArrowLeft size={16} /> Back to careers
      </Link>
      <section className="about-hero">
        <span className="eyebrow">
          <Sparkles size={14} /> ABOUT THE PROJECT
        </span>
        <h1>
          A clearer path
          <br />
          <span>from learning to doing.</span>
        </h1>
        <p>
          PathForge is a career roadmap explorer designed to make the journey
          into technology easier to understand. Find a role that interests you,
          see the skills it involves, and discover resources and open-source
          projects to help you practise.
        </p>
      </section>
      <section className="about-content">
        <div className="about-story">
          <span className="eyebrow">WHY PATHFORGE EXISTS</span>
          <h2>
            Less guesswork.
            <br />
            More purposeful learning.
          </h2>
          <p>
            Getting started in tech can feel overwhelming. There are countless
            languages, frameworks, tools and tutorials, and it is not always
            obvious what to learn first.
          </p>
          <p>
            PathForge brings those pieces together in one place. Each career
            path is organised into learning stages, with skills to work through,
            useful documentation and GitHub repositories to explore. You can
            mark skills as complete and keep track of your progress in your
            browser.
          </p>
          <p>
            The goal is not to promise a shortcut or a guaranteed job. It is to
            give learners a practical starting point and help them make steady,
            informed progress.
          </p>
        </div>
        <aside className="about-card">
          <div className="about-avatar">BR</div>
          <span className="eyebrow">CREATED BY</span>
          <h3>B. Reyansh</h3>
          <p>Creator of PathForge</p>
          <div className="about-card-rule" />
          <p className="about-card-note">
            Built with curiosity and a belief that learning becomes easier when
            the next step is clear.
          </p>
          <a
            className="about-github"
            href="https://github.com/reyanshindian43-star"
            target="_blank"
            rel="noreferrer"
          >
            GitHub profile <ArrowUpRight size={15} />
          </a>
        </aside>
      </section>
      <section className="about-features">
        <div className="about-feature">
          <span>
            <Compass />
          </span>
          <h3>Explore careers</h3>
          <p>
            Browse different technology roles and find a direction that
            interests you.
          </p>
        </div>
        <div className="about-feature">
          <span>
            <Route />
          </span>
          <h3>Follow a roadmap</h3>
          <p>
            Break a big learning goal into manageable stages and individual
            skills.
          </p>
        </div>
        <div className="about-feature">
          <span>
            <BookOpen />
          </span>
          <h3>Use real resources</h3>
          <p>
            Discover documentation, learning material and open-source
            repositories.
          </p>
        </div>
        <div className="about-feature">
          <span>
            <GraduationCap />
          </span>
          <h3>Track your progress</h3>
          <p>
            Check off completed skills and continue from where you left off.
          </p>
        </div>
      </section>
      <section className="about-note">
        <div>
          <span className="eyebrow">A NOTE ON THE ROADMAPS</span>
          <h2>Your path can be different.</h2>
          <p>
            Technology changes, and there is rarely only one correct route into
            a career. Treat these roadmaps as flexible guides. Check official
            documentation, explore projects, and adjust your learning based on
            your interests and goals.
          </p>
        </div>
        <Link to="/" className="primary-button">
          Explore roadmaps <ArrowUpRight size={16} />
        </Link>
      </section>
    </main>
  );
}
