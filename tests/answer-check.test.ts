import { describe, expect, it } from 'vitest';

import { demoExercises } from '@/content/demo';
import { checkAnswer, normalize } from '@/lib/answer-check';

const ex = (id: string) => demoExercises.find((e) => e.id === id)!;

describe('normalize', () => {
  it('expands English contractions and strips punctuation', () => {
    expect(normalize("She's reading a book!", 'en')).toBe('she is reading a book');
  });
  it('separates French elisions and unifies apostrophes', () => {
    expect(normalize('L’étudiante lit.', 'fr')).toBe("l' étudiante lit");
  });
});

describe('checkAnswer — English', () => {
  const read = ex('en-read');
  it('accepts every model answer exactly', () => {
    for (const a of read.answers) expect(checkAnswer(a, read).kind).toBe('correct');
  });
  it('accepts contractions as correct', () => {
    expect(checkAnswer("She's reading a book", read).kind).toBe('correct');
  });
  it('accepts a different subject with the right form and key word', () => {
    expect(checkAnswer('My sister is reading a book', read).kind).toBe('acceptable');
  });
  it('detects the right verb in the wrong form', () => {
    expect(checkAnswer('She reads a book', read).kind).toBe('wrongForm');
  });
  it('detects a missing target verb', () => {
    expect(checkAnswer('She is holding a book', read).kind).toBe('missingVerb');
  });
  it('reports missing key words', () => {
    const r = checkAnswer('She is reading a newspaper', read);
    expect(r).toEqual({ kind: 'missingWords', words: ['book'] });
  });
  it('asks for a full sentence', () => {
    expect(checkAnswer('reading', read).kind).toBe('tooShort');
    expect(checkAnswer('   ', read).kind).toBe('empty');
  });
  it('accepts any word of a keyword group', () => {
    expect(checkAnswer('The kids are playing soccer', ex('en-play')).kind).toBe('acceptable');
  });
  it('catches irregular past mistakes', () => {
    expect(checkAnswer('She writed a letter', ex('en-write')).kind).toBe('wrongForm');
  });
});

describe('checkAnswer — French', () => {
  it('accepts model answers and accent-less variants', () => {
    const boire = ex('fr-boire');
    expect(checkAnswer('Elle boit un café.', boire).kind).toBe('correct');
    expect(checkAnswer('Elle boit un cafe', boire).kind).toBe('acceptable');
  });
  it('flags a missing past participle agreement', () => {
    expect(checkAnswer('Elle est allé au cinéma', ex('fr-aller')).kind).toBe('wrongForm');
    expect(checkAnswer('Elle est allée au cinéma', ex('fr-aller')).kind).toBe('correct');
  });
  it('flags the wrong person', () => {
    expect(checkAnswer('Les enfants joue au football', ex('fr-jouer')).kind).toBe('wrongForm');
  });
});

describe('demo content', () => {
  it('every exercise accepts its own model answers', () => {
    for (const e of demoExercises) for (const a of e.answers) expect(checkAnswer(a, e).kind, `${e.id}: ${a}`).toBe('correct');
  });
  it('model answers contain a correct verb form', () => {
    for (const e of demoExercises) {
      const n = normalize(e.answers[0], e.lang);
      expect(e.forms.some((f) => n.includes(normalize(f, e.lang))), e.id).toBe(true);
    }
  });
});
