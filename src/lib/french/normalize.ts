// COPIED from the PARLANCE mobile app: Parlence-App/src/engine/answers.ts (normalize only).
// Keep in sync with the app: any change there must be reported here, and vice versa.

/**
 * Typed answers are compared without case, punctuation or extra spaces.
 * Accents are kept: in French they change the word ("a" / "à", "ou" / "où").
 * The ligatures œ and æ equal their two-letter spellings.
 */
export function normalize(s: string): string {
  return (
    s
      .toLowerCase()
      // Ligatures are hard to type on a phone: "soeur" is accepted for "sœur".
      .replace(/œ/g, 'oe')
      .replace(/æ/g, 'ae')
      // "16h" and "16 h" are the same time.
      .replace(/(\d)\s*h\s*(?![a-zà-ÿ])/g, '$1 h ')
      .replace(/[’‘`]/g, "'")
      .replace(/[.,!?;:«»"“”…()]/g, ' ')
      .replace(/\s[–—-]\s/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  );
}
