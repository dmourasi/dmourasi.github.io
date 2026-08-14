# dmoura.tech

Personal site and portfolio of **Daniel Moura** — Data Scientist and Biostatistician.
Single-page React application deployed to GitHub Pages at <https://www.dmoura.tech>.

## Stack

| | |
|---|---|
| Framework | React 18 + TypeScript |
| Build | Vite 5 |
| UI | MUI v6 (`@mui/material`, Emotion) |
| Hosting | GitHub Pages (custom domain via `public/CNAME`) |

## Getting started

```bash
npm install
npm run dev      # dev server with HMR
npm run lint     # ESLint
npm run build    # type-check + production build to dist/
npm run preview  # serve the production build locally
npm run deploy   # build and publish dist/ to the gh-pages branch
```

## Project layout

```
public/                 static assets served as-is (CNAME, favicon, CV, og-image, robots, sitemap)
src/
  main.tsx              entry point: theme provider, CssBaseline, font import
  theme.ts              MUI theme + shared font stacks (fontHeading / fontBody)
  assets/
    Fonts/              self-hosted Nexa + @font-face declarations
    imagens/            portrait and hero background
  components/           reusable UI (NaviBar, StyledButton, SectionHeading)
  Pages/Home/
    Home.tsx            section order and anchor ids
    sections/           Hero, About, Skills, Projects, Contact
```

## Conventions

- **Fonts** — Nexa is self-hosted and declared in `src/assets/Fonts/fonts.css`, which is
  imported from `main.tsx`. Never hard-code a font name in a component: import
  `fontHeading` / `fontBody` from `src/theme.ts` so every stack keeps its fallbacks.
- **Styled components** — define `styled(...)` at module scope, never inside a component
  body, otherwise the component identity changes on every render and React remounts the node.
- **Grid** — use `Grid2` (MUI v6). The legacy `Grid` with `item xs={...}` is deprecated.
- **Images** — icons are WebP sized at 2× their display size; run new assets through the same
  treatment before committing. `dist/` is not versioned.
- **Content** — projects live in the `PROJECTS` array in `sections/Projects/Projects.tsx` and
  services in the `SERVICES` array in `sections/Contact/Contact.tsx`; both render from data,
  so adding an entry means adding an object.

## Deploying

`npm run deploy` builds and pushes `dist/` to the `gh-pages` branch. `public/CNAME` keeps the
custom domain bound on each deploy — do not delete it.
