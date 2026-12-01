// Structured content formats for articles. Plain TypeScript data (no Markdown parsing at build
// time), so every article is type-checked and statically rendered.
//
// Inline formatting allowed inside any `text` / list item / table cell string:
//   **bold**   *italic*   `code`   [link text](/en/resources/listening)  (internal links: no locale
//   prefix needed — write "/resources/listening" and the locale is added automatically)

export type BlogCategory =
  | 'english-learning'
  | 'french-learning'
  | 'grammar'
  | 'vocabulary'
  | 'pronunciation'
  | 'speaking'
  | 'strategies'
  | 'academic'
  | 'scientific'
  | 'updates';

export type Block =
  | { type: 'h2'; id: string; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  /** A highlighted practical tip. */
  | { type: 'tip'; title?: string; text: string }
  /** Example sentences, optionally with a translation or comment. */
  | { type: 'examples'; items: { text: string; note?: string }[] }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'quote'; text: string };

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: BlogCategory;
  /** Byline. Use the team name; never invent a person or credentials. */
  author: string;
  /** ISO dates. */
  published: string;
  updated: string;
  /** Which product the call to action at the end points to. */
  cta: 'french' | 'english' | 'resources';
  /** Show a table of contents built from the h2 blocks. */
  toc: boolean;
  related: string[];
  keywords: string[];
  body: Block[];
};
