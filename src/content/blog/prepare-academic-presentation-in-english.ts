import type { Article } from '@/types/content';

export const article: Article = {
  slug: 'prepare-academic-presentation-in-english',
  title: 'How to Prepare an Academic Presentation in English',
  description:
    'Plan, script and rehearse an academic presentation in English, with signposting phrases, slide tips, pronunciation checks and phrases for handling questions.',
  category: 'academic',
  author: 'PARLANCE Team',
  published: '2026-11-30',
  updated: '2026-11-30',
  cta: 'english',
  toc: true,
  related: [
    'english-for-university-students',
    'english-for-scientific-researchers',
    'improve-english-pronunciation',
  ],
  keywords: [
    'academic presentation in english',
    'signposting language for presentations',
    'presentation phrases in english',
    'how to answer questions after a presentation',
    'conference presentation tips',
  ],
  body: [
    {
      type: 'p',
      text: "Giving a presentation in a second language combines two difficult things: public speaking and real-time language production. The fear is usually not about the content, which you know well, but about losing a word, misunderstanding a question, or being judged on your accent. Careful preparation reduces all three risks. This guide takes you from the first plan to the final question, with phrases you can adapt to a seminar, thesis defence or conference talk.",
    },
    { type: 'h2', id: 'plan-for-listeners', text: 'Plan for listeners, not readers' },
    {
      type: 'p',
      text: 'A presentation is not an essay read aloud. Listeners cannot go back a page, so they need fewer ideas, more repetition and a very clear structure. Before writing any slides, answer three questions in one sentence each:',
    },
    {
      type: 'ol',
      items: [
        '**Who is in the audience?** Specialists in your exact topic, a mixed department, or students?',
        '**What is the one message** you want them to remember tomorrow?',
        '**What do they need to know** to understand that message, and what can you leave out?',
      ],
    },
    {
      type: 'p',
      text: 'A common structure for a 15–20 minute talk is: introduction and motivation, background, method or approach, main findings or argument, implications, and conclusion. Keep the number of main points small, typically three, so you can announce them at the start and return to them at the end.',
    },
    { type: 'h2', id: 'signposting-language', text: 'Signposting language: guiding your audience' },
    {
      type: 'p',
      text: '**Signposting** phrases tell the audience where they are in your talk. They are especially valuable in a second language because they are short, predictable and easy to memorise, and they give you a moment to think about what comes next.',
    },
    {
      type: 'table',
      head: ['Function', 'Phrases'],
      rows: [
        ['Opening', "Good morning, everyone. Thank you for coming. Today I'm going to talk about…"],
        ['Outlining', "I've divided my talk into three parts. First, … Then, … Finally, …"],
        ['Moving on', "That brings me to my second point. / Let's now turn to…"],
        ['Referring to a slide', 'As you can see in this graph, … / This table compares…'],
        ['Emphasising', 'What is particularly interesting here is… / I want to stress that…'],
        ['Giving an example', 'To illustrate this, … / A good example is…'],
        ['Summarising a section', 'So, to sum up this part, …'],
        ['Concluding', "To conclude, … / The main takeaway is… / Thank you. I'd be happy to take any questions."],
      ],
    },
    {
      type: 'tip',
      title: 'Choose one phrase per function',
      text: 'You do not need ten ways to say *moving on*. Pick one phrase for each function, write it in your notes, and use it consistently. Fluency comes from familiarity, not variety.',
    },
    { type: 'h2', id: 'designing-slides', text: 'Designing slides that support you' },
    {
      type: 'p',
      text: 'Good slides help a non-native speaker in two ways: they remind you of what to say, and they give the audience a visual anchor if your pronunciation of a word is unclear.',
    },
    {
      type: 'ul',
      items: [
        '**One idea per slide**, with a title that states the point (*Temperature affects growth rate*) rather than a topic (*Results*).',
        '**Key words, not full sentences.** If the slide contains your script, the audience reads instead of listening.',
        '**Write difficult terms on the slide.** Names, technical words and numbers are easier to follow when they are visible.',
        '**Label graphs clearly** with axes and units, and be ready to say what the audience should notice.',
        '**Include a slide number** so people can refer to it during questions.',
      ],
    },
    { type: 'h2', id: 'script-or-notes', text: 'Script or notes? A middle path' },
    {
      type: 'p',
      text: 'Reading a full script usually sounds flat and breaks eye contact. Improvising entirely is risky in a second language. A practical compromise:',
    },
    {
      type: 'ol',
      items: [
        '**Write out the opening and closing in full** and learn them almost by heart. The first minute is when nerves are strongest.',
        '**Write the signposting sentences** between sections word for word.',
        '**Use bullet-point notes** for the content of each section, so you speak in your own words.',
        '**Prepare sentences for your key figures**: *This graph shows… The important thing to notice is…*',
      ],
    },
    {
      type: 'p',
      text: 'Write in spoken style: shorter sentences, active verbs, and *we* or *I* where appropriate. *We tested three conditions* is easier to say and to follow than *Three conditions were subjected to testing*.',
    },
    { type: 'h2', id: 'rehearsal-and-pronunciation', text: 'Rehearsal and pronunciation' },
    {
      type: 'p',
      text: 'Rehearsing aloud is the single most useful preparation step. Silent reading does not reveal the words you stumble on.',
    },
    {
      type: 'ol',
      items: [
        "**First run:** speak through the whole talk with your slides and time it. Most first runs are too long, so cut content rather than speaking faster.",
        '**Mark difficult words.** List every word you hesitated on. Check stress and pronunciation in a dictionary with audio.',
        '**Record yourself** on a phone. Listen once for clarity: are key words audible, are there long pauses in the wrong places?',
        '**Practise the transitions** several times. They are where speakers most often lose their way.',
        '**Do a final run** in front of a friend or colleague and ask them what your main message was.',
      ],
    },
    {
      type: 'examples',
      items: [
        { text: 'analysis: a-NA-ly-sis', note: 'Stress on the second syllable, not the first.' },
        { text: 'develop: de-VE-lop', note: 'Stress on the second syllable.' },
        { text: 'PHO-to-graph / pho-TO-gra-phy', note: 'The stress moves when the word changes form.' },
      ],
    },
    {
      type: 'p',
      text: 'Word stress usually matters more for being understood than individual sounds. Our [pronunciation resources](/resources/pronunciation) and the article on [improving English pronunciation](/blog/improve-english-pronunciation) explain how to practise it.',
    },
    { type: 'h2', id: 'handling-questions', text: 'Handling questions with confidence' },
    {
      type: 'p',
      text: 'Many speakers fear the question session more than the talk itself. Remember that you are allowed to ask for repetition, to take a moment, and to say you do not know. Doing these things politely is a sign of professionalism, not weakness.',
    },
    {
      type: 'table',
      head: ['Situation', 'Phrases'],
      rows: [
        ["You didn't hear or understand", 'Sorry, could you repeat the question? / Could you rephrase that, please?'],
        ['You need to check your understanding', "If I understand correctly, you're asking whether…"],
        ['You need time to think', "That's an interesting question. Let me think about that for a second."],
        ["You don't know the answer", "I'm afraid I don't know, but it's something I'd like to look into."],
        ['The question is outside your scope', "That's a little beyond the scope of this study, but…"],
        ['The question is long or complex', "Perhaps we could discuss that in more detail after the session."],
      ],
    },
    {
      type: 'tip',
      title: 'Anticipate the obvious questions',
      text: 'Write down five questions you expect, including the uncomfortable ones about limitations, and prepare a two-sentence answer for each. Backup slides with extra data can be very helpful here.',
    },
    { type: 'h2', id: 'common-mistakes', text: 'Common mistakes' },
    {
      type: 'ul',
      items: [
        '**Too much content** for the time slot, leading to rushed speech at the end.',
        '**Apologising for your English** at the start. It draws attention to a problem the audience may not notice.',
        '**Reading the slides aloud** word for word.',
        '**Speaking faster when nervous.** Deliberately slow down and pause after each key point.',
        '**No clear ending.** A talk that stops with *So… that\'s it* loses impact. End with your main message, then thank the audience.',
      ],
    },
    { type: 'h2', id: 'preparation-timeline', text: 'A one-week preparation timeline' },
    {
      type: 'table',
      head: ['Day', 'Task'],
      rows: [
        ['1', 'Define audience, main message and three key points'],
        ['2', 'Draft slides with point-stating titles'],
        ['3', 'Write opening, closing and transitions in full; notes for the rest'],
        ['4', 'First timed rehearsal; cut content; list difficult words'],
        ['5', 'Pronunciation work on key terms; record and listen'],
        ['6', 'Prepare answers to likely questions; rehearse with a listener'],
        ['7', 'One calm final run, then rest'],
      ],
    },
    {
      type: 'p',
      text: "A clear structure, a small set of reliable phrases and several spoken rehearsals will carry you through most academic presentations. For the wider academic context, read our guides to [English for university students](/blog/english-for-university-students) and [English for scientific researchers](/blog/english-for-scientific-researchers).",
    },
  ],
};
