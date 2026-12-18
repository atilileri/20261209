# 20261209

A hidden games site, a birthday present: short Turkish games that earn Points, spent on Gifts. [Astro](https://astro.build), live at **https://atilileri.github.io/20261209/** (noindex, linked from nowhere).

The games moved here from [atilileri.github.io](https://github.com/atilileri/atilileri.github.io) on 2026-12-18, with their history, at the same addresses. Issue numbers in commits and docs before that date refer to that repo.

## Layout

```
src/pages/          the hub (index.astro) and one folder per game
src/components/     game shell, welcome, toggles, admin
src/layouts/        BdayLayout (noindex, fonts, theme)
src/lib/            game logic, with its node:test unit tests beside it
src/styles/         bday26.css
public/             fonts, photos (photos.json), piano soundfont
tests/              Playwright smoke specs
docs/               question pool, song pool
GLOSSARY.md         the site's vocabulary
```

## Commands

```bash
npm ci               # install
npm run dev          # dev server at localhost:4321/20261209/
npm run build        # static build to dist/
npm run check        # astro check
npm test             # unit tests
npm run test:docker  # Playwright smoke specs in the Playwright image
```

Node >= 22.12. Docker for the smoke specs.

## Deployment

`.github/workflows/deploy.yml` type-checks and runs the unit tests and smoke specs on every push and pull request. A push to `main` deploys to GitHub Pages only when they pass.

## Licence

Code: [MIT](LICENSE). Content (`docs/`, `GLOSSARY.md`): [CC BY 4.0](LICENSE-CONTENT).
