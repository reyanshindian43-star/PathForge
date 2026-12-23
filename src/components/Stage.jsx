import { CheckCircle2, Circle, ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

export default function Stage({ stage, index, roadmapId, isDone, toggleSkill }) {
  const [expanded, setExpanded] = useState(index === 0);
  const done = stage.skills.filter((skill) => isDone(roadmapId, skill)).length;
  return (
    <section className="stage">
      <button className="stage-heading" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
        <span className="stage-number">{String(index + 1).padStart(2, "0")}</span>
        <span className="stage-heading-copy"><strong>{stage.title}</strong><small>{done}/{stage.skills.length} skills completed</small></span>
        {expanded ? <ChevronUp size={19}/> : <ChevronDown size={19}/>}
      </button>
      {expanded && <div className="stage-content">
        <p>{stage.description}</p>
        <div className="skill-list">
          {stage.skills.map((skill) => {
            const checked = isDone(roadmapId, skill);
            return <button key={skill} className={checked ? "skill done" : "skill"} onClick={() => toggleSkill(roadmapId, skill)}>
              {checked ? <CheckCircle2 size={18}/> : <Circle size={18}/>}<span>{skill}</span>
            </button>;
          })}
        </div>
        {stage.resources?.length > 0 && <div className="resource-row"><strong>Learn from</strong>{stage.resources.map((resource) => <a key={resource.url} href={resource.url} target="_blank" rel="noreferrer">{resource.name}<ExternalLink size={13}/></a>)}</div>}
      </div>}
    </section>
  );
}