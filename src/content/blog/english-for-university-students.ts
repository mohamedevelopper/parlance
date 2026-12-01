import type { Article } from '@/types/content';

export const article: Article = {
  slug: 'english-for-university-students',
  title: 'English for University Students: Lectures, Seminars, Essays and Emails',
  description:
    'A practical guide to university English: following lectures, speaking in seminars, reading and writing academic texts, and emailing professors politely.',
  category: 'academic',
  author: 'PARLANCE Team',
  published: '2026-11-30',
  updated: '2026-11-30',
  cta: 'english',
  toc: true,
  related: [
    'prepare-academic-presentation-in-english',
    'english-for-scientific-researchers',
    'practise-english-every-day',
  ],
  keywords: [
    'english for university students',
    'academic english phrases',
    'how to email a professor in english',
    'seminar discussion phrases',
    'academic writing tips for non-native speakers',
  ],
  body: [
    {
      type: 'p',
      text: "Studying in English is not the same as speaking English. Many students who chat comfortably with friends find that lectures move too fast, seminar discussions are over before they have formed a sentence, and essays come back covered in comments about tone and structure. The good news is that university English is a fairly predictable variety of the language. The same phrases, text structures and conventions appear again and again, so you can learn them deliberately instead of hoping they arrive by exposure.",
    },
    {
      type: 'p',
      text: 'This guide covers the five situations that matter most: lectures, seminars, reading, writing and emails. Each section gives you phrases to use, mistakes to avoid and a short exercise.',
    },
    { type: 'h2', id: 'what-changes-at-university', text: 'What changes at university' },
    {
      type: 'p',
      text: 'Everyday English rewards speed and friendliness. Academic English rewards **precision, caution and visible structure**. Your lecturers expect you to signal how ideas relate (*however*, *as a result*, *in contrast*), to distinguish evidence from opinion, and to credit other people for their ideas. None of this requires advanced grammar. It requires a set of habits.',
    },
    {
      type: 'table',
      head: ['Everyday English', 'Academic English'],
      rows: [
        ['This proves that…', 'This suggests that… / This is consistent with…'],
        ['Lots of people think…', 'A number of authors have argued that…'],
        ['But', 'However, / Nevertheless,'],
        ['Get better', 'Improve / Increase'],
        ['I think it is wrong.', 'This argument appears to overlook…'],
      ],
    },
    {
      type: 'p',
      text: 'If you are not sure where your general level sits, the [level quiz](/resources/level-quiz) gives you a rough starting point. Most degree programmes expect students to work comfortably at around [B2](/levels/b2) and to move towards [C1](/levels/c1) during their studies.',
    },
    { type: 'h2', id: 'following-lectures', text: 'Following lectures and taking notes' },
    {
      type: 'p',
      text: 'Lecturers rarely read from a script, but they almost always use **signposting language** to show where they are going. If you train your ear to catch these signals, you can follow the structure even when you miss individual words.',
    },
    {
      type: 'examples',
      items: [
        { text: "Today I'd like to look at three factors…", note: 'Announces the structure: write 1, 2, 3 in your notes.' },
        { text: "Let's move on to…", note: 'New section: start a new heading.' },
        { text: 'The key point here is…', note: 'Likely to appear in an exam.' },
        { text: "As I mentioned last week…", note: 'Link to earlier content: check your previous notes.' },
        { text: "To put it another way…", note: 'A rephrasing: useful if you missed the first version.' },
        { text: "I'll come back to this later.", note: 'Leave space in your notes.' },
      ],
    },
    {
      type: 'p',
      text: 'Do not try to write everything down. Use a simple two-column method: on the left, key terms and headings; on the right, short explanations, abbreviations and arrows. After the lecture, spend ten minutes filling the gaps from the slides or reading list while your memory is still fresh.',
    },
    {
      type: 'tip',
      title: 'Preview before you listen',
      text: 'Read the slides or the first pages of the assigned reading before the lecture and list five to ten technical terms. Hearing a word you have already seen is far easier than decoding it for the first time at speaking speed. For general listening practice, see our [listening resources](/resources/listening).',
    },
    { type: 'h2', id: 'speaking-in-seminars', text: 'Speaking in seminars and group work' },
    {
      type: 'p',
      text: 'Seminars are where many international students go quiet, usually not because they lack ideas but because they lack a quick way into the conversation. Having a few ready-made phrases solves most of the problem. You do not need a perfect sentence; you need an opening that buys you two seconds to think.',
    },
    { type: 'h3', text: 'Joining the discussion' },
    {
      type: 'examples',
      items: [
        { text: 'Can I add something to that?' },
        { text: "I'd like to pick up on what Sara said about…" },
        { text: 'Going back to the reading for a moment…' },
      ],
    },
    { type: 'h3', text: 'Agreeing and disagreeing politely' },
    {
      type: 'examples',
      items: [
        { text: "I see your point, but I'm not sure it applies to…" },
        { text: "That's true to some extent. However, the author also argues…" },
        { text: 'I agree, and I think the data in table 2 supports that.' },
      ],
    },
    { type: 'h3', text: 'Asking for clarification' },
    {
      type: 'examples',
      items: [
        { text: 'Sorry, could you say a bit more about what you mean by…?' },
        { text: 'Do you mean that… or that…?' },
        { text: 'Could you give an example?' },
      ],
    },
    {
      type: 'p',
      text: 'A practical rule: aim to speak once in the first ten minutes of every seminar. The longer you wait, the harder it becomes. Prepare one question or comment on the reading in advance and write it in your notes so you can use it early.',
    },
    { type: 'h2', id: 'reading-academic-texts', text: 'Reading academic texts efficiently' },
    {
      type: 'p',
      text: 'Reading lists are long, and reading every word of every text is rarely realistic, even for native speakers. Academic texts are built to be read strategically.',
    },
    {
      type: 'ol',
      items: [
        '**Read the abstract or introduction** to find the main argument or research question.',
        '**Read the conclusion** to see what the author claims to have shown.',
        '**Skim the headings and first sentences** of each section to map the structure.',
        '**Read closely** only the sections that matter for your essay or seminar.',
        "**Write a three-sentence summary** in your own words: the question, the answer, and one limitation.",
      ],
    },
    {
      type: 'p',
      text: 'Keep a personal vocabulary list of academic words you meet repeatedly: *assume*, *significant*, *framework*, *derive*, *approach*, *evidence*. Note each word with the full sentence where you found it, because the surrounding words (*provide evidence for*, *adopt an approach*) are often what you need when you write.',
    },
    { type: 'h2', id: 'writing-essays', text: 'Writing essays and reports' },
    {
      type: 'p',
      text: 'Academic writing in English tends to be direct in structure. The reader expects to know your position early, to see one main idea per paragraph, and to find that each paragraph links clearly to the question.',
    },
    {
      type: 'ul',
      items: [
        '**Introduction:** context, the question, your position, and a short outline (*This essay first examines…, then…*).',
        '**Body paragraphs:** a topic sentence, evidence, your analysis of that evidence, and a link back to the argument.',
        "**Conclusion:** answer the question directly, summarise the main points, and avoid introducing new evidence.",
      ],
    },
    { type: 'h3', text: 'Paraphrasing and citing' },
    {
      type: 'p',
      text: "Universities treat copying without attribution very seriously, even when it is accidental. Changing a few words in a sentence is not paraphrasing. A safer method: read the passage, close the source, write the idea from memory in your own structure, then check that you have kept the meaning and added a citation in the style your department requires.",
    },
    {
      type: 'examples',
      items: [
        { text: 'According to Author (year), …' },
        { text: 'Author (year) argues that…' },
        { text: 'This view is challenged by…' },
        { text: 'Similar findings are reported in…' },
      ],
    },
    {
      type: 'tip',
      title: 'Grammar check before submission',
      text: 'Read your essay once only for verb tenses. Literature reviews often mix the present simple (*Smith argues*) and the present perfect (*several studies have shown*). Our [English tenses guide](/resources/english-tenses) summarises when each form is used.',
    },
    { type: 'h2', id: 'emailing-professors', text: 'Emailing professors and staff' },
    {
      type: 'p',
      text: 'An email to a lecturer should be short, polite and easy to answer. Use a clear subject line, a formal greeting, one purpose per email, and a specific request.',
    },
    {
      type: 'examples',
      items: [
        { text: 'Subject: Question about Essay 2 deadline – ECON101' },
        { text: 'Dear Dr Hassan,' },
        { text: "I am a first-year student in your Tuesday seminar group. I am writing to ask whether it would be possible to have a short extension for Essay 2, as I have been unwell this week. I can provide a medical note if needed." },
        { text: 'Thank you for your time.' },
        { text: 'Kind regards, Amina Benali (student number 123456)' },
      ],
    },
    {
      type: 'ul',
      items: [
        "Avoid *Hi teacher* or no greeting at all. Use the person's title and surname unless they have invited you to use their first name.",
        "Replace demands (*I want*, *Send me*) with requests (*Would it be possible to…?*, *Could you let me know…?*).",
        'Check the course page first so you do not ask a question that is already answered there.',
        'If you get no reply after a few working days, a brief, polite follow-up is acceptable.',
      ],
    },
    { type: 'h2', id: 'common-mistakes', text: 'Common mistakes to avoid' },
    {
      type: 'ul',
      items: [
        '**Overclaiming:** *This proves* when the evidence only *suggests*.',
        '**Informal vocabulary in essays:** *a lot of*, *stuff*, *really big*, contractions such as *don\'t*.',
        '**Very long sentences** translated from your first language. Two clear sentences are better than one confusing one.',
        '**Silence in seminars** while waiting for a perfect contribution.',
        '**Learning words without their partners:** knowing *conclusion* but not *draw a conclusion* or *reach a conclusion*.',
      ],
    },
    { type: 'h2', id: 'weekly-routine', text: 'A realistic weekly routine' },
    {
      type: 'table',
      head: ['When', 'Activity', 'Time'],
      rows: [
        ['Before each lecture', 'Preview slides, list key terms', '10 minutes'],
        ['After each lecture', 'Complete notes, write a 3-line summary', '10–15 minutes'],
        ['Before each seminar', 'Prepare one question and one comment', '10 minutes'],
        ['Twice a week', 'Paraphrase one paragraph from a reading, then compare with the original', '15 minutes'],
        ['Once a week', 'Review your academic vocabulary list aloud, in full phrases', '15 minutes'],
      ],
    },
    {
      type: 'p',
      text: "**Mini-exercise:** take one paragraph from this week's reading. Write a two-sentence summary using one reporting verb (*argues*, *suggests*, *claims*) and one hedge (*may*, *appears to*). Then check: is the meaning the same, and is the structure genuinely yours?",
    },
    {
      type: 'p',
      text: 'University English is a skill you build one routine at a time. Start with the situation that worries you most, learn its five or six key phrases, and use them this week.',
    },
  ],
};
