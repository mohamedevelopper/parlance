// COPIED from the PARLANCE mobile app: Parlence-App/src/verbs/conjugate.ts (and the tense list
// from src/verbs/library.ts). Only the imports were adjusted. Keep this file in sync with the app:
// the verb data it reads (public/data/french-verbs.json) is a copy of content/verbs/verbs.json.
import { normalize } from './normalize';

// French conjugation engine. Regular verbs are built by rule (with the usual
// spelling changes); irregular verbs carry their forms as data in
// content/verbs/verbs.json. Every verb in the library is covered by tests
// against hand-written expected forms (see __tests__/conjugate.test.ts).

export const TENSES = ['present', 'passeCompose', 'imparfait', 'plusQueParfait', 'futur', 'futurAnterieur', 'conditionnel', 'conditionnelPasse', 'subjonctif', 'subjonctifPasse', 'imperatif'] as const;
export type Tense = (typeof TENSES)[number];

export const TENSE_LABEL: Record<Tense, string> = {
  present: 'Présent',
  passeCompose: 'Passé composé',
  imparfait: 'Imparfait',
  plusQueParfait: 'Plus-que-parfait',
  futur: 'Futur simple',
  futurAnterieur: 'Futur antérieur',
  conditionnel: 'Conditionnel présent',
  conditionnelPasse: 'Conditionnel passé',
  subjonctif: 'Subjonctif présent',
  subjonctifPasse: 'Subjonctif passé',
  imperatif: 'Impératif',
};

/** Six persons: je, tu, il/elle, nous, vous, ils/elles. */
export const SUBJECTS = ['je', 'tu', 'il', 'nous', 'vous', 'ils'] as const;
export const SUBJECT_LABEL = ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles'] as const;

export type Irregular = {
  present?: string[];
  imparfaitStem?: string;
  futurStem?: string;
  subjonctif?: string[];
  /** tu, nous, vous — or null when the verb has no imperative in use. */
  imperatif?: string[] | null;
  /** Only when it is not the imparfait stem + -ant (ayant, sachant). */
  participePresent?: string;
};

export type Verb = {
  /** Infinitive as listed, e.g. "parler" or "se lever". */
  inf: string;
  en: string;
  level: string;
  /** Past participle (masculine singular). */
  pp: string;
  aux?: 'être';
  /** Used with « il » only (il faut, il pleut). The other persons are not shown or asked. */
  impersonal?: boolean;
  irregular?: Irregular;
  /** Short usage note: construction, preposition. */
  construction?: string;
  example: { fr: string; en: string };
};

const VOWEL = /^[aeiouyhâàéèêëîïôöûùœ]/i;
const MUTE = ['e', 'es', 'e', 'ent'];
const isMute = (ending: string) => MUTE.includes(ending);

