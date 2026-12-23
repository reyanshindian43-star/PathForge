import { useMemo, useState } from "react";
import { ArrowRight, Search, Sparkles } from "lucide-react";
import { roadmaps, categories } from "../data/roadmaps";
import RoadmapCard from "../components/RoadmapCard";

export default function Home({ getStats }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const filtered = useMemo(() => roadmaps.filter((item) => {
    const matchesSearch = `${item.title} ${item.description} ${item.languages.join(" ")}`.toLowerCase().includes(search.toLowerCase());
    return matchesSearch && (category === "All" || item.category === category);
  }), [search, category]);

  return <main>
    <section className="hero">
      <div className="hero-glow" />
      <div className="hero-content">
        <span className="eyebrow"><Sparkles size={14}/> YOUR NEXT CHAPTER STARTS HERE</span>
        <h1>Build a career.<br/><span>One skill at a time.</span></h1>
        <p>Clear learning paths, practical skills and open-source resources to help you move from curious beginner to confident builder.</p>
        <a href="#careers" className="primary-button">Explore roadmaps <ArrowRight size={17}/></a>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
        <div className="orbit-core">PF</div>
        <div className="float-card float-a">01 <span>Learn</span></div>
        <div className="float-card float-b">02 <span>Build</span></div>
        <div className="float-card float-c">03 <span>Grow</span></div>
      </div>
    </section>

    <section className="section" id="careers">
      <div className="section-heading">
        <div><span className="eyebrow">CHOOSE YOUR DIRECTION</span><h2>Explore career paths</h2><p>Start with a goal. Follow a path that makes sense.</p></div>
        <span className="result-count">{filtered.length} roadmaps</span>
      </div>
      <div className="filter-bar">
        <label className="search-box"><Search size={18}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search careers or languages..." /></label>
        <div className="category-filters">{categories.map((item) => <button key={item} className={category === item ? "filter active" : "filter"} onClick={() => setCategory(item)}>{item}</button>)}</div>
      </div>
      {filtered.length ? <div className="career-grid">{filtered.map((roadmap) => <RoadmapCard key={roadmap.id} roadmap={roadmap} stats={getStats(roadmap)}/>)}</div> : <div className="empty-state">No roadmaps found. Try another search.</div>}
    </section>
    <section className="callout"><div><span className="eyebrow">LEARN BY BUILDING</span><h2>Don't just collect skills.<br/>Put them to work.</h2><p>Use the project ideas and repositories in each roadmap to turn concepts into something you can show.</p></div><a className="secondary-button" href="https://github.com/" target="_blank" rel="noreferrer">Explore GitHub <ArrowRight size={16}/></a></section>
  </main>;
}