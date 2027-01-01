# Poker BTI

**Poker Behavior Type Indicator** — a 16-personality test for Texas Hold'em
players. Twelve quick questions reveal which kind of player you really are at
the table.

👉 **Try it online: <https://predatorray.github.io/poker-bti/>**

![Home page: five players behind a poker table](docs/screenshot-home.png)

| A question, dealt as two hole cards | A result |
|---|---|
| ![Question page](docs/screenshot-question.png) | ![Result page](docs/screenshot-result.png) |

### The sixteen players

![All sixteen character cards, one row per family](docs/characters.jpg)

Built as a React + MUI single-page application, designed to be hosted on
GitHub Pages.

## Stack

- React 19 + TypeScript (Create React App)
- MUI 7
- `react-router-dom` 7 (BrowserRouter, prerendered routes for GitHub Pages)
- Lightweight in-house i18n (English + 简体中文)
- Jest + React Testing Library (unit tests)
- Playwright (end-to-end tests, desktop + mobile profiles)

## The four dimensions

| Axis | First pole | Second pole |
|------|------------|-------------|
| **N / M** | **N**it (tight range, lots of folds) | **M**aniac (wide range, any two cards) |
| **S / C** | **S**hover (bet/raise, take initiative) | **C**aller (check/call, see what happens) |
| **G / V** | **G**TO Gremlin (math, frequencies, solvers) | **V**ibes Merchant (reads, intuition) |
| **I / T** | **I**ce (stoic, no tilt) | **T**ilt Monster (chases losses, fires up) |

Sixteen possible codes — e.g. `NSGI` (The Cyborg), `MCVT` (The Action Junkie).

The first two letters give the four classic table styles, and each one gets a
suit and a colour on the site:

| Suit | Codes | Family | Style |
|------|-------|--------|-------|
| ♠ | `NS··` | Sharks | Tight-aggressive |
| ♥ | `MS··` | Firecrackers | Loose-aggressive |
| ♦ | `MC··` | Stations | Loose-passive |
| ♣ | `NC··` | Rocks | Tight-passive |

## Local development

```bash
npm install
npm start            # dev server on http://localhost:3000
npm run build        # production bundle
npm test             # unit tests (watch mode)
npm run test:ci      # unit tests (single run)
npm run e2e:install  # one-time: download Playwright Chromium
npm run e2e          # run end-to-end tests
```

## Artwork

The characters are AI-generated, with a soft Kyoto Animation-like look, using
[Animagine XL 4.0](https://huggingface.co/cagliostrolab/animagine-xl-4.0). The
table, chips and hole cards are vector graphics added afterwards, so every player
holds exactly two different cards. [`scripts/art`](scripts/art/README.md) has the
prompts and the steps to redraw them.

## Deploy

The `homepage` field in `package.json` is set for
`https://predatorray.github.io/poker-bti`. To deploy:

```bash
npm run deploy
```

This builds and publishes the bundle to the `gh-pages` branch.