export const isPronominal = (v: Verb) => /^(se |s')/.test(v.inf);
export const isImpersonal = (v: Verb) => !!v.impersonal;
/** The persons a verb is used in: all six, or the third singular for impersonal verbs. */
export const personsOf = (v: Verb): number[] => (v.impersonal ? [2] : [0, 1, 2, 3, 4, 5]);
export const baseInfinitive = (v: Verb) => v.inf.replace(/^(se |s')/, '');
const usesEtre = (v: Verb) => v.aux === 'être' || isPronominal(v);

// Verbs in -eler / -eter that double the consonant (the others take è).
const DOUBLING = ['appeler', 'rappeler', 'jeter', 'rejeter', 'projeter', 'épeler', 'renouveler'];

/** g and c keep their soft sound before a and o: mangeons, commençons. */
function soften(stem: string, ending: string): string {
  if (!/^[aoâ]/.test(ending)) return stem + ending;
  if (stem.endsWith('g')) return stem + 'e' + ending;
  if (stem.endsWith('c')) return stem.slice(0, -1) + 'ç' + ending;
  return stem + ending;
}

/** Stem of a regular -er verb before a mute ending: achète, appelle, préfère, nettoie. */
// Verbs in -ayer have two correct spellings: je paie and je paye. `plainSpelling`
// switches to the second one while conjugateVariant runs.
let plainSpelling = false;

function muteStem(inf: string): string {
  const stem = inf.slice(0, -2);
  if (plainSpelling && stem.endsWith('ay')) return stem;
  if (DOUBLING.includes(inf)) return stem + stem.slice(-1);
  if (/(oy|uy|ay)$/.test(stem)) return stem.slice(0, -1) + 'i';
  // e or é + one consonant (or consonant + l/r) + er: lever → lèv, préférer → préfèr,
  // régler → règl. Not before two full consonants: chercher, rester, présenter.
  // ch, gn, gu and qu count as one consonant: sécher → sèch, régner → règn.
  // x sounds like two consonants, so the vowel before it does not change: vexer → je vexe.
  const m = stem.match(/^(.*)[eé](ch|gn|gu|qu|[^aeiouyéèêëx]|[^aeiouyéèêëlr][lr])$/);
  if (m) return m[1] + 'è' + m[2];
  return stem;
}

type Kind = 'er' | 'ir2' | 're' | 'irregular';

function kindOf(v: Verb): Kind {
  const inf = baseInfinitive(v);
  if (v.irregular?.present) return 'irregular';
  if (inf.endsWith('er')) return 'er';
  if (inf.endsWith('ir')) return 'ir2';
  if (inf.endsWith('re')) return 're';
  throw new Error(`Cannot conjugate ${v.inf}: add its forms to verbs.json`);
}

function present(v: Verb): string[] {
  const inf = baseInfinitive(v);
  switch (kindOf(v)) {
    case 'irregular':
      return v.irregular!.present!;
    case 'er': {
      const stem = inf.slice(0, -2);
      const mute = muteStem(inf);
      return ['e', 'es', 'e', 'ons', 'ez', 'ent'].map((e) => (isMute(e) ? mute + e : soften(stem, e)));
    }
    case 'ir2': {
      const stem = inf.slice(0, -2);
      return ['is', 'is', 'it', 'issons', 'issez', 'issent'].map((e) => stem + e);
    }
    case 're': {
      const stem = inf.slice(0, -2);
      return ['s', 's', '', 'ons', 'ez', 'ent'].map((e) => stem + e);
    }
  }
}

function imparfaitStem(v: Verb): string {
  return v.irregular?.imparfaitStem ?? present(v)[3].replace(/ons$/, '');
}

function imparfait(v: Verb): string[] {
  // The stem comes from "nous" (mange-ons, commenç-ons): put back the plain
  // consonant before softening for each ending.
  const stem = imparfaitStem(v).replace(/ge$/, 'g').replace(/ç$/, 'c');
  return ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'].map((e) => soften(stem, e));
}

function futurStem(v: Verb): string {
  if (v.irregular?.futurStem) return v.irregular.futurStem;
  const inf = baseInfinitive(v);
  if (kindOf(v) === 'er') {
    const mute = muteStem(inf);
    // préférer keeps é in the future (traditional spelling): préférerai.
    const keepsAcute = /é(ch|gn|gu|qu|[^aeiouyéèêë]+)er$/.test(inf);
    return (keepsAcute ? inf.slice(0, -2) : mute) + 'er';
  }
  return inf.endsWith('e') ? inf.slice(0, -1) : inf;
}

const futur = (v: Verb) => ['ai', 'as', 'a', 'ons', 'ez', 'ont'].map((e) => futurStem(v) + e);
const conditionnel = (v: Verb) => ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'].map((e) => futurStem(v) + e);

function subjonctif(v: Verb): string[] {
  if (v.irregular?.subjonctif) return v.irregular.subjonctif;
  const p = present(v);
  const strong = p[5].replace(/ent$/, '');
  const weak = imparfaitStem(v).replace(/ge$/, 'g').replace(/ç$/, 'c');
  return [strong + 'e', strong + 'es', strong + 'e', weak + 'ions', weak + 'iez', strong + 'ent'];
}

/** tu, nous, vous. Null when the verb has no imperative in use (pouvoir, devoir). */
function imperatifForms(v: Verb): string[] | null {
  if (v.impersonal) return null;
  if (v.irregular && 'imperatif' in v.irregular) return v.irregular.imperatif ?? null;
  const p = present(v);
  // -er verbs, aller and verbs like ouvrir drop the final s of "tu": parle, va, ouvre.
  const tu = /(es|as)$/.test(p[1]) ? p[1].slice(0, -1) : p[1];
  return [tu, p[3], p[4]];
}

// The two auxiliaries, conjugated by the same engine for the compound tenses.
const blank = { en: '', level: 'A1', example: { fr: '', en: '' } };
const ETRE_VERB: Verb = {
  ...blank,
  inf: 'être',
  pp: 'été',
  irregular: {
    present: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'],
    imparfaitStem: 'ét',
    futurStem: 'ser',
    subjonctif: ['sois', 'sois', 'soit', 'soyons', 'soyez', 'soient'],
  },
};
const AVOIR_VERB: Verb = {
  ...blank,
  inf: 'avoir',
  pp: 'eu',
  irregular: {
    present: ['ai', 'as', 'a', 'avons', 'avez', 'ont'],
    futurStem: 'aur',
    subjonctif: ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient'],
  },
};

/** Each compound tense is the auxiliary in a simple tense + the past participle. */
const COMPOUND: Partial<Record<Tense, 'present' | 'imparfait' | 'futur' | 'conditionnel' | 'subjonctif'>> = {
  passeCompose: 'present',
  plusQueParfait: 'imparfait',
  futurAnterieur: 'futur',
  conditionnelPasse: 'conditionnel',
  subjonctifPasse: 'subjonctif',
};
export const isCompound = (tense: Tense) => tense in COMPOUND;
/** Agreement marks with être: the learner picks what fits the subject. */
const AGREEMENT = ['(e)', '(e)', '(e)', '(e)s', '(e)(s)', '(e)s'];

const REFLEXIVE = ['me', 'te', 'se', 'nous', 'vous', 'se'];
function reflexive(person: number, next: string): string {
  const pron = REFLEXIVE[person];
  return person !== 3 && person !== 4 && VOWEL.test(next) ? pron.slice(0, -1) + "'" : pron + ' ';
}

/**
 * The six forms of a tense without subject pronoun (three for the imperative).
 * Pronominal verbs include their reflexive pronoun.
 */
export function conjugate(v: Verb, tense: Tense): string[] {
  const pronominal = isPronominal(v);
  if (tense === 'imperatif') {
    const forms = imperatifForms(v);
    if (!forms) return [];
    return pronominal ? forms.map((f, i) => `${f}-${['toi', 'nous', 'vous'][i]}`) : forms;
  }
  const simple = { present, imparfait, futur, conditionnel, subjonctif };
  const auxTense = COMPOUND[tense];
  if (auxTense) {
    const etre = usesEtre(v);
    return simple[auxTense](etre ? ETRE_VERB : AVOIR_VERB).map((aux, i) => {
      const body = `${aux} ${v.pp}${etre ? AGREEMENT[i] : ''}`;
      return pronominal ? reflexive(i, aux) + body : body;
    });
  }
  const forms = simple[tense as keyof typeof simple](v);
  return pronominal ? forms.map((f, i) => reflexive(i, f) + f) : forms;
}

/**
 * The second correct spelling of a tense, when there is one (verbs in -ayer:
 * je paye, je payerai). Null for every other verb and for compound tenses.
 */
export function conjugateVariant(v: Verb, tense: Tense): string[] | null {
  if (!baseInfinitive(v).endsWith('ayer') || isCompound(tense)) return null;
  plainSpelling = true;
  try {
    const forms = conjugate(v, tense);
    return forms;
  } finally {
    plainSpelling = false;
  }
}

/** Participe présent: "parlant", "finissant", "ayant", "se levant". */
export function participePresent(v: Verb): string {
  const stem = imparfaitStem(v).replace(/ge$/, 'g').replace(/ç$/, 'c');
  const form = v.irregular?.participePresent ?? soften(stem, 'ant');
  return isPronominal(v) ? `se ${form}`.replace(/^se (?=[aeiouyhâàéèêëîïôöûùœ])/i, "s'") : form;
}

/** Gérondif: "en parlant", "en se levant". */
export const gerondif = (v: Verb) => `en ${participePresent(v)}`;

/** Adds the subject pronoun, with elision: "j'aime", "je me lève", "il parle". */
export function withSubject(form: string, person: number, feminine = false): string {
  const subject = feminine && person === 2 ? 'elle' : feminine && person === 5 ? 'elles' : SUBJECTS[person];
  if (person === 0 && VOWEL.test(form)) return `j'${form}`;
  return `${subject} ${form}`;
}

/** "que je parle", "qu'il parle" — the subjunctive is always shown after "que". */
export function withQue(phrase: string): string {
  return VOWEL.test(phrase) ? `qu'${phrase}` : `que ${phrase}`;
}

/**
 * Every spelling a learner may type for a form: "allé(e)(s)" accepts
 * allé, allée, allés, allées.
 */
export function acceptedForms(form: string): string[] {
  let out = [''];
  for (const part of form.split(/(\([^)]*\))/).filter(Boolean)) {
    const optional = part.startsWith('(');
    const text = optional ? part.slice(1, -1) : part;
    out = optional ? out.flatMap((o) => [o, o + text]) : out.map((o) => o + text);
  }
  return [...new Set(out)];
}

/** Text for the speech voice: agreement marks are not spoken. */
export function speakable(text: string): string {
  return text.replace(/\([^)]*\)/g, '').replace(/\s*\/\s*/g, ', ');
}

const LEADING_SUBJECT = /^(que |qu')?(je |j'|tu |il |elle |on |nous |vous |ils |elles )/;

/** A typed answer may be the form alone or with its subject: "parle", "je parle", "que je parle". */
export function matchesForm(typed: string, form: string, variant?: string): boolean {
  const given = normalize(typed);
  if (!given) return false;
  const stripped = given.replace(LEADING_SUBJECT, '');
  return [form, ...(variant ? [variant] : [])]
    .flatMap(acceptedForms)
    .map(normalize)
    .some((f) => f === given || f === stripped);
}

// From src/verbs/library.ts: the shape of verbs.json.
export type VerbsFile = { version: number; verbs: Verb[] };
