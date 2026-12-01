import type { Article } from '@/types/content';

export const article: Article = {
  slug: 'twelve-english-tense-aspect-forms',
  title: 'Understanding the Twelve English Tense-Aspect Forms',
  description:
    "A clear guide to the 12 English tense-aspect forms: simple, continuous, perfect and perfect continuous in present, past and future, with structure and examples.",
  category: 'grammar',
  author: 'PARLANCE Team',
  published: '2026-11-30',
  updated: '2026-11-30',
  cta: 'resources',
  toc: true,
  related: ['how-to-learn-english-effectively', 'most-useful-english-verbs-for-beginners', 'english-for-university-students'],
  keywords: [
    '12 English tenses',
    'English tenses explained',
    'English tenses chart with examples',
    'present perfect vs past simple',
    'perfect continuous tense',
  ],
  body: [
    {
      type: 'p',
      text: "English grammar books often talk about “twelve tenses”. Strictly speaking, English has only two tenses marked on the verb itself, present (*work/works*) and past (*worked*), and the future is expressed with helpers such as *will*. What creates the twelve forms is the combination of **time** (present, past, future) with **aspect** (simple, continuous, perfect, perfect continuous). Understanding that grid makes the system far less intimidating: you are not learning twelve unrelated rules, but three times and four ways of viewing an action.",
    },
    { type: 'h2', id: 'the-four-aspects', text: 'The four aspects in one minute' },
    {
      type: 'ul',
      items: [
        "**Simple**: the action as a whole fact, habit or completed event. *I work. I worked. I will work.*",
        "**Continuous** (also called progressive), *be* + *-ing*: the action in progress, temporary or unfinished. *I am working.*",
        "**Perfect**, *have* + past participle: the action seen from a later point, connecting an earlier event to that point. *I have worked.*",
        "**Perfect continuous**, *have been* + *-ing*: an activity in progress over a period leading up to a later point. *I have been working.*",
      ],
    },
    {
      type: 'p',
      text: "Keep these meanings in mind as you read the twelve forms below; each one is simply an aspect placed in a time frame.",
    },
    { type: 'h2', id: 'present-forms', text: 'The present forms' },
    { type: 'h3', text: '1. Present simple' },
    {
      type: 'p',
      text: "**Structure:** base verb (add *-s/-es* for he/she/it). Questions and negatives use *do/does*. **Use:** habits, routines, general truths, permanent situations, timetables.",
    },
    {
      type: 'examples',
      items: [
        { text: 'She works in a hospital.', note: 'permanent situation' },
        { text: 'Water boils at 100 °C.', note: 'general truth' },
        { text: 'Do you drink coffee? I don’t drink it after 4 p.m.', note: 'habit' },
      ],
    },
    { type: 'h3', text: '2. Present continuous' },
    {
      type: 'p',
      text: "**Structure:** *am/is/are* + verb-*ing*. **Use:** actions happening now or around now, temporary situations, changing trends, and fixed future arrangements.",
    },
    {
      type: 'examples',
      items: [
        { text: 'I’m reading a great book at the moment.', note: 'around now' },
        { text: 'He’s staying with his parents until he finds a flat.', note: 'temporary' },
        { text: 'We’re meeting the clients on Friday.', note: 'future arrangement' },
      ],
    },
    { type: 'h3', text: '3. Present perfect' },
    {
      type: 'p',
      text: "**Structure:** *have/has* + past participle. **Use:** past actions with a connection to now: life experiences (no specific time), recent events with present results, and unfinished periods with *for/since*.",
    },
    {
      type: 'examples',
      items: [
        { text: 'Have you ever been to Japan?', note: 'experience' },
        { text: 'I’ve lost my keys, so I can’t get in.', note: 'present result' },
        { text: 'They’ve lived here since 2019.', note: 'unfinished period' },
      ],
    },
    { type: 'h3', text: '4. Present perfect continuous' },
    {
      type: 'p',
      text: "**Structure:** *have/has been* + verb-*ing*. **Use:** an activity that started in the past and is still continuing, or has just stopped with visible effects. It emphasises duration or the activity itself.",
    },
    {
      type: 'examples',
      items: [
        { text: 'I’ve been learning English for three years.', note: 'duration up to now' },
        { text: 'You look exhausted. Have you been running?', note: 'recent activity, visible result' },
      ],
    },
    { type: 'h2', id: 'past-forms', text: 'The past forms' },
    { type: 'h3', text: '5. Past simple' },
    {
      type: 'p',
      text: "**Structure:** verb + *-ed* for regular verbs, or the irregular past form (*went, saw, took*). Questions and negatives use *did* + base verb. **Use:** completed actions at a specific time in the past, often with time expressions like *yesterday, last year, in 2015, ago*.",
    },
    {
      type: 'examples',
      items: [
        { text: 'We visited Rome last summer.' },
        { text: 'She didn’t call me yesterday.' },
        { text: 'When did you start your job?' },
      ],
    },
    { type: 'h3', text: '6. Past continuous' },
    {
      type: 'p',
      text: "**Structure:** *was/were* + verb-*ing*. **Use:** an action in progress at a past moment, often interrupted by a shorter past simple action; background description in stories.",
    },
    {
      type: 'examples',
      items: [
        { text: 'I was cooking when the phone rang.', note: 'interrupted action' },
        { text: 'At 8 p.m. yesterday, they were watching the match.', note: 'in progress at a past moment' },
      ],
    },
    { type: 'h3', text: '7. Past perfect' },
    {
      type: 'p',
      text: "**Structure:** *had* + past participle. **Use:** an action completed before another past action or time. It makes the order of past events clear.",
    },
    {
      type: 'examples',
      items: [
        { text: 'When we arrived, the film had already started.' },
        { text: 'She had never flown before her trip to Canada.' },
      ],
    },
    { type: 'h3', text: '8. Past perfect continuous' },
    {
      type: 'p',
      text: "**Structure:** *had been* + verb-*ing*. **Use:** an activity that continued for a period up to a moment in the past, often explaining a past situation.",
    },
    {
      type: 'examples',
      items: [
        { text: 'He was tired because he had been working all night.' },
        { text: 'We had been waiting for an hour when the bus finally came.' },
      ],
    },
    { type: 'h2', id: 'future-forms', text: 'The future forms' },
    {
      type: 'p',
      text: "The future forms below use *will*. Remember that English also talks about the future with *be going to* (plans and predictions from evidence) and the present continuous (arrangements), so *will* is not the only option.",
    },
    { type: 'h3', text: '9. Future simple' },
    {
      type: 'p',
      text: "**Structure:** *will* + base verb. **Use:** predictions, decisions made at the moment of speaking, offers and promises.",
    },
    {
      type: 'examples',
      items: [
        { text: 'I think it will rain later.', note: 'prediction' },
        { text: 'I’ll help you with those bags.', note: 'offer / instant decision' },
      ],
    },
    { type: 'h3', text: '10. Future continuous' },
    {
      type: 'p',
      text: "**Structure:** *will be* + verb-*ing*. **Use:** an action that will be in progress at a specific future time.",
    },
    {
      type: 'examples',
      items: [
        { text: 'This time tomorrow, I’ll be flying to Lisbon.' },
        { text: 'Don’t call at eight; we’ll be having dinner.' },
      ],
    },
    { type: 'h3', text: '11. Future perfect' },
    {
      type: 'p',
      text: "**Structure:** *will have* + past participle. **Use:** an action that will be completed before a certain time in the future, often with *by*.",
    },
    {
      type: 'examples',
      items: [
        { text: 'By June, she will have finished her degree.' },
        { text: 'The guests will have left by midnight.' },
      ],
    },
    { type: 'h3', text: '12. Future perfect continuous' },
    {
      type: 'p',
      text: "**Structure:** *will have been* + verb-*ing*. **Use:** the duration of an activity up to a point in the future. It is the least common of the twelve forms, but useful for emphasising how long something will have lasted.",
    },
    {
      type: 'examples',
      items: [
        { text: 'In September, I will have been working here for ten years.' },
        { text: 'By the time you arrive, we’ll have been driving for six hours.' },
      ],
    },
    { type: 'h2', id: 'summary-table', text: 'Summary table' },
    {
      type: 'table',
      head: ['', 'Simple', 'Continuous', 'Perfect', 'Perfect continuous'],
      rows: [
        ['**Present**', 'I work', 'I am working', 'I have worked', 'I have been working'],
        ['**Past**', 'I worked', 'I was working', 'I had worked', 'I had been working'],
        ['**Future**', 'I will work', 'I will be working', 'I will have worked', 'I will have been working'],
      ],
    },
    {
      type: 'p',
      text: "Read the table across and down: each row adds a time frame, each column adds a way of viewing the action. For conjugated forms of many verbs and interactive practice, see our free [English tenses resource](/resources/english-tenses).",
    },
    { type: 'h2', id: 'common-confusions', text: 'Common confusions' },
    { type: 'h3', text: 'Present perfect vs past simple' },
    {
      type: 'p',
      text: "Use the past simple when the time is finished and specified; use the present perfect when the time is unspecified or still open.",
    },
    {
      type: 'examples',
      items: [
        { text: 'I saw that film last week.', note: 'finished time: past simple' },
        { text: 'I’ve seen that film twice.', note: 'unspecified time: present perfect' },
        { text: 'I’ve seen that film yesterday.', note: 'Incorrect: “yesterday” requires the past simple' },
      ],
    },
    { type: 'h3', text: 'Stative verbs in continuous forms' },
    {
      type: 'p',
      text: "Verbs that describe states rather than actions (*know, believe, belong, own, need*, and *like* or *want* in most uses) are not normally used in continuous forms. Say *I’ve known her for years*, not *I’ve been knowing her for years*.",
    },
    { type: 'h3', text: 'Future time clauses' },
    {
      type: 'p',
      text: "After *when, before, after, as soon as* and *until*, English uses a present form to refer to the future: *I’ll call you when I **arrive*** (not *when I will arrive*).",
    },
    { type: 'h2', id: 'practice', text: 'Practise the forms today' },
    {
      type: 'ol',
      items: [
        "Choose one verb you use often, such as *study*, and write all twelve forms using the summary table.",
        "Write one true sentence about your own life for each row of the table (present, past, future).",
        "Pick a paragraph from a news article and label each verb phrase with its form. You will notice that the simple and continuous forms, plus the present perfect, do most of the work in everyday English.",
        "Check irregular past participles in our [irregular verbs list](/resources/english-irregular-verbs), since perfect forms depend on them.",
      ],
    },
    {
      type: 'tip',
      title: 'Prioritise',
      text: "You do not need all twelve forms equally. Master the present simple, present continuous, past simple, present perfect and *will/going to* first. The perfect continuous forms can come later, once the core feels automatic. Our [English grammar resource](/resources/english-grammar) covers the essentials step by step.",
    },
  ],
};
