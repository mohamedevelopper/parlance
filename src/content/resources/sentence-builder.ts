// Sentences for the word-order exercise. Words are split on spaces; punctuation stays attached
// to its word (French « ? » and « ! » are joined to the word before them by the tool).
// Sentences are chosen so that only one order is correct with these tiles; `alt` lists any
// other accepted order.

export type BuilderSentence = {
  id: string;
  level: 'A1' | 'A2' | 'B1';
  text: string;
  alt?: string[];
};

export const builderSentences: Record<'en' | 'fr', BuilderSentence[]> = {
  en: [
    { id: 'en1', level: 'A1', text: 'My sister lives in London.' },
    { id: 'en2', level: 'A1', text: 'We have breakfast at seven.' },
    { id: 'en3', level: 'A1', text: 'Is there a bank near here?' },
    { id: 'en4', level: 'A1', text: 'I don’t like coffee very much.' },
    { id: 'en5', level: 'A1', text: 'Where do your parents work?' },
    { id: 'en6', level: 'A2', text: 'She has never been to Japan.' },
    { id: 'en7', level: 'A2', text: 'They were watching TV when I arrived.' },
    { id: 'en8', level: 'A2', text: 'How long have you lived here?' },
    {
      id: 'en9',
      level: 'A2',
      text: 'I’m going to visit my grandparents tomorrow.',
    },
    { id: 'en10', level: 'A2', text: 'The museum is closed on Mondays.' },
    {
      id: 'en11',
      level: 'A2',
      text: 'Could you tell me the way to the station?',
    },
    { id: 'en12', level: 'B1', text: 'If it rains, we will stay at home.' },
    {
      id: 'en13',
      level: 'B1',
      text: 'I have been waiting for twenty minutes.',
    },
    { id: 'en14', level: 'B1', text: 'She asked me where I lived.' },
    { id: 'en15', level: 'B1', text: 'This is the book I told you about.' },
    { id: 'en16', level: 'B1', text: 'You should have called me earlier.' },
    {
      id: 'en17',
      level: 'B1',
      text: 'The bridge was built in the nineteenth century.',
    },
  ],
  fr: [
    { id: 'fr1', level: 'A1', text: 'Je m’appelle Sara et j’ai vingt ans.' },
    { id: 'fr2', level: 'A1', text: 'Nous habitons dans une petite maison.' },
    { id: 'fr3', level: 'A1', text: 'Est-ce que tu aimes le chocolat ?' },
    { id: 'fr4', level: 'A1', text: 'Il y a un café en face de la gare.' },
    { id: 'fr5', level: 'A1', text: 'Je ne mange pas de viande.' },
    { id: 'fr6', level: 'A2', text: 'Hier, nous sommes allés au cinéma.' },
    { id: 'fr7', level: 'A2', text: 'Elle s’est levée très tôt ce matin.' },
    { id: 'fr8', level: 'A2', text: 'Quand j’étais petit, j’habitais à Lyon.' },
    { id: 'fr9', level: 'A2', text: 'Je vais te montrer mes photos.' },
    { id: 'fr10', level: 'A2', text: 'Ma sœur est plus grande que moi.' },
    { id: 'fr11', level: 'A2', text: 'Vous pouvez parler plus lentement ?' },
    {
      id: 'fr12',
      level: 'B1',
      text: 'Si j’avais le temps, je voyagerais plus.',
    },
    {
      id: 'fr13',
      level: 'B1',
      text: 'Il faut que tu finisses ce travail avant lundi.',
    },
    {
      id: 'fr14',
      level: 'B1',
      text: 'Le film dont je t’ai parlé passe ce soir.',
    },
    { id: 'fr15', level: 'B1', text: 'Je lui ai donné les clés hier soir.' },
    {
      id: 'fr16',
      level: 'B1',
      text: 'Nous attendons le bus depuis une demi-heure.',
    },
  ],
};
