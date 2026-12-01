// Sentences for the listening (dictation) exercise. No digits, so that the typed answer can be
// compared word by word.

export type ListeningSentence = {
  id: string;
  level: 'A1' | 'A2' | 'B1';
  text: string;
};

export const listeningSentences: Record<'en' | 'fr', ListeningSentence[]> = {
  en: [
    {
      id: 'en1',
      level: 'A1',
      text: 'I live in a small flat near the station.',
    },
    { id: 'en2', level: 'A1', text: 'What time does the shop open?' },
    { id: 'en3', level: 'A1', text: 'My brother is a teacher.' },
    { id: 'en4', level: 'A1', text: 'Can I have a glass of water, please?' },
    { id: 'en5', level: 'A2', text: 'We went to the beach last weekend.' },
    { id: 'en6', level: 'A2', text: 'She is cooking dinner for her friends.' },
    { id: 'en7', level: 'A2', text: 'I have never eaten sushi.' },
    { id: 'en8', level: 'A2', text: 'The weather was terrible yesterday.' },
    { id: 'en9', level: 'A2', text: 'How often do you go to the gym?' },
    { id: 'en10', level: 'A2', text: 'Could you speak more slowly, please?' },
    {
      id: 'en11',
      level: 'B1',
      text: 'If I had more time, I would learn the piano.',
    },
    {
      id: 'en12',
      level: 'B1',
      text: 'He has been working here since January.',
    },
    {
      id: 'en13',
      level: 'B1',
      text: 'The meeting has been moved to Thursday afternoon.',
    },
    { id: 'en14', level: 'B1', text: 'I’m not sure whether she will come.' },
    { id: 'en15', level: 'B1', text: 'They had already left when we arrived.' },
    { id: 'en16', level: 'B1', text: 'You don’t need to bring anything.' },
  ],
  fr: [
    {
      id: 'fr1',
      level: 'A1',
      text: 'J’habite dans un petit appartement près de la gare.',
    },
    { id: 'fr2', level: 'A1', text: 'À quelle heure ouvre la boulangerie ?' },
    { id: 'fr3', level: 'A1', text: 'Mon frère est professeur.' },
    {
      id: 'fr4',
      level: 'A1',
      text: 'Je voudrais un verre d’eau, s’il vous plaît.',
    },
    {
      id: 'fr5',
      level: 'A2',
      text: 'Nous sommes allés à la plage le week-end dernier.',
    },
    { id: 'fr6', level: 'A2', text: 'Elle prépare le dîner pour ses amis.' },
    { id: 'fr7', level: 'A2', text: 'Je n’ai jamais mangé d’escargots.' },
    { id: 'fr8', level: 'A2', text: 'Il a fait très froid hier.' },
    { id: 'fr9', level: 'A2', text: 'Tu vas souvent à la salle de sport ?' },
    {
      id: 'fr10',
      level: 'A2',
      text: 'Pouvez-vous parler plus lentement, s’il vous plaît ?',
    },
    {
      id: 'fr11',
      level: 'B1',
      text: 'Si j’avais plus de temps, j’apprendrais le piano.',
    },
    { id: 'fr12', level: 'B1', text: 'Il travaille ici depuis janvier.' },
    {
      id: 'fr13',
      level: 'B1',
      text: 'La réunion a été déplacée à jeudi après-midi.',
    },
    { id: 'fr14', level: 'B1', text: 'Je ne suis pas sûr qu’elle vienne.' },
    {
      id: 'fr15',
      level: 'B1',
      text: 'Ils étaient déjà partis quand nous sommes arrivés.',
    },
    {
      id: 'fr16',
      level: 'B1',
      text: 'Ce n’est pas la peine d’apporter quelque chose.',
    },
  ],
};
