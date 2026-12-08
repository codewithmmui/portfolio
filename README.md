# DevOps with Mujahid — portfolio

Personal portfolio for **Mohammed Mujahid Ul Islam**. Static site built with
[Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), deployed to GitHub
Pages on every push to `main`.

- Dark theme by default, with a light/dark toggle that remembers your choice
- Fully responsive, keyboard accessible, no client-side framework
- All content lives in a single file: `src/data/site.ts`

## Requirements

- Node.js 22+ and npm
- Docker (only if you want to run the container build)

## Local development

```bash
npm install      # install dependencies
npm run dev      # start the dev server at http://localhost:4321
```

Other commands:

| Command                | What it does                                   |
| ---------------------- | ---------------------------------------------- |
| `npm run build`        | Production build into `dist/`                  |
| `npm run preview`      | Serve the built `dist/` locally                |
| `npm run check`        | Astro/TypeScript diagnostics                   |
| `npm run format`       | Format everything with Prettier                |
| `npm run format:check` | Verify formatting without writing (used in CI) |

## Editing content

Everything you normally want to change is in **`src/data/site.ts`**:

- `name`, `brand`, `role`, `company`, `location`, `email`
- `tagline`, `heroLead`, `about`, `availability`
- `socials` — replace the placeholder GitHub, LinkedIn and X URLs
- `skills` — add/remove groups and items
- `projects` — title, description, `tags`, `repoUrl`, optional `liveUrl`, optional `featured`
- `experience` — role, company, period, location, summary, highlights, stack
- `education`

Components in `src/components/` only read from this file, so you never need to touch markup to
update your CV. Page order is defined in `src/pages/index.astro`.

Design tokens (colours, fonts, spacing utilities) live in `src/styles/global.css`.

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` runs on every push to `main`:

1. `npm ci`
2. Lint/format check — `astro check` plus `prettier --check`
3. Build with the correct base path
4. Upload the `dist/` artifact and deploy it to GitHub Pages

The base path is derived from the repository name, so a project site is served from
`https://<owner>.github.io/<repo>/` without any hardcoded values. If the repository is named
`<owner>.github.io`, the base path is `/`.

**One-time setup in the repository:**

1. Push this project to GitHub.
2. Go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow manually from the **Actions** tab).

The site is then available at `https://<owner>.github.io/<repo>/`. No secrets are required —
the workflow uses the `GITHUB_TOKEN` that Actions provides automatically.

To build for a custom domain or a different base path locally:

```bash
BASE_PATH=/ SITE_URL=https://your-domain.com npm run build
```

## Running with Docker

The image is multi-stage: Node builds the site, nginx:alpine serves the static output.

```bash
docker build -t devops-with-mujahid .
docker run --rm -p 8080:80 devops-with-mujahid
```

Open <http://localhost:8080>.

The container serves the site from the domain root (`BASE_PATH=/`). To build an image for a
sub-path deployment, override the build argument:

```bash
docker build --build-arg BASE_PATH=/portfolio/ -t devops-with-mujahid .
```

## Project structure

```
├── .github/workflows/deploy.yml   # CI: check, build, deploy to Pages
├── public/                        # favicon, robots.txt (copied as-is)
├── src/
│   ├── components/                # Nav, Hero, About, Skills, Projects, Experience, Contact
│   ├── data/site.ts               # ← all editable content
│   ├── layouts/BaseLayout.astro   # <head>, SEO, theme boot script, reveal animation
│   ├── pages/index.astro          # page composition
│   ├── pages/404.astro            # not-found page
│   └── styles/global.css          # Tailwind entry + design tokens
├── Dockerfile
├── nginx.conf
└── astro.config.mjs               # site URL, base path, sitemap
```

## Notes

- Fonts are system stacks (no external font requests), so the site stays fast and works offline.
- The theme is stored in `localStorage` under `theme`; the inline script in `BaseLayout.astro`
  applies it before first paint to avoid a flash.
- `prefers-reduced-motion` is respected: scroll reveals and animations are disabled.
