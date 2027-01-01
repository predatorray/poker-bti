/* eslint-disable */
// Compiles content/ (Markdown guides, YAML lists) into JSON under
// src/content/generated/, which the app imports. Runs before start, test and build.
//
// It fails on anything that would otherwise reach the site broken: a missing
// translation, a dead internal link, a title too long for search results, or a hand
// that deals the same card twice.

const fs = require('fs');
const path = require('path');
const { marked, lexer } = require('marked');
const toTraditional = require('./traditional');
const yaml = require('js-yaml');

// CommonMark won't close `**粗体。**后面` because the closing ** sits between
// punctuation and a letter, and Chinese has no spaces to fix that with.
marked.use({
  extensions: [
    {
      name: 'strong',
      level: 'inline',
      start: (src) => src.indexOf('**'),
      tokenizer(src) {
        const match = /^\*\*(?=\S)([^]*?\S)\*\*(?!\*)/.exec(src);
        if (!match) return undefined;
        return {
          type: 'strong',
          raw: match[0],
          text: match[1],
          tokens: this.lexer.inlineTokens(match[1]),
        };
      },
    },
  ],
});

const ROOT = path.resolve(__dirname, '..');
const CONTENT_DIR = path.join(ROOT, 'content');
const OUT_DIR = path.join(ROOT, 'src/content/generated');

const LANGS = ['en', 'zh', 'zh-hant'];
const WIDGETS = ['hand-rankings', 'starting-hand-chart', 'table-map'];
const MAX_TITLE_WIDTH = 65;
const MAX_DESCRIPTION_WIDTH = 160;

const problems = [];
const problem = (where, message) => problems.push(`${where}: ${message}`);

// ---------------------------------------------------------------- helpers

/** Search results cut text by width, and a Chinese character is two columns wide. */
const width = (s) => [...s].reduce((n, ch) => n + (ch.codePointAt(0) > 0x2e7f ? 2 : 1), 0);

// CORE_SCHEMA leaves dates as strings.
const parseYaml = (text) => yaml.load(text, { schema: yaml.CORE_SCHEMA });
const readIfExists = (file) => {
  const full = path.join(CONTENT_DIR, file);
  return fs.existsSync(full) ? fs.readFileSync(full, 'utf8') : '';
};
const readYaml = (file) => parseYaml(fs.readFileSync(path.join(CONTENT_DIR, file), 'utf8'));

function requireText(where, value) {
  if (typeof value !== 'string' || !value.trim()) {
    problem(where, 'missing text');
    return '';
  }
  return value.trim();
}

/** Picks one language out of { en, zh }. */
/** Traditional Chinese comes from the Simplified text unless it's written out as `zh-hant`. */
const pick = (where, value, lang) => {
  if (lang === 'zh-hant' && value && value.zh && !value[lang]) return toTraditional(value.zh);
  return requireText(`${where}.${lang}`, value && value[lang]);
};

function requireDate(where, value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) problem(where, `"${value}" is not a YYYY-MM-DD date`);
  return value;
}

function requireHttps(where, url) {
  if (!/^https:\/\/\S+$/.test(url)) problem(where, `"${url}" is not an https URL`);
  return url;
}

function checkSeo(where, title, description) {
  if (width(title) > MAX_TITLE_WIDTH) problem(where, `title is ${width(title)} wide, max ${MAX_TITLE_WIDTH}`);
  if (width(description) > MAX_DESCRIPTION_WIDTH) {
    problem(where, `description is ${width(description)} wide, max ${MAX_DESCRIPTION_WIDTH}`);
  }
}

function checkUnique(where, ids) {
  const seen = new Set();
  for (const id of ids) {
    if (!/^[a-z0-9-]+$/.test(id)) problem(where, `"${id}" can't be used in a URL`);
    if (seen.has(id)) problem(where, `"${id}" is used twice`);
    seen.add(id);
  }
}

const CARD = /^(10|[2-9TJQKA])[shdc]$/;

