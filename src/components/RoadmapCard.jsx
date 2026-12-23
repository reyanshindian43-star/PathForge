import { ArrowUpRight, Clock3, Layers3 } from "lucide-react";
import { Link } from "react-router-dom";

export default function RoadmapCard({ roadmap, stats }) {
  return (
    <Link to={`/roadmap/${roadmap.id}`} className="career-card">
      <div className="card-top">
        <span className="category-pill">{roadmap.category}</span>
        <ArrowUpRight size={19} className="card-arrow" />
      </div>
      <div className="career-icon">{roadmap.icon === "brain-circuit" ? "✳" : roadmap.icon === "shield-check" ? "◇" : roadmap.icon === "server" ? "▤" : roadmap.icon === "smartphone" ? "▯" : roadmap.icon === "chart-no-axes-combined" ? "▥" : "⌘"}</div>
      <h3>{roadmap.title}</h3>
      <p>{roadmap.description}</p>
      <div className="card-meta">
        <span><Clock3 size={14}/>{roadmap.duration}</span>
        <span><Layers3 size={14}/>{roadmap.stages.length} stages</span>
      </div>
      <div className="progress-line"><span style={{ width: `${stats.percent}%` }} /></div>
      <small>{stats.percent}% completed</small>
    </Link>
  );
}