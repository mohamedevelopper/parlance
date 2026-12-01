import type { Article } from '@/types/content';

export const article: Article = {
  slug: 'most-useful-english-verbs-for-beginners',
  title: 'The Most Useful English Verbs for Beginners',
  description:
    "The 30-plus English verbs beginners need first, grouped by use, with past forms, natural examples, common collocations and the mistakes learners make most.",
  category: 'vocabulary',
  author: 'PARLANCE Team',
  published: '2026-11-30',
  updated: '2026-11-30',
  cta: 'english',
  toc: true,
  related: ['move-from-a1-to-a2', 'how-to-learn-english-effectively', 'spaced-repetition-language-learning'],
  keywords: [
    'most useful English verbs',
    'English verbs for beginners',
    'common English verbs list',
    'basic English verbs with examples',
    'irregular verbs for beginners',
  ],
  body: [
    {
      type: 'p',
      text: "If you are starting English, verbs give you the most value for your effort. With a small set of very common verbs you can describe your day, ask for things, talk about the past and make plans. Many of them are irregular, which is exactly why they deserve early attention: they are frequent precisely because they are old, basic words that everyone uses all the time.",
    },
    {
      type: 'p',
      text: "This article groups just over 30 essential verbs by what they help you do. For each group you will find the past forms and example sentences you can adapt.",
    },
    { type: 'h2', id: 'the-big-four', text: 'The big four: be, have, do, go' },
    {
      type: 'p',
      text: "These four verbs appear in a huge share of everyday sentences, partly because three of them (*be, have, do*) also work as auxiliary verbs that help build questions, negatives and tenses.",
    },
    {
      type: 'table',
      head: ['Base form', 'Past simple', 'Past participle', 'Example'],
      rows: [
        ['be', 'was / were', 'been', 'I’m tired. They were at home yesterday.'],
        ['have', 'had', 'had', 'I have two brothers. We had pizza for dinner.'],
        ['do', 'did', 'done', 'What do you do? I did my homework.'],
        ['go', 'went', 'gone', 'I go to work by bus. She went to London.'],
      ],
    },
    {
      type: 'tip',
      title: 'Watch the auxiliary',
      text: "In questions and negatives in the present and past simple, *do/does/did* carries the tense, so the main verb stays in the base form: *Did you go?* (not *Did you went?*), *She doesn’t like coffee* (not *She doesn’t likes*).",
    },
    { type: 'h2', id: 'everyday-actions', text: 'Verbs for everyday actions' },
    {
      type: 'p',
      text: "These verbs describe routines and the physical world around you.",
    },
    {
      type: 'table',
      head: ['Verb', 'Past simple', 'Useful phrase'],
      rows: [
        ['eat', 'ate', 'eat breakfast, eat out (at a restaurant)'],
        ['drink', 'drank', 'drink water, have a drink'],
        ['sleep', 'slept', 'sleep well, sleep in (stay in bed late)'],
        ['work', 'worked', 'work from home, work hard'],
        ['live', 'lived', 'live in a city, live with my parents'],
        ['buy', 'bought', 'buy groceries, buy something online'],
        ['open / close', 'opened / closed', 'open the window, close the door'],
        ['start / finish', 'started / finished', 'start work at nine, finish a project'],
      ],
    },
    {
      type: 'examples',
      items: [
        { text: 'I usually eat breakfast at seven and start work at nine.' },
        { text: 'We bought some bread and cheese on the way home.' },
        { text: 'On Sundays I sleep in until ten.' },
      ],
    },
    { type: 'h2', id: 'movement-verbs', text: 'Verbs for movement' },
    {
      type: 'table',
      head: ['Verb', 'Past simple', 'Example'],
      rows: [
        ['come', 'came', 'Can you come to my party on Saturday?'],
        ['leave', 'left', 'The train leaves at 8:15. I left my keys at home.'],
        ['arrive', 'arrived', 'We arrived in Madrid late at night.'],
        ['get', 'got', 'How do you get to work? I got home at six.'],
        ['bring', 'brought', 'Bring an umbrella. She brought some cake.'],
        ['take', 'took', 'Take the second left. I took the bus.'],
      ],
    },
    {
      type: 'p',
      text: "Two common confusions: we say *arrive **in*** a city or country and *arrive **at*** a building or place (*arrive at the station*), never *arrive to*. And *come* means movement towards the speaker, while *go* means movement away: *Come here!* but *Go away!*",
    },
    { type: 'h2', id: 'communication-verbs', text: 'Verbs for communication' },
    {
      type: 'p',
      text: "*Say, tell, speak* and *talk* are among the most confused verbs for beginners. Here is the core difference:",
    },
    {
      type: 'table',
      head: ['Verb', 'Pattern', 'Example'],
      rows: [
        ['say (said)', 'say something (to someone)', 'She said hello. He said that he was busy.'],
        ['tell (told)', 'tell someone something', 'Tell me your name. He told us a story.'],
        ['speak (spoke)', 'speak a language / speak to someone (often formal)', 'Do you speak French? Can I speak to the manager?'],
        ['talk (talked)', 'talk to/with someone about something', 'We talked about the weekend.'],
        ['ask (asked)', 'ask someone (for) something', 'Can I ask you a question? She asked for the bill.'],
        ['answer (answered)', 'answer someone / a question', 'Please answer the phone.'],
      ],
    },
    {
      type: 'examples',
      items: [
        { text: 'He told me the answer.', note: 'Correct: tell + person' },
        { text: 'He said me the answer.', note: 'Incorrect: say does not take a person directly' },
        { text: 'He said the answer to me.', note: 'Correct, though less common' },
      ],
    },
    { type: 'h2', id: 'thinking-and-feeling', text: 'Verbs for thinking and feeling' },
    {
      type: 'table',
      head: ['Verb', 'Past simple', 'Example'],
      rows: [
        ['know', 'knew', 'I know her brother. I didn’t know that!'],
        ['think', 'thought', 'I think it’s a good idea. What do you think?'],
        ['want', 'wanted', 'I want a coffee. Do you want to come?'],
        ['like', 'liked', 'I like swimming. Would you like some tea?'],
        ['need', 'needed', 'I need help. We need to leave now.'],
        ['understand', 'understood', 'Sorry, I don’t understand.'],
        ['feel', 'felt', 'I feel tired today. How do you feel?'],
      ],
    },
    {
      type: 'p',
      text: "Verbs like *know, want, like, need* and *understand* describe states, so they are rarely used in the continuous form. Say *I know the answer*, not *I am knowing the answer*.",
    },
    { type: 'h2', id: 'flexible-verbs', text: 'Three flexible verbs: get, make, take' },
    {
      type: 'p',
      text: "These verbs combine with many nouns and particles. Learning them in phrases is far more useful than learning a single translation.",
    },
    {
      type: 'ul',
      items: [
        "**get**: get up, get dressed, get tired, get a message, get better, get lost",
        "**make**: make a mistake, make dinner, make a decision, make friends, make a phone call",
        "**take**: take a shower, take a photo, take a break, take a taxi, take time",
      ],
    },
    {
      type: 'p',
      text: "A frequent error is mixing *make* and *do*. Roughly, *make* is for creating or producing something (*make a cake, make a plan*) and *do* is for tasks and activities (*do the dishes, do homework, do exercise*). There are exceptions, so learn each phrase as a unit.",
    },
    { type: 'h2', id: 'how-to-learn-them', text: 'How to learn these verbs quickly' },
    {
      type: 'ol',
      items: [
        "**Learn the three forms together** for irregular verbs: *go – went – gone*. Say them aloud as a rhythm. Our [irregular verbs list](/resources/english-irregular-verbs) groups them by pattern, which makes memorising easier.",
        "**Write three true sentences** for each verb: one about today, one about yesterday, one about tomorrow. *I take the bus every day. I took a taxi yesterday. I’m going to take the train tomorrow.*",
        "**Review on a schedule.** Come back to each verb the next day, then a few days later, then a week later. Spacing your reviews makes them stick far better than cramming.",
        "**Build sentences, not lists.** Our [sentence builder](/resources/sentence-builder) lets you practise putting verbs into correct word order.",
      ],
    },
    { type: 'h2', id: 'mini-exercise', text: 'Mini exercise: test yourself' },
    {
      type: 'p',
      text: "Complete each sentence with the correct form of the verb in brackets. Answers are below.",
    },
    {
      type: 'ol',
      items: [
        'Yesterday I ___ (go) to the cinema with my sister.',
        'Can you ___ (tell / say) me the time, please?',
        'She ___ (not / like) cold weather.',
        'We ___ (make / do) a big mistake last year.',
        'Did you ___ (buy) any milk?',
        'I ___ (arrive) at the airport two hours early.',
      ],
    },
    {
      type: 'tip',
      title: 'Answers',
      text: "1. went  2. tell  3. doesn’t like  4. made  5. buy  6. arrived",
    },
    {
      type: 'p',
      text: "Once you are comfortable with these verbs, you have the core of beginner English. The next step is using them across tenses, which is covered in our guide to [moving from A1 to A2](/blog/move-from-a1-to-a2).",
    },
  ],
};