/** 'As Kh' -> ['As', 'Kh'] */
function parseCards(where, text) {
  const cards = String(text).trim().split(/\s+/);
  for (const card of cards) if (!CARD.test(card)) problem(where, `"${card}" is not a card`);
  return cards;
}

// ---------------------------------------------------------------- Markdown

const links = [];

function inline(tokens, ctx) {
  const out = [];
  for (const token of tokens) {
    switch (token.type) {
      case 'text':
      case 'escape': {
        if (token.tokens) {
          out.push(...inline(token.tokens, ctx));
          break;
        }
        // Chinese has no spaces between words, so a wrapped line joins directly.
        const text = token.text.replace(/\s*\n\s*/g, ctx.lang === 'en' ? ' ' : '');
        if (text.includes('**')) problem(ctx.where, `unclosed ** near "${text.slice(0, 40)}"`);
        if (typeof out[out.length - 1] === 'string') out[out.length - 1] += text;
        else out.push(text);
        break;
      }
      case 'strong':
        out.push({ t: 'b', c: inline(token.tokens, ctx) });
        break;
      case 'em':
        out.push({ t: 'i', c: inline(token.tokens, ctx) });
        break;
      case 'codespan':
        // `As Kh` is how the guides write cards.
        out.push({ t: 'cards', cards: parseCards(ctx.where, token.text) });
        break;
      case 'link':
        links.push({ where: ctx.where, href: token.href });
        out.push({ t: 'a', href: token.href, c: inline(token.tokens, ctx) });
        break;
      default:
        problem(ctx.where, `unsupported Markdown (${token.type}): ${token.raw.slice(0, 40)}`);
    }
  }
  return out;
}

function markdown(text, where, lang) {
  const ctx = { where, lang };
  const blocks = [];
  let section = 0;
  for (const token of lexer(text)) {
    switch (token.type) {
      case 'space':
        break;
      case 'heading':
        if (token.depth !== 2 && token.depth !== 3) problem(where, 'only ## and ### headings are allowed');
        section += 1;
        // Numbered rather than named, so a link to a section works in both languages.
        blocks.push({ t: `h${token.depth}`, id: `s${section}`, c: inline(token.tokens, ctx) });
        break;
      case 'paragraph':
        blocks.push({ t: 'p', c: inline(token.tokens, ctx) });
        break;
      case 'list':
        blocks.push({
          t: token.ordered ? 'ol' : 'ul',
          items: token.items.map((item) => {
            const nested = item.tokens.find((t) => !['text', 'paragraph', 'space'].includes(t.type));
            if (nested) problem(where, `a list item can't contain a ${nested.type}`);
            return inline(item.tokens.filter((t) => t.type !== 'space').map((t) => ({ ...t, type: 'text' })), ctx);
          }),
        });
        break;
      case 'table':
        blocks.push({
          t: 'table',
          head: token.header.map((cell) => inline(cell.tokens, ctx)),
          rows: token.rows.map((row) => row.map((cell) => inline(cell.tokens, ctx))),
        });
        break;
      case 'blockquote':
        blocks.push({
          t: 'note',
          c: token.tokens.filter((t) => t.type === 'paragraph').map((t) => inline(t.tokens, ctx)),
        });
        break;
      case 'code':
        if (token.lang !== 'widget' || !WIDGETS.includes(token.text.trim())) {
          problem(where, `unknown widget "${token.text.trim()}"; known: ${WIDGETS.join(', ')}`);
        }
        blocks.push({ t: 'widget', name: token.text.trim() });
        break;
      default:
        problem(where, `unsupported Markdown (${token.type}): ${token.raw.slice(0, 40)}`);
    }
  }
  return blocks;
}

function readingMinutes(text, lang) {
  const count = lang === 'en' ? text.split(/\s+/).length : (text.match(/[\u4e00-\u9fff]/g) || []).length;
  return Math.max(1, Math.round(count / (lang === 'en' ? 220 : 400)));
}

// ---------------------------------------------------------------- collections

const files = {};
const index = Object.fromEntries(LANGS.map((lang) => [lang, {}]));

