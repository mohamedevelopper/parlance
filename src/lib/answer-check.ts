// Rule-based checking for the interactive demo. Pure functions, unit-tested in tests/.
// It compares the answer with model answers, then looks for the target verb form and the key
// words. It does not understand meaning — the demo says so to the visitor.

export type DemoExercise = {
  id: string;
  lang: 'en' | 'fr';
  /** Pictogram scene key (see components/learning/scene.tsx). */
  scene: string;
  verb: string;
  question: string;
  /** Accepted full answers. The first one is the model answer. */
  answers: string[];
  /** Correct verb forms, as word sequences ("is reading"). */
  forms: string[];
  /** Verb forms that show the right verb in the wrong form ("reads", "est allé"). */
  wrongForms: string[];
  /** Groups of key words: each group needs one of its words. */
  keywords: string[][];
  hint: string;
};

export type CheckResult =
  | { kind: 'empty' }
  | { kind: 'tooShort' }
  | { kind: 'correct' }
  | { kind: 'acceptable' }
  | { kind: 'missingVerb' }
  | { kind: 'wrongForm' }
  | { kind: 'missingWords'; words: string[] };

const CONTRACTIONS: [RegExp, string][] = [
  [/\b(he|she|it|that|there|what|who)'s\b/g, '$1 is'],
  [/\bi'm\b/g, 'i am'],
  [/\b(you|we|they)'re\b/g, '$1 are'],
  [/\b(i|you|we|they)'ve\b/g, '$1 have'],
  [/\b(\w+)n't\b/g, '$1 not'],
];

/** Lower case, unified apostrophes, no punctuation, single spaces. Accents are kept. */
export function normalize(s: string, lang: 'en' | 'fr'): string {
  let t = s.toLowerCase().replace(/[’‘`´]/g, "'").replace(/œ/g, 'oe');
  if (lang === 'en') for (const [re, rep] of CONTRACTIONS) t = t.replace(re, rep);
  // French elisions become separate words: "l'étudiante" → "l' étudiante".
  if (lang === 'fr') t = t.replace(/\b([ldjmtsnc]|qu|jusqu|lorsqu|puisqu)'/g, "$1' ");
  return t
    .replace(/[^\p{L}\p{N}' -]/gu, ' ')
    .replace(/-/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const stripAccents = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '');

const tokens = (s: string) => s.split(' ').filter(Boolean);

/** True when the word sequence `needle` appears in `hay` as whole words. */
function hasSequence(hay: string[], needle: string[]): boolean {
  if (!needle.length) return false;
  for (let i = 0; i + needle.length <= hay.length; i++) {
    if (needle.every((w, j) => hay[i + j] === w)) return true;
  }
  return false;
}

export function checkAnswer(input: string, ex: DemoExercise): CheckResult {
  const n = normalize(input, ex.lang);
  if (!n) return { kind: 'empty' };
  const loose = stripAccents(n);
  const answers = ex.answers.map((a) => normalize(a, ex.lang));
  // Model answers first: some are short full sentences (« Elle lit. »).
  if (answers.includes(n)) return { kind: 'correct' };
  // Same sentence except for accents: accepted, the model answer is shown with its accents.
  if (answers.some((a) => stripAccents(a) === loose)) return { kind: 'acceptable' };
  if (tokens(n).length < 3) return { kind: 'tooShort' };

  const looseWords = tokens(loose);
  const seq = (phrase: string) => tokens(stripAccents(normalize(phrase, ex.lang)));
  const hasForm = ex.forms.some((f) => hasSequence(looseWords, seq(f)));
  if (!hasForm) {
    // Compare wrong forms with accents kept, so "allé" and "allée" stay different.
    const exactWords = tokens(n);
    const wrong = ex.wrongForms.some((f) => hasSequence(exactWords, tokens(normalize(f, ex.lang))));
    return { kind: wrong ? 'wrongForm' : 'missingVerb' };
  }

  const missing = ex.keywords.filter((group) => !group.some((k) => looseWords.includes(stripAccents(normalize(k, ex.lang))))).map((g) => g[0]);
  if (missing.length) return { kind: 'missingWords', words: missing };
  return { kind: 'acceptable' };
}
