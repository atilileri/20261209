// @ts-check
import { defineConfig } from "astro/config";

// This repo is one GitHub Pages project site. Pages serves a project repo at
// /<repo-name>/, so `base` must stay "/20261209" for as long as the repo keeps
// that name. Vite prefixes it onto the font URLs in src/styles/bday26.css; the
// URLs written by hand (HUB_URL, PHOTOS_URL, PIANO_SAMPLES_URL, page links, the
// favicon) carry it themselves, so every URL is the one the main site served.
//
// No sitemap: the games are a hidden present. Every page carries noindex
// (BdayLayout) and nothing links here.
export default defineConfig({
  site: "https://atilileri.github.io",
  base: "/20261209",
});
