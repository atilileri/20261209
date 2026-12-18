# AGENTS.md

The hidden birthday games (bday26): a Turkish games site served by GitHub Pages at https://atilileri.github.io/20261209/.

## Domain docs

Single-context. Read `GLOSSARY.md` before naming anything. Decisions go in `docs/adr/`, created when the first one is earned. See `docs/agents/domain.md`.

## Issue tracker

GitHub Issues on this repo, through `gh`. See `docs/agents/issue-tracker.md` and `docs/agents/triage-labels.md`. Until 2026-12-18 the games lived in `atilileri/atilileri.github.io`, so every bare `#N` in the code, docs and history before that date is an issue **there**: read it with `gh issue view N -R atilileri/atilileri.github.io`.

## Hidden

The site is a present, found only by its link. Every page goes through `BdayLayout`, which carries `noindex, nofollow`. The site has no sitemap, and nothing on the main site links here.

## The base path

GitHub Pages serves this repo at `/<repo-name>/`, so `base` in `astro.config.mjs` is `/20261209`. Vite adds it to URLs in CSS. URLs written by hand in markup or script (`HUB_URL`, `PHOTOS_URL`, `PIANO_SAMPLES_URL`, page links, the favicon) carry `/20261209/` themselves. Renaming the repo moves every address.

## Tests

1. `npm test` runs the unit tests (`node:test`, `src/lib/*.test.ts`).
2. `npm run test:docker` runs the Playwright smoke specs in the Docker image CI uses.
