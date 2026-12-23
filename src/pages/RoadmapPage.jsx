import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Clock3,
  Languages,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { roadmaps } from "../data/roadmaps";
import Stage from "../components/Stage";

export default function RoadmapPage({ isDone, toggleSkill, getStats }) {
  const { id } = useParams();
  const roadmap = roadmaps.find((item) => item.id === id);
  if (!roadmap)
    return (
      <main className="not-found">
        <h1>Roadmap not found</h1>
        <Link to="/">Back to careers</Link>
      </main>
    );
  const stats = getStats(roadmap);

  return (
    <main className="detail-page">
      <Link to="/" className="back-link">
        <ArrowLeft size={16} /> All career paths
      </Link>
      <section className="detail-hero">
        <span className="category-pill">{roadmap.category}</span>
        <h1>{roadmap.title}</h1>
        <p>{roadmap.description}</p>
        <div className="detail-meta">
          <span>
            <Clock3 size={16} />
            {roadmap.duration}
          </span>
          <span>
            <BookOpen size={16} />
            {roadmap.level}
          </span>
        </div>
        <div className="detail-progress">
          <div className="progress-copy">
            <strong>Your progress</strong>
            <span>
              {stats.done} of {stats.total} skills · {stats.percent}%
            </span>
          </div>
          <div className="progress-line large">
            <span style={{ width: `${stats.percent}%` }} />
          </div>
        </div>
      </section>
      <div className="detail-layout">
        <section className="roadmap-column">
          <div className="content-title">
            <div>
              <span className="eyebrow">YOUR LEARNING JOURNEY</span>
              <h2>Roadmap stages</h2>
            </div>
            <span className="muted-label">Check off skills as you learn</span>
          </div>
          <div className="stages">
            {roadmap.stages.map((stage, index) => (
              <Stage
                key={stage.title}
                stage={stage}
                index={index}
                roadmapId={roadmap.id}
                isDone={isDone}
                toggleSkill={toggleSkill}
              />
            ))}
          </div>
        </section>
        <aside className="side-column">
          <section className="side-panel">
            <div className="side-title">
              <Languages size={18} />
              <h3>Languages & technologies</h3>
            </div>
            <div className="tag-list">
              {roadmap.languages.map((language) => (
                <span className="tech-tag" key={language}>
                  {language}
                </span>
              ))}
            </div>
            <p className="side-note">
              You don't need to learn every language at once. Follow the stages
              and choose tools that match your goals.
            </p>
          </section>
          <section className="side-panel">
            <div className="side-title">
              <h3>Explore repositories</h3>
            </div>
            <div className="repo-list">
              {roadmap.repos.map((repo) => (
                <article className="repo" key={repo.url}>
                  <div className="repo-heading">
                    <strong>{repo.name}</strong>
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${repo.name} on GitHub`}
                    >
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                  <p>{repo.description}</p>
                  <span>{repo.language}</span>
                </article>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
}
