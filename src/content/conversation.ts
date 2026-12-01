// Script of the homepage "conversation playback": one A1 café exchange that walks through the
// seven method steps. French lines are the lesson content; glosses follow the website language.
type L = { en: string; fr: string; ar: string };

export type ConversationStage =
  | { kind: 'scene'; place: L; line: string; speaker: L; gloss: L }
  | { kind: 'rule'; rule: string; gloss: L }
  | { kind: 'build'; words: string[]; distractors: string[] }
  | { kind: 'speak'; line: string }
  | { kind: 'correct'; wrong: string; right: string; why: L }
  | { kind: 'review'; card: string; when: L }
  | { kind: 'master'; score: number; label: L };

export const conversation: ConversationStage[] = [
  {
    kind: 'scene',
    place: { en: 'Café de la Gare · 9:00', fr: 'Café de la Gare · 9 h', ar: 'مقهى المحطة · 9:00' },
    speaker: { en: 'The waiter', fr: 'Le serveur', ar: 'النادل' },
    line: 'Bonjour ! Qu’est-ce que je vous sers ?',
    gloss: { en: 'Hello! What can I get you?', fr: 'Accueil classique au café.', ar: 'مرحبًا! ماذا أقدّم لك؟' },
  },
  {
    kind: 'rule',
    rule: 'Je voudrais + nom',
    gloss: { en: '“I would like…” — the polite way to order.', fr: 'La façon polie de commander.', ar: '«أودّ…» — الطريقة المهذبة للطلب.' },
  },
  { kind: 'build', words: ['Je', 'voudrais', 'un', 'café,', 's’il', 'vous', 'plaît.'], distractors: ['veux', 'une'] },
  { kind: 'speak', line: 'Je voudrais un café, s’il vous plaît.' },
  {
    kind: 'correct',
    wrong: 'Je veux un café.',
    right: 'Je voudrais un café.',
    why: { en: '“Je veux” is correct French, but it sounds abrupt to a waiter.', fr: '« Je veux » est correct, mais sonne brusque face à un serveur.', ar: '«Je veux» صحيحة لغويًا، لكنها تبدو فظّة مع النادل.' },
  },
  { kind: 'review', card: 'Je voudrais…', when: { en: 'Comes back in 2 days', fr: 'Revient dans 2 jours', ar: 'تعود بعد يومين' } },
  { kind: 'master', score: 86, label: { en: 'Lesson mastered', fr: 'Leçon maîtrisée', ar: 'الدرس متقَن' } },
];
