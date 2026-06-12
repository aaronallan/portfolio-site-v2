# portfolio-site-v2

React rewrite of the static portfolio at https://github.com/aaronallan/portfolio-site. The static site stays live until this is ready to cut over (domain repoint, not a merge).

@~/.claude/conventions/react.md

## Commands

```bash
npm install
npm run dev       # Vite dev server
npm test          # Jest
npm run build     # production build
```

## Architecture

- `src/components/` — each component in its own folder with co-located test
  - `ComponentName/ComponentName.tsx`
  - `ComponentName/ComponentName.test.tsx`
- `src/App.tsx`    — root layout: sticky sidebar + project grid
- `public/`        — static assets (avatar, resume PDF)

## Components

### TypedText
Animates a string character-by-character using `setInterval`. Props: `text`, `delay` (ms/char), `startDelay` (ms before start), `cursor` (boolean), `onComplete` (callback).

### ProjectCard
Renders a project entry. Props: `title`, `description`, `techStack` (string[]), optional `href`, `imageSrc`, `imageAlt`.
