import type { Article } from '@/types/content';

export const article: Article = {
  slug: 'learn-french-conjugation-naturally',
  title: 'How to Learn French Conjugation Naturally',
  description:
    "Learn French verbs without endless tables: start with high-frequency verbs, spot sound patterns, learn forms in real sentences and review them on a schedule.",
  category: 'french-learning',
  author: 'PARLANCE Team',
  published: '2026-11-30',
  updated: '2026-11-30',
  cta: 'french',
  toc: true,
  related: ['improve-french-speaking-skills', 'spaced-repetition-language-learning', 'move-from-a1-to-a2'],
  keywords: [
    'learn French conjugation',
    'French verb conjugation tips',
    'how to memorize French verbs',
    'French irregular verbs',
    'passé composé être or avoir',
  ],
  body: [
    {
      type: 'p',
      text: "French conjugation has a reputation for being overwhelming: dozens of tenses and moods, six persons, and a long list of irregular verbs. Many learners respond by memorising tables, only to find that they still freeze when they need *nous sommes allés* in conversation. There is a more natural way, one that follows how you actually use verbs and takes advantage of an important fact: spoken French is much simpler than written French.",
    },
    { type: 'h2', id: 'hear-before-you-write', text: 'Hear the verbs before you write them' },
    {
      type: 'p',
      text: "Look at the present tense of *parler*: *je parle, tu parles, il parle, ils parlent*. Four different spellings, but they all sound exactly the same: /paʁl/. Only *nous parlons* and *vous parlez* sound different. For regular *-er* verbs, which make up the large majority of French verbs, you really need just **three spoken forms** in the present.",
    },
    {
      type: 'table',
      head: ['Person', 'Written', 'Spoken'],
      rows: [
        ['je / tu / il / elle / on', 'parle / parles / parle', '/paʁl/'],
        ['ils / elles', 'parlent', '/paʁl/ (the -ent is silent)'],
        ['nous', 'parlons', '/paʁlɔ̃/'],
        ['vous', 'parlez', '/paʁle/'],
      ],
    },
    {
      type: 'p',
      text: "This is good news for speaking. Learn the sound first, through listening and repetition, and add spelling as a separate step when you write. In everyday speech, *on* is also very often used instead of *nous* (*On va au cinéma ?*), and it takes the same form as *il*, which reduces the load even further.",
    },
    { type: 'h2', id: 'start-with-frequent-verbs', text: 'Start with the verbs you will use constantly' },
    {
      type: 'p',
      text: "A small group of verbs appears in a huge proportion of everyday French. Most of them are irregular, which is why they deserve your early attention. Learn these first, in the present tense, until they are automatic:",
    },
    {
      type: 'table',
      head: ['Verb', 'je', 'nous', 'ils / elles'],
      rows: [
        ['être (to be)', 'suis', 'sommes', 'sont'],
        ['avoir (to have)', 'ai', 'avons', 'ont'],
        ['aller (to go)', 'vais', 'allons', 'vont'],
        ['faire (to do, make)', 'fais', 'faisons', 'font'],
        ['pouvoir (can)', 'peux', 'pouvons', 'peuvent'],
        ['vouloir (to want)', 'veux', 'voulons', 'veulent'],
        ['devoir (must)', 'dois', 'devons', 'doivent'],
        ['savoir (to know)', 'sais', 'savons', 'savent'],
        ['venir (to come)', 'viens', 'venons', 'viennent'],
        ['prendre (to take)', 'prends', 'prenons', 'prennent'],
      ],
    },
    {
      type: 'p',
      text: "Notice the pattern in *pouvoir, vouloir, devoir, venir* and *prendre*: the stem changes between the *nous* form and the others. These are sometimes called “boot verbs”, because if you draw a line around the forms with the irregular stem in a standard table (*je, tu, il, ils*), the shape looks like a boot. Seeing that pattern turns five separate irregular verbs into one rule.",
    },
    { type: 'h2', id: 'three-tenses-first', text: 'Three tenses cover most conversations' },
    {
      type: 'p',
      text: "You do not need every tense at once. With the present, the *passé composé* and the near future, you can talk about what you do, what you did and what you are going to do.",
    },
    {
      type: 'examples',
      items: [
        { text: 'Je travaille à Lyon.', note: 'present: I work in Lyon' },
        { text: 'J’ai travaillé à Lyon pendant deux ans.', note: 'passé composé: I worked in Lyon for two years' },
        { text: 'Je vais travailler à Lyon l’année prochaine.', note: 'near future: I am going to work in Lyon next year' },
      ],
    },
    {
      type: 'p',
      text: "The near future is especially useful early on: it is simply *aller* in the present plus an infinitive, so once you know *aller*, every verb you know becomes available in the future.",
    },
    { type: 'h3', text: 'Être or avoir in the passé composé?' },
    {
      type: 'p',
      text: "Most verbs use *avoir*. A small group of verbs, mostly describing movement or a change of state, use *être*, and their past participle agrees with the subject. Reflexive verbs (*se lever, s’habiller*) also use *être*.",
    },
    {
      type: 'examples',
      items: [
        { text: 'Elle est arrivée hier soir.', note: 'être + agreement: arrivée' },
        { text: 'Nous sommes partis tôt.', note: 'masculine or mixed plural: partis' },
        { text: 'Je me suis levé(e) à sept heures.', note: 'reflexive verb with être' },
        { text: 'Ils ont mangé au restaurant.', note: 'avoir: no agreement with the subject' },
      ],
    },
    {
      type: 'p',
      text: "Rather than memorising the list in isolation, learn the *être* verbs in short phrases about real events: *je suis allé(e), je suis rentré(e), je suis resté(e), je suis né(e) en…* After a few weeks, the auxiliary will sound right or wrong to you without checking.",
    },
    { type: 'h2', id: 'learn-in-sentences', text: 'Learn forms inside sentences, not tables' },
    {
      type: 'p',
      text: "Tables are useful for reference, but memory works better with meaningful context. Instead of reciting *je fais, tu fais, il fait…*, learn sentences you could actually say:",
    },
    {
      type: 'examples',
      items: [
        { text: 'Qu’est-ce que tu fais ce week-end ?', note: 'What are you doing this weekend?' },
        { text: 'On fait les courses le samedi.', note: 'We do the shopping on Saturdays.' },
        { text: 'Il fait beau aujourd’hui.', note: 'The weather is nice today.' },
        { text: 'Vous faites du sport ?', note: 'Do you do any sport?' },
      ],
    },
    {
      type: 'p',
      text: "Each sentence teaches the form, its pronunciation, a collocation and a real use. That is four things at once instead of one. Dialogues are particularly good for this, because questions and answers naturally switch between *tu*, *vous*, *je* and *nous*.",
    },
    {
      type: 'tip',
      title: 'Personalise the examples',
      text: "Rewrite each model sentence so it is true for you: *On fait les courses le samedi* becomes *Je fais les courses le dimanche matin.* Personal sentences are easier to remember and immediately useful in conversation.",
    },
    { type: 'h2', id: 'review-over-time', text: 'Review verbs over time' },
    {
      type: 'p',
      text: "You will forget new forms quickly unless you meet them again. Rather than drilling a verb for an hour once, review it briefly over several days, with growing gaps between sessions. This spaced approach is far more efficient than cramming. Our article on [spaced repetition](/blog/spaced-repetition-language-learning) explains how to set it up.",
    },
    {
      type: 'p',
      text: "Practise **recall**, not recognition. Cover the French and try to produce the sentence from the English, out loud. When you check, say the correct version again. This kind of active retrieval is what makes forms available when you speak.",
    },
    { type: 'h2', id: 'later-tenses', text: 'Adding tenses later, in a sensible order' },
    {
      type: 'p',
      text: "Once the core is solid, add new tenses and moods one at a time, roughly in this order:",
    },
    {
      type: 'ol',
      items: [
        "**Imparfait**, for descriptions and habits in the past: *Quand j’étais petit, j’habitais à la campagne.* It is very regular: take the *nous* form of the present, remove *-ons*, and add the endings (*-ais, -ais, -ait, -ions, -iez, -aient*). *Être* is the only exception (*j’étais*).",
        "**Futur simple**, for predictions and promises: *Je t’appellerai demain.*",
        "**Conditionnel présent**, for politeness and hypotheses: *Je voudrais un café. Ce serait génial.* It uses the future stem with the imparfait endings.",
        "**Subjonctif présent**, after expressions such as *il faut que* and *je veux que*: *Il faut que tu viennes.*",
      ],
    },
    {
      type: 'p',
      text: "Because the conditional combines the future stem with the imparfait endings, learning tenses in this order lets each one build on the last.",
    },
    { type: 'h2', id: 'common-mistakes', text: 'Common mistakes' },
    {
      type: 'ul',
      items: [
        "**Pronouncing the silent -ent**: *ils parlent* sounds like *il parle*, never /paʁlɑ̃/.",
        "**Using avoir with movement verbs**: *J’ai allé* should be *Je suis allé(e)*.",
        "**Forgetting agreement with être**: *Elles sont venu* should be *Elles sont venues*.",
        "**Confusing *savoir* and *connaître***: *savoir* is for facts and skills (*Je sais nager*), *connaître* for people and places (*Je connais Paris*).",
      ],
    },
    { type: 'h2', id: 'todays-exercise', text: 'Try this today' },
    {
      type: 'ol',
      items: [
        "Choose one verb from the frequent-verbs table above.",
        "Write three true sentences with it: one in the present, one in the *passé composé*, one in the near future.",
        "Check them with our free [French conjugation tool](/resources/french-conjugation).",
        "Say each sentence aloud five times, then again tomorrow and in three days.",
      ],
    },
    {
      type: 'p',
      text: "This sentence-first, review-over-time approach is the one we built into PARLANCE Français, our upcoming French course app, which covers 933 verbs in 11 tenses and moods through dialogues and spaced review. Whatever tools you use, the principle is the same: learn the verbs you need, in sentences you would say, and come back to them before you forget. For a broader overview of French grammar, see our [French grammar resource](/resources/french-grammar).",
    },
  ],
};
