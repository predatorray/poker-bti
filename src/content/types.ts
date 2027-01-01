// Shapes of the JSON that scripts/build-content.js writes to generated/.

export type WidgetName = 'hand-rankings' | 'starting-hand-chart' | 'table-map';

export type Inline =
  | string
  | { t: 'b' | 'i'; c: Inline[] }
  | { t: 'a'; href: string; c: Inline[] }
  | { t: 'cards'; cards: string[] };

export type Block =
  | { t: 'h2' | 'h3'; id: string; c: Inline[] }
  | { t: 'p'; c: Inline[] }
  | { t: 'ul' | 'ol'; items: Inline[][] }
  | { t: 'table'; head: Inline[][]; rows: Inline[][][] }
  | { t: 'note'; c: Inline[][] }
  | { t: 'widget'; name: WidgetName };

export type GuideCategory = 'basics' | 'strategy' | 'mindset';

export interface GuideSummary {
  slug: string;
  category: GuideCategory;
  title: string;
  seoTitle: string;
  description: string;
  minutes: number;
  updated: string;
}

export interface Source {
  name: string;
  url: string;
}

export interface VideoSummary {
  slug: string;
  youtube: string;
  channel: string;
  /** When it went up on YouTube, if known. */
  uploaded?: string;
  updated: string;
  year: number;
  event: string;
  pot?: string;
  title: string;
  seoTitle: string;
  description: string;
  players: { name: string; cards: string[]; won: boolean }[];
  board: string[];
  source: Source;
}

export interface NewsSummary {
  id: string;
  date: string;
  title: string;
}

/** What every page may need: bundled with the app. */
export interface ContentIndex {
  guides: GuideSummary[];
  videos: VideoSummary[];
  latestNews: NewsSummary[];
  glossaryCount: number;
}

// The rest is one file per page, fetched on demand.

export interface GuideBody {
  blocks: Block[];
}

export interface VideoBody {
  story: Block[];
  lesson: Block[];
}

export interface NewsItem extends NewsSummary {
  body: Block[];
  sources: Source[];
}

export interface GlossaryGroup {
  id: string;
  name: string;
  terms: { id: string; term: string; other: string; def: Inline[] }[];
}

export interface CommunityGroup {
  id: string;
  name: string;
  intro: Inline[];
  items: { name: string; url?: string; note: Inline[] }[];
}
