# Ibrar Ahmad | Data Scientist

[View the live portfolio](https://ibrar-ds.github.io/)

![Next.js](https://img.shields.io/badge/Next.js-16-102437) ![TypeScript](https://img.shields.io/badge/TypeScript-strict-006B63) ![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-102437)

A static portfolio about retail forecasting, churn classification and graph search. Read the RetainIQ and SmartCampusAgent case studies or use the threshold explorer to see how a cutoff changes precision and recall. The explorer uses synthetic examples and runs in the browser.

![Ibrar Ahmad, Data Scientist, with an illustrative regression plot](public/share.png)

## Local development

Install the Node.js LTS version in .nvmrc and run these commands from the repository root.

```sh
npm ci
npx playwright install chromium
npm run check
npm run test:e2e
npm run preview
```

Open http://127.0.0.1:4173/ for the static export. Use `npm run dev` for live edits. Run `npm run lint`, `npm run typecheck`, `npm test` or `npm run build` separately for diagnostics. The combined check also crawls exported HTML, local links, metadata and assets. To test other browsers, install them with Playwright and select their projects.

## Code and content

Next.js App Router renders React pages with TypeScript, Tailwind CSS and local styles. Lucide supplies icons. Motion defers the interactive Recharts view. See [architecture](docs/architecture.md) and [design](docs/design.md).

- Keep the full-resolution WebP as the fallback. Export matching 480, 720 and 960 pixel wide AVIF and WebP variants below 100 KB each when replacing the portrait.
- Update the identity and canonical root in src/content/profile.ts. If moving domains, change the expected origin in scripts/export.mjs and check sitemap, canonical URLs, social image and Pages settings together.
- Add a reviewed record with a unique slug in src/content/projects.ts. Include limitations and link to evidence. Static routes and metadata follow the published list. Keep drafts out of public history. Review [content guidance](docs/content.md).
- Refresh allowed language labels with `node scripts/refresh.mjs` and inspect the diff. The site builds offline after dependency installation.
- Keep the navigation list aligned with visible sections. Review CV contents and metadata before replacing public/ibrar-ahmad-cv.pdf. The contact form supports copying a draft to LinkedIn. Set the optional email in src/content/background.ts to enable mailto drafts. The same file holds school and college, credentials and work history. Blank lists stay hidden. Review every field before committing it. Verify downloads on mobile.
- Run npm audit and review compatibility before upgrading locked dependencies.

## Release

Work on development, check the exact commit in Actions, then merge into main preserving history. Only a verified main build may publish out through GitHub Pages. Follow the [release checklist](docs/release.md).

## Author and rights

[Ibrar Ahmad](https://github.com/ibrar-ds). Original writing and artwork remain with the author. Referenced repositories, datasets and third-party packages retain their own terms. This site distributes no customer records.