function buildGuides() {
  const order = readYaml('learn/index.yaml');
  const slugs = order.flatMap(({ guides }) => guides);
  checkUnique('learn/index.yaml', slugs);

  const expected = new Set(['index.yaml', ...slugs.flatMap((s) => LANGS.map((l) => `${s}.${l}.md`))]);
  for (const name of fs.readdirSync(path.join(CONTENT_DIR, 'learn'))) {
    if (!expected.has(name)) problem(`learn/${name}`, 'not listed in learn/index.yaml');
  }

  for (const lang of LANGS) {
    index[lang].guides = order.flatMap(({ category, guides }) =>
      guides.flatMap((slug) => {
        const where = `learn/${slug}.${lang}.md`;
        let text = readIfExists(where);
        if (!text && lang === 'zh-hant') text = toTraditional(readIfExists(`learn/${slug}.zh.md`));
        if (!text) {
          problem(where, 'missing');
          return [];
        }
        const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text);
        if (!match) {
          problem(where, 'needs a --- header with title, seoTitle, description and updated');
          return [];
        }
        const meta = parseYaml(match[1]);
        const title = requireText(`${where} title`, meta.title);
        const seoTitle = requireText(`${where} seoTitle`, meta.seoTitle);
        const description = requireText(`${where} description`, meta.description);
        checkSeo(where, seoTitle, description);
        files[`${lang}/learn/${slug}`] = { blocks: markdown(match[2], where, lang) };
        return [{
          slug,
          category,
          title,
          seoTitle,
          description,
          minutes: readingMinutes(match[2], lang),
          updated: requireDate(`${where} updated`, meta.updated),
        }];
      }),
    );
  }
}

function buildVideos() {
  const videos = readYaml('videos.yaml');
  checkUnique('videos.yaml', videos.map((v) => v.slug));
  for (const video of videos) {
    const where = `videos.yaml ${video.slug}`;
    if (!/^[\w-]{11}$/.test(video.youtube)) problem(where, `"${video.youtube}" is not a YouTube video ID`);
    if (video.uploaded) requireDate(`${where} uploaded`, video.uploaded);
    requireDate(`${where} updated`, video.updated);
    requireHttps(`${where} source`, video.source.url);

    const players = video.players.map((p) => ({ name: p.name, cards: parseCards(where, p.cards), won: !!p.won }));
    const board = video.board ? parseCards(where, video.board) : [];
    const dealt = [...players.flatMap((p) => p.cards), ...board];
    if (new Set(dealt).size !== dealt.length) problem(where, 'the same card is dealt twice');

    for (const lang of LANGS) {
      const title = pick(`${where} title`, video.title, lang);
      const seoTitle = pick(`${where} seoTitle`, video.seoTitle, lang);
      const description = pick(`${where} description`, video.description, lang);
      checkSeo(`${where} (${lang})`, seoTitle, description);
      (index[lang].videos = index[lang].videos || []).push({
        slug: video.slug,
        youtube: video.youtube,
        channel: video.channel,
        ...(video.uploaded && { uploaded: video.uploaded }),
        updated: video.updated,
        year: video.year,
        event: pick(`${where} event`, video.event, lang),
        ...(video.pot && { pot: pick(`${where} pot`, video.pot, lang) }),
        title,
        seoTitle,
        description,
        players,
        board,
        source: video.source,
      });
      files[`${lang}/videos/${video.slug}`] = {
        story: markdown(pick(`${where} story`, video.story, lang), `${where} story.${lang}`, lang),
        lesson: markdown(pick(`${where} lesson`, video.lesson, lang), `${where} lesson.${lang}`, lang),
      };
    }
  }
}

function buildNews() {
  const news = readYaml('news.yaml');
  checkUnique('news.yaml', news.map((n) => n.id));
  const dates = news.map((n) => requireDate(`news.yaml ${n.id}`, n.date));
  if (dates.some((d, i) => i > 0 && d > dates[i - 1])) problem('news.yaml', 'keep the newest story first');
  for (const lang of LANGS) {
    const items = news.map((item) => {
      const where = `news.yaml ${item.id}`;
      for (const source of item.sources) requireHttps(where, source.url);
      return {
        id: item.id,
        date: item.date,
        title: pick(`${where} title`, item.title, lang),
        body: markdown(pick(`${where} body`, item.body, lang), `${where} body.${lang}`, lang),
        sources: item.sources,
      };
    });
    files[`${lang}/news`] = items;
    index[lang].latestNews = items.slice(0, 5).map(({ id, date, title }) => ({ id, date, title }));
  }
  return news;
}

