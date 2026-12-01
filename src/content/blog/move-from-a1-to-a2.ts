import type { Article } from '@/types/content';

export const article: Article = {
  slug: 'move-from-a1-to-a2',
  title: 'How to Move from A1 to A2 in French',
  description:
    'What changes between A1 and A2 in French: talking about the past, shopping, travel, health, plans and simple emails, plus a realistic weekly study routine.',
  category: 'strategies',
  author: 'PARLANCE Team',
  published: '2026-11-30',
  updated: '2026-11-30',
  cta: 'french',
  toc: true,
  related: [
    'learn-french-conjugation-naturally',
    'spaced-repetition-language-learning',
    'develop-conversational-confidence',
  ],
  keywords: [
    'how to go from a1 to a2 french',
    'a2 french level',
    'french a1 vs a2',
    'passé composé for beginners',
    'french study routine for beginners',
  ],
  body: [
    {
      type: 'p',
      text: "Reaching A1 in French is a real achievement. You can introduce yourself, ask simple questions, understand slow, clear speech about familiar topics and fill in a basic form. But many learners then reach a plateau: they know a lot of individual words and present-tense verbs, yet they cannot tell a friend what they did at the weekend or deal with a small problem in a shop.",
    },
    {
      type: 'p',
      text: "Moving to A2 is less about knowing more words and more about **being able to do more things** with the language. This article explains what changes between the two levels, which grammar actually unlocks those changes, and how to organise a week of study that gets you there.",
    },
    { type: 'h2', id: 'a1-vs-a2', text: 'A1 and A2: what changes in practice' },
    {
      type: 'p',
      text: 'The Common European Framework of Reference (CEFR) describes levels in terms of what learners can do. At A1 you mostly handle immediate, personal needs in the present. At A2 you start dealing with **routine tasks and simple exchanges** about familiar matters, including the past and the near future. You can see full descriptions on our [A1](/levels/a1) and [A2](/levels/a2) pages.',
    },
    {
      type: 'table',
      head: ['Situation', 'Typical at A1', 'Typical at A2'],
      rows: [
        ['Talking about yourself', 'Name, age, nationality, job, where you live', 'Your background, your daily routine, your past experiences'],
        ['Time', 'Mainly the present', 'Past events, habits, and plans'],
        ['Shopping', 'Asking a price, saying what you want', 'Comparing items, asking for another size, returning something'],
        ['Travel', 'Asking where something is', 'Buying tickets, asking about times, handling a delay'],
        ['Health', 'Saying you are tired or ill', 'Describing symptoms at a pharmacy or doctor’s'],
        ['Writing', 'Short notes, forms', 'Simple personal emails and messages'],
      ],
    },
    { type: 'h2', id: 'talking-about-the-past', text: 'Talking about the past' },
    {
      type: 'p',
      text: "This is the biggest single step. At A2 you are expected to describe what happened: last weekend, your last holiday, your day yesterday. In French, that mainly means the **passé composé**, formed with *avoir* or *être* plus a past participle.",
    },
    {
      type: 'examples',
      items: [
        { text: "Samedi, j'ai fait les courses.", note: 'On Saturday, I did the shopping. (avoir + fait)' },
        { text: 'Nous avons mangé au restaurant.', note: 'We ate at a restaurant.' },
        { text: 'Je suis allé(e) au cinéma avec Léa.', note: 'I went to the cinema with Léa. (être + allé)' },
        { text: 'Elle est rentrée tard.', note: 'She came home late. Note the agreement: rentrée.' },
      ],
    },
    {
      type: 'p',
      text: "Start with a small set of high-frequency verbs: *faire, aller, venir, prendre, voir, manger, acheter, rester, partir, rentrer*. Learn which ones take *être*. At A2 you will also meet the **imparfait** for descriptions and habits (*il faisait beau*, *c'était sympa*), but a few fixed expressions are enough at first.",
    },
    {
      type: 'tip',
      title: 'The weekend test',
      text: 'Every Monday, say or write five sentences about your weekend in French. It is a small, repeatable task that practises exactly the A2 skill of narrating past events, and you can measure your progress week by week.',
    },
    { type: 'h2', id: 'everyday-situations', text: 'Shopping, travel and health' },
    {
      type: 'p',
      text: 'A2 is the level of practical independence in simple situations. Instead of single phrases, you need short exchanges with a question, an answer and a follow-up.',
    },
    { type: 'h3', text: 'Shopping' },
    {
      type: 'examples',
      items: [
        { text: 'Vous avez cette veste en taille M ?', note: 'Do you have this jacket in a medium?' },
        { text: 'Elle est un peu trop grande. Vous avez plus petit ?', note: "It's a bit too big. Do you have a smaller one?" },
        { text: 'Je peux payer par carte ?', note: 'Can I pay by card?' },
      ],
    },
    { type: 'h3', text: 'Travel' },
    {
      type: 'examples',
      items: [
        { text: 'Un aller-retour pour Lyon, s’il vous plaît.', note: 'A return ticket to Lyon, please.' },
        { text: 'Le train part à quelle heure ?', note: 'What time does the train leave?' },
        { text: 'Mon train a du retard. Qu’est-ce que je peux faire ?', note: 'My train is delayed. What can I do?' },
      ],
    },
    { type: 'h3', text: 'Health' },
    {
      type: 'examples',
      items: [
        { text: "J'ai mal à la tête depuis hier.", note: 'I have had a headache since yesterday.' },
        { text: "J'ai de la fièvre et je tousse.", note: 'I have a fever and I am coughing.' },
        { text: 'Vous avez quelque chose contre le mal de gorge ?', note: 'Do you have something for a sore throat?' },
      ],
    },
    {
      type: 'p',
      text: 'Notice the grammar inside these phrases: comparatives (*plus petit*), *depuis* + present tense, partitive articles (*de la fièvre*), *avoir mal à*. You do not need to study them as abstract rules first. Learn the phrase, then notice the pattern.',
    },
    { type: 'h2', id: 'plans-and-future', text: 'Talking about plans' },
    {
      type: 'p',
      text: "The easiest way to talk about the future at A2 is the **futur proche**: *aller* in the present + infinitive. Combined with a few time expressions, it lets you discuss plans with very little new grammar.",
    },
    {
      type: 'examples',
      items: [
        { text: 'Ce soir, je vais regarder un film.', note: 'Tonight I am going to watch a film.' },
        { text: 'Le week-end prochain, on va visiter Bordeaux.', note: 'Next weekend we are going to visit Bordeaux.' },
        { text: "Tu vas faire quoi pendant les vacances ?", note: 'What are you going to do in the holidays?' },
      ],
    },
    {
      type: 'p',
      text: 'Add the verbs *vouloir*, *pouvoir* and *devoir* + infinitive, and you can also express wishes, possibilities and obligations: *Je voudrais partir tôt. Tu peux venir ? Je dois travailler.* The [French conjugation resource](/resources/french-conjugation) lists their forms.',
    },
    { type: 'h2', id: 'simple-emails', text: 'Writing simple emails and messages' },
    {
      type: 'p',
      text: 'At A2 you should be able to write a short, personal message: thanking someone, inviting a friend, accepting or declining, or explaining that you will be late. A simple model you can adapt:',
    },
    {
      type: 'examples',
      items: [
        { text: 'Salut Thomas,' },
        { text: "Merci pour ton invitation ! Je suis désolé(e), samedi je ne peux pas venir parce que je vais chez mes parents. On peut se voir dimanche ? Je suis libre l'après-midi." },
        { text: 'À bientôt,' },
        { text: 'Sara' },
      ],
    },
    {
      type: 'p',
      text: 'This short text uses the present, the futur proche, *pouvoir* + infinitive, *parce que*, and a polite apology. Connectors such as *et, mais, parce que, alors, ensuite* are what turn A1 lists into A2 texts.',
    },
    { type: 'h2', id: 'weekly-routine', text: 'A realistic weekly routine' },
    {
      type: 'p',
      text: 'The plan below assumes around 20–30 minutes on most days. Adjust it to your life; regular short sessions are generally easier to sustain than occasional long ones.',
    },
    {
      type: 'table',
      head: ['Day', 'Focus', 'Activity'],
      rows: [
        ['Monday', 'Past events', 'Say or write five sentences about your weekend; review passé composé verbs'],
        ['Tuesday', 'New lesson', 'Study one lesson or dialogue on a practical topic (shopping, travel, health)'],
        ['Wednesday', 'Listening', 'Listen to a short dialogue twice; repeat lines aloud; note three useful phrases'],
        ['Thursday', 'Speaking', 'Role-play a situation alone or with a partner: buying a ticket, describing symptoms'],
        ['Friday', 'Writing', 'Write a 60–80 word message: an invitation, a thank-you, a change of plan'],
        ['Saturday', 'Review', 'Go through your review cards; reread the week’s notes'],
        ['Sunday', 'Free contact', 'Something enjoyable in French: a song, a video, a simple article'],
      ],
    },
    {
      type: 'p',
      text: 'Fit short vocabulary reviews into each day, ideally with spaced repetition. Our article on [spaced repetition](/blog/spaced-repetition-language-learning) explains how to organise it.',
    },
    { type: 'h2', id: 'how-long-does-it-take', text: 'How long does it take?' },
    {
      type: 'p',
      text: "There is no honest single answer. Progress from A1 to A2 depends on how often you study, how much French you hear and use outside lessons, whether you already speak a related language, and how you define *reaching* a level. Some learners make the step within a few months of regular practice; for others it takes considerably longer, and both are normal. A more useful question is: *Can I do this week what I could not do last month?* Tell the story of your weekend, buy a train ticket, write an invitation. When those tasks feel manageable, you are working at A2.",
    },
    { type: 'h2', id: 'common-mistakes', text: 'Common mistakes at this stage' },
    {
      type: 'ul',
      items: [
        '**Staying in the present tense** because it feels safe. Force yourself to talk about yesterday.',
        '**Learning word lists without situations.** Learn phrases you would actually say in a shop, a station or a pharmacy.',
        '**Waiting to be perfect before speaking.** At A2, mistakes in agreement or articles rarely stop communication.',
        '**Never reviewing.** New vocabulary fades quickly without spaced review.',
        '**Only reading.** A2 tasks are largely spoken and interactive; practise saying things aloud.',
      ],
    },
    {
      type: 'p',
      text: '**Mini-exercise:** right now, write three sentences: one about something you did yesterday (passé composé), one about something you are going to do tomorrow (futur proche), and one that explains why (*parce que…*). That small paragraph contains the core of A2.',
    },
  ],
};
