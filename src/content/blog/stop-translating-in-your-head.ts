import type { Article } from '@/types/content';

export const article: Article = {
  slug: 'stop-translating-in-your-head',
  title: 'How to Stop Translating in Your Head',
  description:
    "Mental translation slows you down and makes speech unnatural. Learn why it happens and use concrete exercises to start thinking directly in your new language.",
  category: 'strategies',
  author: 'PARLANCE Team',
  published: '2026-11-30',
  updated: '2026-11-30',
  cta: 'resources',
  toc: true,
  related: ['visual-learning-language-acquisition', 'develop-conversational-confidence', 'improve-french-speaking-skills'],
  keywords: [
    'stop translating in your head',
    'think in English',
    'how to think in a foreign language',
    'mental translation language learning',
    'speak without translating',
  ],
  body: [
    {
      type: 'p',
      text: "You want to say something simple, but first you build the sentence in your native language, then convert it word by word, then check the grammar, and by the time you speak the conversation has moved on. Mental translation is one of the most common frustrations for intermediate learners. It is also completely normal, and it can be reduced with the right practice.",
    },
    { type: 'h2', id: 'why-we-translate', text: 'Why your brain translates' },
    {
      type: 'p',
      text: "When you learn a new word through a translation (*apple = pomme*), the new word is linked to the old one rather than directly to the idea. Early on, this is useful: your first language is a scaffold. The problem comes when the scaffold never comes down. Every time you want to speak, your brain takes the long route: idea, native-language word, target-language word.",
    },
    {
      type: 'p',
      text: "The goal is to build direct links between ideas and the new language: seeing a bus and thinking *bus*, feeling hungry and thinking *I’m starving*. You do not need to eliminate your first language entirely. You only need the most frequent words and phrases to become fast enough that translation is unnecessary.",
    },
    { type: 'h2', id: 'translation-traps', text: 'What word-for-word translation produces' },
    {
      type: 'p',
      text: "Besides being slow, direct translation often produces sentences that are grammatically possible but not what a native speaker would say. A few examples of what happens when French or Spanish structures are carried into English:",
    },
    {
      type: 'table',
      head: ['Translated', 'Natural English', 'Why'],
      rows: [
        ['I have 30 years.', 'I’m 30.', 'English uses *be* for age'],
        ['I am agree.', 'I agree.', '*Agree* is a verb, not an adjective'],
        ['It depends of the weather.', 'It depends on the weather.', 'Preposition differs'],
        ['I’m here since Monday.', 'I’ve been here since Monday.', 'English uses the present perfect for unfinished periods'],
        ['Can you explain me?', 'Can you explain it to me?', '*Explain* needs *to* before the person'],
      ],
    },
    {
      type: 'p',
      text: "The same thing happens in the other direction: an English speaker learning French who translates *I am hungry* as *Je suis faim* instead of *J’ai faim*. These errors disappear when you learn whole phrases as units instead of assembling them.",
    },
    { type: 'h2', id: 'learn-in-chunks', text: 'Strategy 1: learn phrases, not translations' },
    {
      type: 'p',
      text: "Store language in ready-made chunks linked to situations. Instead of learning *agree = être d’accord*, learn the complete reactions you would use:",
    },
    {
      type: 'examples',
      items: [
        { text: 'I totally agree.' },
        { text: 'I’m not sure about that.' },
        { text: 'That makes sense.' },
        { text: 'Fair enough.' },
      ],
    },
    {
      type: 'p',
      text: "When the situation arises, the chunk comes out whole, with no assembly required. In your notebook, write the situation (*someone makes a good point*) next to the phrase instead of a translation.",
    },
    { type: 'h2', id: 'use-images', text: 'Strategy 2: connect words to images and actions' },
    {
      type: 'p',
      text: "Cut out the middle step by linking vocabulary to pictures, objects and movements. Label things in your home with sticky notes. When you review vocabulary, use images rather than translations on the prompt side. Act out verbs as you say them: *open the door, pick up the phone, sit down*.",
    },
    {
      type: 'p',
      text: "This works especially well for concrete nouns and action verbs. Our article on [visual learning in language acquisition](/blog/visual-learning-language-acquisition) explores the approach in more detail, and our [daily vocabulary](/resources/daily-vocabulary) resource is a good place to collect everyday words.",
    },
    { type: 'h2', id: 'self-talk', text: 'Strategy 3: narrate your life in the target language' },
    {
      type: 'p',
      text: "Self-talk is one of the simplest ways to start thinking in a language. Throughout the day, describe what you are doing, silently or under your breath. Keep it simple: the point is speed, not sophistication.",
    },
    {
      type: 'examples',
      items: [
        { text: 'OK, I’m making coffee. Where’s the milk? We need to buy more.' },
        { text: 'The bus is late again. I’ll probably miss the meeting.' },
        { text: 'That jacket looks nice, but it’s too expensive.' },
      ],
    },
    {
      type: 'p',
      text: "When you hit a word you do not know, do not stop to translate. Describe around it (*the thing you use to open bottles*) and note the gap so you can look it up later. Those gaps become your most useful vocabulary list, because they come from your actual life.",
    },
    {
      type: 'p',
      text: "Two useful phrases for describing around a missing word: *It’s a kind of…* (*It’s a kind of tool for opening tins*) and *It’s something you use when…* (*It’s something you use when it’s raining*). Native speakers use these strategies too, so they never sound strange in conversation.",
    },
    { type: 'h2', id: 'speed-drills', text: 'Strategy 4: practise at speed' },
    {
      type: 'p',
      text: "Translation survives because you give it time to happen. Timed exercises force direct retrieval.",
    },
    {
      type: 'ul',
      items: [
        "**Picture description**: open a random photo and describe it for 60 seconds without pausing.",
        "**Rapid answers**: have a list of simple questions (*What did you have for breakfast? What’s your favourite season?*) and answer each within three seconds.",
        "**Category sprints**: name as many things in a category as you can in 30 seconds (things in a kitchen, jobs, ways to travel).",
        "**Shadowing**: repeat audio immediately after the speaker. There is no time to translate, so your brain learns to process the language directly. Our [listening exercises](/resources/listening) work well for this.",
      ],
    },
    { type: 'h2', id: 'monolingual-tools', text: 'Strategy 5: move to monolingual tools gradually' },
    {
      type: 'p',
      text: "Once you are around B1 level (see the [B1 level description](/levels/b1) if you are unsure), start using a learner’s dictionary written in the target language. Definitions written in simple English force you to understand a word through English. You will also pick up useful defining language (*a person who…*, *something you use to…*), which helps you explain words you cannot remember.",
    },
    {
      type: 'p',
      text: "Do the same with media: switch from native-language subtitles to target-language subtitles, and later to none. Change the language setting on your phone. Each change removes one more opportunity to fall back on translation.",
    },
    {
      type: 'tip',
      title: 'Translation is not the enemy',
      text: "Translating occasionally is fine, especially for abstract words or to check your understanding. The problem is *depending* on it for every sentence. Aim to reduce it for everyday language first; specialist vocabulary can come later.",
    },
    { type: 'h2', id: 'two-week-plan', text: 'A two-week plan to reduce mental translation' },
    {
      type: 'table',
      head: ['Days', 'Daily focus (10–15 min)'],
      rows: [
        ['1–3', 'Label 10 objects at home; narrate your morning routine aloud'],
        ['4–6', 'Collect 5 reaction phrases per day and use them in self-talk'],
        ['7–9', 'Picture description, 60 seconds, three photos per day'],
        ['10–12', 'Shadow a one-minute clip; switch your phone to the target language'],
        ['13–14', 'Record a 3-minute monologue on a familiar topic; compare it with your first day'],
      ],
    },
    {
      type: 'p',
      text: "Thinking in a new language is not a switch that flips one day. It spreads gradually, starting with the words and situations you meet most often. The more of your daily life you can handle directly, the less your first language needs to step in. To find material at the right difficulty, take our [level quiz](/resources/level-quiz).",
    },
  ],
};
