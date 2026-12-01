import type { Article } from '@/types/content';

export const article: Article = {
  slug: 'spaced-repetition-language-learning',
  title: 'How Spaced Repetition Improves Language Learning',
  description:
    'Learn how spaced repetition and active recall work, why reviews should be spread out, how Leitner boxes function, and how to build better vocabulary cards.',
  category: 'strategies',
  author: 'PARLANCE Team',
  published: '2026-11-30',
  updated: '2026-11-30',
  cta: 'french',
  toc: true,
  related: [
    'learn-french-conjugation-naturally',
    'visual-learning-language-acquisition',
    'move-from-a1-to-a2',
  ],
  keywords: [
    'spaced repetition language learning',
    'leitner system flashcards',
    'active recall vocabulary',
    'how to remember vocabulary',
    'forgetting curve language learning',
  ],
  body: [
    {
      type: 'p',
      text: "Almost every language learner knows this experience: you learn twenty new words on Monday, feel confident on Tuesday, and by the following week half of them have disappeared. That is not a personal failing. Forgetting is a normal part of how memory works. The question is not how to avoid forgetting altogether, but how to organise review so that the words you need survive.",
    },
    {
      type: 'p',
      text: '**Spaced repetition** is one of the most practical answers to that question. This article explains the idea behind it, how it combines with **active recall**, how the classic Leitner box system works, and how to make review cards that actually help you speak and understand.',
    },
    { type: 'h2', id: 'forgetting-is-normal', text: 'Forgetting is normal: the idea of a forgetting curve' },
    {
      type: 'p',
      text: 'Memory researchers have long described a **forgetting curve**: after you learn something, your ability to recall it drops quickly at first and then more slowly. The exact shape depends on many things, including how meaningful the material is, how well you learned it the first time, and how much related knowledge you already have. But the general pattern is familiar to anyone who has crammed for a test.',
    },
    {
      type: 'p',
      text: 'The important part for learners is what happens when you **review**. Each successful review tends to make the memory more durable, so the next drop is slower. That suggests a simple strategy: review an item just as it is starting to fade, then wait longer before the next review.',
    },
    { type: 'h2', id: 'what-is-spaced-repetition', text: 'What spaced repetition actually means' },
    {
      type: 'p',
      text: 'Spaced repetition means spreading reviews out over time, with **expanding intervals**. Instead of reviewing a word ten times in one evening, you review it a few times across days and weeks, with longer gaps each time you remember it correctly.',
    },
    {
      type: 'table',
      head: ['Approach', 'What it looks like', 'Typical result'],
      rows: [
        ['Massed practice (cramming)', 'Repeat a word many times in one session', 'Feels effective that day, fades quickly'],
        ['Spaced practice', 'Review the word after 1 day, then a few days, then a week or more', 'Feels harder at the time, but memories tend to last longer'],
      ],
    },
    {
      type: 'p',
      text: 'A possible sequence for a new word might be: today, tomorrow, in three days, in a week, in two weeks, in a month. These numbers are only an illustration; there is no single correct schedule. What matters is the principle: **gaps grow when you succeed, and shrink when you fail.**',
    },
    {
      type: 'tip',
      title: 'Why spacing feels harder',
      text: 'Spaced reviews often feel more difficult than cramming, because you have partly forgotten the item. That effort is not a sign that the method is failing. Retrieving something that has started to fade is exactly the kind of practice that strengthens memory.',
    },
    { type: 'h2', id: 'active-recall', text: 'Active recall: testing, not rereading' },
    {
      type: 'p',
      text: 'Spacing is only half the method. The other half is **active recall**: trying to produce the answer from memory before you see it. Rereading a vocabulary list feels comfortable because everything looks familiar, but recognising a word is much easier than retrieving it when you need to speak.',
    },
    {
      type: 'examples',
      items: [
        { text: 'Passive: read *la boulangerie = bakery* five times.', note: 'Feels productive, but you are only recognising.' },
        { text: 'Active: see *bakery*, say the French word aloud, then check.', note: 'You have to retrieve it, which is what speaking requires.' },
        { text: 'Active, richer: see *Where do you buy bread?* and answer *À la boulangerie.*', note: 'Retrieval inside a real sentence.' },
      ],
    },
    {
      type: 'p',
      text: 'Combine the two and you get the core routine: **test yourself, check, and schedule the next review based on how well you did.**',
    },
    { type: 'h2', id: 'leitner-boxes', text: 'The Leitner box system' },
    {
      type: 'p',
      text: 'The Leitner system is a simple, physical way to apply spaced repetition with paper cards, and many apps use the same logic digitally. You need a set of boxes (or piles), usually five.',
    },
    {
      type: 'ol',
      items: [
        '**All new cards start in Box 1.**',
        '**When you answer a card correctly,** it moves up one box.',
        '**When you get it wrong,** it goes back to Box 1, however high it was.',
        '**Each box is reviewed less often** than the one before it.',
      ],
    },
    {
      type: 'table',
      head: ['Box', 'Example review frequency'],
      rows: [
        ['Box 1', 'Every day'],
        ['Box 2', 'Every 2–3 days'],
        ['Box 3', 'Once a week'],
        ['Box 4', 'Every two weeks'],
        ['Box 5', 'Once a month'],
      ],
    },
    {
      type: 'p',
      text: 'The beauty of the system is that it **automatically focuses your time on the words you find difficult**. Easy words climb quickly and appear rarely. Difficult words keep returning until they stick. You can adjust the frequencies to suit your schedule; the structure matters more than the exact numbers.',
    },
    { type: 'h2', id: 'making-good-cards', text: 'How to make cards that help you speak' },
    {
      type: 'p',
      text: 'Spaced repetition works only as well as the cards you put into it. A deck of isolated words translated one-to-one can leave you with a long list of words you cannot use. Some practical rules:',
    },
    {
      type: 'ul',
      items: [
        '**Learn words in short phrases.** Not *pain* but *un morceau de pain*, *acheter du pain*.',
        '**Include gender and key forms.** For French nouns, note the article (*la* boulangerie, *le* marché). For verbs, add one or two conjugated forms (*je vais, nous allons*).',
        '**One idea per card.** If a card asks for three things, you cannot tell which part you forgot.',
        '**Test in both directions** for important words: English → French is harder and closer to speaking.',
        '**Add audio or say the answer aloud.** Saying the word engages pronunciation as well as memory.',
        '**Use personal sentences.** *Je travaille à Lyon* is easier to remember than a random textbook example, because it is about you.',
      ],
    },
    {
      type: 'examples',
      items: [
        { text: 'Front: I went to the market yesterday.', note: 'Back: Hier, je suis allé(e) au marché.' },
        { text: 'Front: (to be hungry) — I am very hungry.', note: "Back: J'ai très faim. (avoir faim, not être)" },
        { text: 'Front: nous / prendre / present', note: 'Back: nous prenons' },
      ],
    },
    {
      type: 'p',
      text: 'Verb conjugation is a particularly good fit for short, frequent review. If you want a structured overview of the forms, see the [French conjugation resource](/resources/french-conjugation) and our article on [learning French conjugation naturally](/blog/learn-french-conjugation-naturally).',
    },
    { type: 'h2', id: 'daily-routine', text: 'A simple daily routine' },
    {
      type: 'ol',
      items: [
        '**Review first (5–10 minutes):** go through the cards that are due today before adding anything new.',
        '**Add a small number of new items (5 minutes):** take them from what you met in a lesson, a dialogue or a text, not from a random list.',
        '**Use some of them (5 minutes):** write two sentences or say them aloud in a short monologue about your day.',
      ],
    },
    {
      type: 'p',
      text: 'Consistency matters more than session length. A short review most days usually beats a long session once a week, because the method depends on reviewing at the right moment. Our [daily vocabulary resource](/resources/daily-vocabulary) can give you a steady source of useful words.',
    },
    { type: 'h2', id: 'common-mistakes', text: 'Common mistakes' },
    {
      type: 'ul',
      items: [
        '**Adding too many new cards.** Each new card creates future reviews. If reviews pile up, you will quit. Reduce new cards until the daily load feels sustainable.',
        '**Cheating on answers.** Marking *almost right* as correct sends the card to a higher box too early. Be honest; that is how the system adapts to you.',
        "**Only reviewing, never using.** Cards build a store of words; conversation, listening and reading teach you how to use them. Spaced repetition supports a course, it does not replace one.",
        '**Learning words you never meet.** Prioritise vocabulary from your lessons and your real life.',
        '**Skipping days, then giving up.** If you miss a few days, review the most overdue cards first and add nothing new until you have caught up.',
      ],
    },
    { type: 'h2', id: 'spaced-repetition-in-practice', text: 'Putting it into practice' },
    {
      type: 'p',
      text: "You can run a Leitner system with paper cards and five envelopes, with a general flashcard app, or inside a course. PARLANCE Français, our upcoming French app for Android and iPhone, includes review cards organised in Leitner boxes so that words from each lesson come back at increasing intervals. Whichever tool you choose, the principles stay the same: retrieve actively, space your reviews, be honest with yourself, and keep the daily load small enough to sustain.",
    },
    {
      type: 'p',
      text: "**Mini-exercise:** write ten cards today from something you actually read or heard in French this week, each with a short phrase rather than a single word. Review them tomorrow, then in three days, and note which ones return to Box 1. Those are the words that deserve a personal example sentence.",
    },
  ],
};
