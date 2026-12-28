// The shapes the content follows. Words are plain strings; rich text mixes them with links,
// bold, inline code and small print. There is no HTML anywhere in the content.

export type Link = { label: Rich; href: string };
export type Inline = string | Link | { strong: Rich } | { code: string } | { small: Rich };
export type Rich = Inline | Inline[];

/** the top of a page: an optional line above the title, the title (h1), then blocks; `id` lets a
 *  link point at it (eg an old address that now lands on this page) */
export type Hero = { id?: string; eyebrow?: string; title: string; blocks: Block[] };

/** a section of a page; `nav` is its short name in the page's "On this page" links (left out: not listed there) */
export type Section = { id: string; nav?: string; title: string; blocks: Block[] };

export type TextStyle = "lead" | "small" | "muted" | "small muted";

/** one piece of a section, in reading order */
export type Block =
  | { p: Rich; style?: TextStyle }
  | { h2: string; id: string }
  | { h3: string; id: string }
  | { list: Rich[]; ordered?: boolean }
  | { note: Rich }
  | { codeBlock: string }
  | { actions: Action[] }
  | { stats: Stat[]; label: string; live?: boolean }
  | { screenshot: Screenshot }
  | { screenshots: Screenshot[] }
  | { table: Table }
  | { chart: Chart }
  | { cards: Card[] }
  | { timeline: Milestone[] }
  | { reviews: Review[] }
  | { languages: Language[]; label: string }
  | { questions: Question[] };

/** a big link button; `badge` is a small count inside it */
export type Action = { label: string; href: string; primary?: boolean; badge?: { text: string; title: string } };

/** a key number; `value` counts up when it comes into view */
export type Stat = { value: string; label: Rich };

/** a screenshot with its size; `narrow` is a version for phones */
export type Screenshot = {
  src: string; width: number; height: number; alt: string; caption: Rich;
  narrow?: { src: string; width: number; height: number };
};

/** the first cell of each row is its heading; `num` columns are numbers, aligned right */
export type Table = { id: string; caption: string; note?: Rich; columns: Column[]; rows: Row[] };
export type Column = string | { label: string; num: true };
export type Row = Rich[] | { highlight: Rich[] };

/** a bar chart: one bar per row, or two (`series`) to compare. Bars are drawn against 0 to `max`. */
export type Chart = BarChart | PairChart;
type ChartText = { id: string; title: string; note: string; label: string; max: number };
export type BarChart = ChartText & { bars: { name: string; value: string; ours?: boolean }[] };
export type PairChart = ChartText & {
  series: [Series, Series];
  rows: { name: string; values: [string, string] }[];
};
export type Series = { name: string; label: string; ours?: boolean };

export type Card = { title: string; items: Rich[] };
export type Milestone = { title: string; text: Rich };
export type Review = { stars: number; summary: string; text: string; author: string; distro: string; version: string; date: string };

/** how far along a language is: finished training, being trained, still to be trained, or stopped for now */
export type LanguageState = "ready" | "training" | "next" | "waiting";
/** a language NowCaption is learning: its `status` in words (`state` picks how it looks), when it's
 *  `expected` to be ready ("mid-December"), the link to `ask` for it first, how many people already have (`asked`), and
 *  `working` once work on it starts */
export type Language = {
  name: string; state: LanguageState; status: string; expected?: string; ask?: Link; asked?: string; working?: string;
  /** a short note on what it starts from or needs (languages page only) */
  note?: string;
};

/** a question and its answer; `schema: false` leaves it out of the FAQ data for search engines */
export type Question = { id: string; question: string; answer: Rich; schema?: false };
