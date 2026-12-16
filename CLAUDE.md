# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Task-list demo app for the "Claude dla zaawansowanych" webinar. Plain HTML/CSS/vanilla JS — no framework, package manager, build step, tests, or linter. Run it by opening `index.html` in a browser.

- `theme.js` is loaded in `<head>` on purpose so the theme is applied before first paint (no flash). Keep it there; `app.js` loads at the end of `<body>`.
- State lives only in localStorage: `taskflow.tasks` (JSON array of `{id, title, done}`) and `taskflow.theme` (`"dark"` / `"light"`). Wrap localStorage access in try/catch with `console.warn`, like the existing code.
- Render task titles with `textContent`, never `innerHTML`.

## Do not fix the task counter

`updateCounter()` in `app.js` intentionally counts all tasks and uses the wrong plural form — it's material for webinar exercise 3 (see README). Don't change it unless explicitly asked.

## Conventions

- Komunikaty w aplikacji i komentarze w kodzie piszemy po polsku. README i commit messages też po polsku; identyfikatory po angielsku.
- Nie dodajemy frameworków ani bibliotek (także z CDN) — tylko czysty HTML/CSS/JS.
- Commit subjects in the imperative mood (e.g. "Dodaj filtry ...").
- 2-space indent, double quotes, semicolons, `const` + arrow functions, immutable updates (`map`/`filter`).
- Keep ARIA attributes (`aria-pressed`, `aria-label`) in sync when changing interactive elements.
- Changes go through a branch + GitHub PR into `main`.

## Po każdej zmianie

Opisz w 2-3 zdaniach, co zmieniłeś i jak to sprawdzić w przeglądarce (co kliknąć, co powinno się pokazać).
