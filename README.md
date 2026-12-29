# Sanad Arc — Official Website

Official website of **Sanad Arc (سند آرك)**, the unified AI-supported BIM program.
Documentation, downloads and news.

Built with **Next.js** (App Router, TypeScript) as a fully static export for
GitHub Pages.

- Live: https://osamasanad2.github.io/sanad-arc-site/
- Web app: https://osamasanad2.github.io/sanad-arc/
- Main repository: https://github.com/osamasanad2/sanad-arc

## Develop

```bash
npm install
npm run dev
```

## Build (static export to `out/`)

```bash
npm run build
```

`next.config.mjs` sets `output: 'export'` and `basePath: '/sanad-arc-site'`
so the exported site works under the GitHub Pages project path.

## Deploy

Pushing to `main` runs `.github/workflows/pages.yml`, which builds the static
export and deploys `out/` to GitHub Pages. In the repository settings,
Pages source must be set to **GitHub Actions**.
