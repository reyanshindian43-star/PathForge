# PathForge

A React + Vite career roadmap explorer. It includes searchable career paths, staged learning checklists, resource links, GitHub repository links and locally saved progress.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Production build
```bash
npm run build
npm run preview
```

## Project structure
- `src/data/roadmaps.js` — roadmap content, languages, resources and repositories.
- `src/pages/Home.jsx` — career directory, search and category filters.
- `src/pages/RoadmapPage.jsx` — individual roadmap detail.
- `src/pages/About.jsx` — project overview and creator information.
- `src/components/Stage.jsx` — expandable learning stage and skill checklist.
- `src/hooks/useProgress.js` — progress persistence with localStorage.
- `src/styles.css` — responsive dark theme.

## Add a career
Add another object to `roadmaps` in `src/data/roadmaps.js`. Give it a unique `id`, title, category, description, languages, stages and repository entries. The UI reads the data automatically.

## Notes
- Progress is stored in the current browser using localStorage. It is not synced across devices.
- The included career paths are starter examples, not a guarantee of employment or a fixed timeline.
- Repository links point to public projects. Review each project's README and license before using its code.
- No API key is required. You can later add a backend or GitHub API integration if you need accounts, live repository metadata or shared progress.

## About
PathForge was created by **B. Reyansh**. The About page explains the project's goal: helping learners explore career paths, follow skill-based roadmaps, find resources and track learning progress.