function buildGlossary() {
  const groups = readYaml('glossary.yaml');
  const terms = groups.flatMap((g) => g.terms);
  // Both are anchors on the same page.
  checkUnique('glossary.yaml', [...groups, ...terms].map((t) => t.id));
  for (const lang of LANGS) {
    const other = LANGS.find((l) => l !== lang);
    files[`${lang}/glossary`] = groups.map((group) => ({
      id: group.id,
      name: pick(`glossary.yaml ${group.id}`, group.name, lang),
      terms: group.terms.map((term) => {
        const where = `glossary.yaml ${term.id}`;
        return {
          id: term.id,
          term: pick(where, term, lang),
          other: pick(where, term, other),
          def: paragraph(`${where} def`, term.def, lang),
        };
      }),
    }));
    index[lang].glossaryCount = terms.length;
  }
  return terms;
}

/** Like pick, for fields that are one Markdown paragraph. */
function paragraph(where, value, lang) {
  const blocks = markdown(pick(where, value, lang), `${where}.${lang}`, lang);
  if (blocks.length !== 1 || blocks[0].t !== 'p') problem(where, 'must be a single paragraph');
  return blocks[0].c;
}

function buildCommunity() {
  const groups = readYaml('community.yaml');
  checkUnique('community.yaml', groups.map((g) => g.id));
  for (const lang of LANGS) {
    files[`${lang}/community`] = groups.map((group) => ({
      id: group.id,
      name: pick(`community.yaml ${group.id}`, group.name, lang),
      intro: paragraph(`community.yaml ${group.id} intro`, group.intro, lang),
      items: group.items.map((item) => {
        const name = typeof item.name === 'string' ? item.name : pick(`community.yaml ${group.id}`, item.name, lang);
        if (item.url) requireHttps(`community.yaml ${name}`, item.url);
        return { name, ...(item.url && { url: item.url }), note: paragraph(`community.yaml ${name}`, item.note, lang) };
      }),
    }));
  }
}

function checkLinks({ news, terms }) {
  const pages = new Set(['/', '/test/', '/types/', '/learn/', '/videos/', '/news/', '/glossary/', '/community/']);
  for (const { slug } of index.en.guides) pages.add(`/learn/${slug}/`);
  for (const { slug } of index.en.videos) pages.add(`/videos/${slug}/`);
  for (const a of 'NM') for (const b of 'SC') for (const c of 'GV') for (const d of 'IT') pages.add(`/result/${a}${b}${c}${d}/`);
  for (const { id } of news) pages.add(`/news/#${id}`);
  for (const { id } of terms) pages.add(`/glossary/#${id}`);
  for (const { where, href } of links) {
    if (/^https:\/\//.test(href)) continue;
    if (!pages.has(href)) problem(where, `links to ${href}, which doesn't exist`);
  }
}

// ---------------------------------------------------------------- main

buildGuides();
buildVideos();
const news = buildNews();
const terms = buildGlossary();
buildCommunity();
checkLinks({ news, terms });

if (problems.length) {
  console.error(`content: ${problems.length} problem(s)\n  ${problems.join('\n  ')}`);
  process.exit(1);
}

// Everything in here is generated, so stale files from removed pages go too.
fs.rmSync(OUT_DIR, { recursive: true, force: true });
for (const [name, data] of Object.entries({ index, ...files })) {
  const file = path.join(OUT_DIR, `${name}.json`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(data));
}
console.log(
  `content: ${index.en.guides.length} guides, ${index.en.videos.length} videos, ${news.length} news, ${terms.length} terms, in ${LANGS.length} languages`,
);
