# Poker BTI

**Poker Behavior Type Indicator** — a 16-personality test for Texas Hold'em
players. Twelve quick questions reveal which kind of player you really are at
the table. Around the test there's a small poker hub in English and Chinese:
strategy guides, famous hands on YouTube, news, a glossary and a community page.

👉 **Try it online: <https://www.predatorray.me/poker-bti/>**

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
- `react-router-dom` 7 (BrowserRouter)
- Every page rendered to static HTML at build time, then hydrated
- Lightweight in-house i18n (English, 简体中文 and 繁體中文)
- Guides, hands, news and glossary in Markdown and YAML under `content/`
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
npm run content      # check and compile content/ (start, build and test do this too)
npm test             # unit tests (watch mode)
npm run test:ci      # unit tests (single run)
npm run e2e:install  # one-time: download Playwright Chromium
npm run e2e          # run end-to-end tests
npm run images       # regenerate social cards and icons in public/
```

## Artwork

The characters are AI-generated, with a soft Kyoto Animation-like look, using
[Animagine XL 4.0](https://huggingface.co/cagliostrolab/animagine-xl-4.0). The
table, chips and hole cards are vector graphics added afterwards, so every player
holds exactly two different cards. [`scripts/art`](scripts/art/README.md) has the
prompts and the steps to redraw them.

## Writing content

Everything outside the test is in `content/`, with English and Simplified Chinese
side by side. Traditional Chinese is made from the Simplified by
`scripts/traditional.js`, which also holds the poker words the converter gets wrong.
To write a passage by hand instead, add a `zh-hant` text next to `zh`, or a
`<slug>.zh-hant.md` guide. `scripts/build-content.js` checks it and compiles it to JSON; a missing
translation, a dead internal link, a title too long for search results or a card
dealt twice stops the build with a message.

| To add | Edit |
|--------|------|
| News | An entry at the top of `content/news.yaml`, with its source |
| A famous hand | An entry in `content/videos.yaml`, with the YouTube ID and the cards |
| A term | An entry in `content/glossary.yaml` |
| A link, book or film | An entry in `content/community.yaml` |
| A guide | `content/learn/<slug>.en.md` and `<slug>.zh.md`, and the slug in `content/learn/index.yaml`; then `npm run images -- learn-<slug>` for its social card |

New pages get their route, sitemap entry and place in the lists by themselves.
Inside Markdown, cards go in backticks (`` `As Kh` ``), links to other pages start
with a slash and have no language prefix (`/glossary/#outs`), and a `widget` code
block places one of the charts from `src/components/content/widgets`.

## Pages and search

`npm run build` ends with `scripts/prerender.js`, which renders these routes to
HTML in every language and writes `sitemap.xml` and `404.html`:

| Route | Page |
|-------|------|
| `/` | Home, FAQ |
| `/test/` | The test |
| `/types/` | All 16 types, with a guide to each family's style |
| `/result/<CODE>/` | One type's profile; also where the test ends |
| `/learn/`, `/learn/<slug>/` | Guides by category, one guide |
| `/videos/`, `/videos/<slug>/` | Famous hands, one hand with its video |
| `/news/` | News, newest first |
| `/glossary/` | Poker terms, with the name in the other language |
| `/community/` | Forums, channels, courses, books and films |

Chinese pages have the same paths under `/zh/` (Simplified) and `/zh-hant/`
(Traditional). Visitors with a Chinese browser, or who picked Chinese before, are
moved there from the English URLs on arrival: Taiwan, Hong Kong and Macau get
Traditional, everyone else Simplified.

- Titles, descriptions, canonical and `hreflang` links, social tags and JSON-LD
  come from `src/seo/`. Render `<Seo>` once per page.
- Internal links go through `useLocalizedPath()`, which adds the language prefix
  and the trailing slash. GitHub Pages redirects URLs without the slash.
- To add an indexable route, add it to `src/App.tsx` and to `PAGES` in
  `src/prerender.tsx`.
- Each page's text is a separate chunk, loaded by `src/content/store.ts` before
  hydration. If it can't be fetched, the static page stays up as it is.

## Deploy

The `homepage` field in `package.json` is set for
`https://www.predatorray.me/poker-bti`, which is also the base of every canonical
URL. To deploy:

```bash
npm run deploy
```

This builds and publishes the bundle to the `gh-pages` branch.
