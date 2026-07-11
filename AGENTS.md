# OpenCode Agent Instructions - Charly Pizza Carta Digital

## Workspace
- App located in `/CartaDigital-CharlyPizza-App/`. Execute all commands (npm, git) there.

## Deployment & Infrastructure
- **GitHub Pages:** Deployment is to a subpath.
- **Base Path:** `astro.config.mjs` MUST define `base: '/CartaDigital-CharlyPizza/'`. Do not remove or change.
- **CI/CD:** GitHub Actions (`.github/workflows/deploy.yml`) requires `node-version: 22`.

## Development Quirks
- **Images:** Assets must be in `public/`.
- **URL Paths:** When referencing images in React components, prepend the `base` prop (passed from Astro pages, derived from `import.meta.env.BASE_URL`) to ensure correct routing in GitHub Pages.
- **Frameworks:** Astro + React (via `@astrojs/react`) + Tailwind CSS (via `@tailwindcss/vite`).
