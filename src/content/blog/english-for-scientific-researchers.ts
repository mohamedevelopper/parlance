import type { Article } from '@/types/content';

export const article: Article = {
  slug: 'english-for-scientific-researchers',
  title: 'English for Scientific Researchers: Writing Papers, Hedging and Talking Science',
  description:
    'Practical English for researchers: paper structure, tense choices, hedging language, reviewer responses, conference talk and collaboration emails.',
  category: 'scientific',
  author: 'PARLANCE Team',
  published: '2026-11-30',
  updated: '2026-11-30',
  cta: 'english',
  toc: true,
  related: [
    'prepare-academic-presentation-in-english',
    'english-for-university-students',
    'twelve-english-tense-aspect-forms',
  ],
  keywords: [
    'english for researchers',
    'hedging language in academic writing',
    'scientific writing in english',
    'how to respond to reviewers',
    'tenses in scientific papers',
  ],
  body: [
    {
      type: 'p',
      text: "Most international research is published, reviewed and discussed in English. For researchers who learned English as a second or third language, this creates a particular kind of pressure: you may understand the science perfectly and still struggle to express exactly how confident you are in a result, or to answer a reviewer without sounding either defensive or overly apologetic.",
    },
    {
      type: 'p',
      text: 'Scientific English is a narrow, conventional register. That is an advantage. Once you learn its core patterns, they transfer from paper to paper and field to field. This article focuses on those patterns: structure, tense, hedging, concise style, peer review and spoken communication.',
    },
    { type: 'h2', id: 'structure-of-a-paper', text: 'The structure of a research paper' },
    {
      type: 'p',
      text: 'Many journals use some version of the IMRaD structure: Introduction, Methods, Results and Discussion. Each section has a typical job and typical language. Knowing these jobs helps you choose the right phrases and avoid repeating content across sections.',
    },
    {
      type: 'table',
      head: ['Section', 'Main job', 'Typical phrases'],
      rows: [
        ['Introduction', 'Establish the field, identify a gap, state the aim', 'Little is known about… / This study aims to…'],
        ['Methods', 'Describe what was done so others can repeat it', 'Samples were collected… / Data were analysed using…'],
        ['Results', 'Report findings without interpreting them at length', 'X increased significantly… / No difference was observed…'],
        ['Discussion', 'Interpret, compare with other work, state limitations', 'These findings suggest… / One possible explanation is…'],
      ],
    },
    {
      type: 'p',
      text: 'Always check the author guidelines of your target journal: section names, word limits and conventions vary between fields.',
    },
    { type: 'h2', id: 'choosing-tenses', text: 'Choosing the right tense' },
    {
      type: 'p',
      text: 'Tense choice in scientific writing is not random. It signals whether something is established knowledge, a specific past action, or a current interpretation. The general tendencies below are widely used, although individual journals and fields have their own habits.',
    },
    {
      type: 'table',
      head: ['Use', 'Tense', 'Example'],
      rows: [
        ['Generally accepted facts', 'Present simple', 'Water boils at a lower temperature at altitude.'],
        ['What you did in your study', 'Past simple', 'We measured the samples at 24-hour intervals.'],
        ['A body of previous research', 'Present perfect', 'Several studies have examined this pathway.'],
        ['What a specific figure shows', 'Present simple', 'Figure 3 shows the distribution of…'],
        ['Your interpretation', 'Present simple + modal', 'This may reflect a change in…'],
      ],
    },
    {
      type: 'p',
      text: 'For a fuller overview of the forms themselves, see our article on the [twelve English tense-aspect forms](/blog/twelve-english-tense-aspect-forms) and the [English tenses resource](/resources/english-tenses).',
    },
    { type: 'h2', id: 'hedging-language', text: 'Hedging: expressing the right level of certainty' },
    {
      type: 'p',
      text: "**Hedging** means adjusting the strength of a claim so that it matches the evidence. It is not weakness or vagueness. A reviewer who reads *this proves* where the data only support *this suggests* will question your judgement. Equally, too many hedges in one sentence (*it might possibly perhaps be suggested*) make the text hard to read and hide your actual position.",
    },
    { type: 'h3', text: 'A scale of certainty' },
    {
      type: 'examples',
      items: [
        { text: 'These results demonstrate that…', note: 'Strong: use only when the evidence is direct and robust.' },
        { text: 'These results indicate that…', note: 'Fairly strong.' },
        { text: 'These results suggest that…', note: 'Moderate: very common in discussions.' },
        { text: 'It is possible that…', note: 'Tentative.' },
        { text: 'One speculative explanation is that…', note: 'Very tentative: clearly marked as speculation.' },
      ],
    },
    { type: 'h3', text: 'Hedging tools' },
    {
      type: 'ul',
      items: [
        '**Modal verbs:** *may*, *might*, *could* (*This could explain the delay*).',
        '**Lexical verbs:** *appear*, *seem*, *tend to* (*The effect appears to be dose-dependent*).',
        '**Adverbs:** *possibly*, *likely*, *partly*, *largely*.',
        '**Limiting phrases:** *in this sample*, *under these conditions*, *to our knowledge*.',
      ],
    },
    {
      type: 'tip',
      title: 'One hedge per claim',
      text: 'A useful rule of thumb is one hedging device per claim. *The effect may be partly due to temperature* is clear. *The effect may possibly be partly due to temperature* is not more careful, just harder to read.',
    },
    { type: 'h2', id: 'clear-concise-style', text: 'Writing clearly and concisely' },
    {
      type: 'p',
      text: 'Reviewers and readers are busy. Clear sentences help your science get a fair reading. A few habits make a large difference:',
    },
    {
      type: 'ul',
      items: [
        '**Put the main information early** in the sentence: subject and verb close together.',
        '**Prefer verbs to heavy nouns:** *we analysed* rather than *an analysis was performed by us*.',
        '**Use the active voice where your field accepts it:** *We found* is common in many journals; the passive remains standard for many method descriptions.',
        "**Cut empty phrases:** *in order to* → *to*; *due to the fact that* → *because*; *it is important to note that* → often nothing.",
        '**Keep terminology consistent:** if you call something a *sample* in the methods, do not call it a *specimen* in the results.',
      ],
    },
    {
      type: 'examples',
      items: [
        { text: 'Before: It was observed that there was an increase in the levels of expression.', note: 'Wordy, abstract.' },
        { text: 'After: Expression levels increased.', note: 'Same meaning, five words.' },
      ],
    },
    { type: 'h2', id: 'responding-to-reviewers', text: 'Responding to reviewers' },
    {
      type: 'p',
      text: "A response letter is a professional conversation. The aim is to show that you took every comment seriously, made changes where justified, and explained politely where you disagree. Quote each comment, respond directly, and point to the exact location of any change.",
    },
    {
      type: 'examples',
      items: [
        { text: 'We thank the reviewer for this helpful comment.' },
        { text: 'We have revised the paragraph accordingly (page 6, lines 112–118).' },
        { text: 'We agree that this point needed clarification and have added…' },
        { text: 'We respectfully disagree, because…' },
        { text: 'This is beyond the scope of the present study; however, we have added it as a limitation.' },
      ],
    },
    {
      type: 'p',
      text: "Avoid excessive apology (*We are very sorry for this terrible mistake*) and avoid sounding dismissive (*The reviewer has misunderstood*). Something like *We have clarified this point, as the original wording may have been ambiguous* acknowledges the issue without blaming anyone.",
    },
    { type: 'h2', id: 'talking-about-research', text: 'Talking about your research' },
    {
      type: 'p',
      text: "Spoken scientific English is less formal than written English. At conferences, poster sessions and lab meetings, people use shorter sentences, contractions and everyday verbs. Prepare a 30-second description of your project that a researcher from a neighbouring field could follow.",
    },
    {
      type: 'examples',
      items: [
        { text: "I work on… Basically, we're trying to find out whether…" },
        { text: "What we've found so far is that…" },
        { text: "That's a good question. I don't think we have data on that yet, but…" },
        { text: 'Could you tell me a bit more about your approach?' },
      ],
    },
    {
      type: 'p',
      text: 'Pronunciation matters most for the key terms of your field. Record yourself saying your ten most frequent technical words and check word stress against a dictionary: a misplaced stress can make a familiar word unrecognisable. Our [pronunciation resources](/resources/pronunciation) explain stress patterns. For conference talks, see [how to prepare an academic presentation in English](/blog/prepare-academic-presentation-in-english).',
    },
    { type: 'h2', id: 'collaboration-emails', text: 'Emails for collaboration' },
    {
      type: 'examples',
      items: [
        { text: 'I read your recent paper on… with great interest.' },
        { text: 'I am writing to ask whether you would be open to sharing the dataset used in…' },
        { text: 'Would you be available for a short call in the next two weeks?' },
        { text: 'Please find attached the revised draft. The main changes are in sections 2 and 4.' },
      ],
    },
    { type: 'h2', id: 'weekly-practice', text: 'A weekly practice plan' },
    {
      type: 'ol',
      items: [
        '**Build a phrase bank:** each week, copy five useful sentences from well-written papers in your field into a document, organised by section (introduction, methods, and so on). Reuse the structure, never the content.',
        '**Hedging drill:** take three claims from your own draft and rewrite each at two different levels of certainty. Decide which level the data really support.',
        '**Cut 10%:** choose one paragraph and reduce its length by about a tenth without losing information.',
        '**Speak:** explain one figure from your work aloud in two minutes and record it.',
      ],
    },
    {
      type: 'p',
      text: "Scientific English is learned through repeated, focused use. You do not need literary style; you need accurate, readable sentences and a sense of how strongly to claim. Both can be practised deliberately, a paragraph at a time.",
    },
  ],
};
