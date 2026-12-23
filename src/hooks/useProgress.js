import { useEffect, useState } from "react";

const STORAGE_KEY = "pathforge-progress-v1";

export function useProgress() {
  const [completed, setCompleted] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
  }, [completed]);

  function toggleSkill(roadmapId, skill) {
    setCompleted((current) => {
      const key = `${roadmapId}:${skill}`;
      return { ...current, [key]: !current[key] };
    });
  }

  function isDone(roadmapId, skill) {
    return Boolean(completed[`${roadmapId}:${skill}`]);
  }

  function getStats(roadmap) {
    const skills = roadmap.stages.flatMap((stage) => stage.skills);
    const done = skills.filter((skill) => isDone(roadmap.id, skill)).length;
    return { done, total: skills.length, percent: skills.length ? Math.round((done / skills.length) * 100) : 0 };
  }

  return { toggleSkill, isDone, getStats };
}