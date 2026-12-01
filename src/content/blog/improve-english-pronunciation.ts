import type { Article } from '@/types/content';

export const article: Article = {
  slug: 'improve-english-pronunciation',
  title: 'How to Improve Your English Pronunciation',
  description:
    "Improve English pronunciation step by step: word stress, the schwa, tricky sounds, -ed endings and connected speech, with minimal pairs and a daily plan.",
  category: 'pronunciation',
  author: 'PARLANCE Team',
  published: '2026-11-30',
  updated: '2026-11-30',
  cta: 'resources',
  toc: true,
  related: ['develop-conversational-confidence', 'prepare-academic-presentation-in-english', 'practise-english-every-day'],
  keywords: [
    'improve English pronunciation',
    'English pronunciation practice',
    'English word stress rules',
    'minimal pairs English',
    'how to pronounce -ed endings',
  ],
  body: [
    {
      type: 'p',
      text: "Good pronunciation is not about sounding like a native speaker. It is about being understood easily, without listeners having to work hard to follow you. Many learners focus on individual sounds, but stress, rhythm and connected speech often matter more for clarity. This guide covers both, with exercises you can start today.",
    },
    { type: 'h2', id: 'set-the-right-goal', text: 'Set the right goal: clarity, not perfection' },
    {
      type: 'p',
      text: "Accents are normal. Millions of people use English every day with accents from all over the world and are perfectly understood. Your aim is **intelligibility**: pronouncing English so that people understand you on the first try. This changes your priorities. A slightly non-native vowel rarely causes problems; stressing the wrong syllable of a word often does.",
    },
    { type: 'h2', id: 'word-stress', text: 'Word stress: the most important skill' },
    {
      type: 'p',
      text: "In English words of two or more syllables, one syllable is stressed: louder, longer and higher in pitch. Put the stress in the wrong place and a word you know perfectly can become unrecognisable to a listener.",
    },
    {
      type: 'examples',
      items: [
        { text: 'PHOtograph – phoTOgrapher – photoGRAphic', note: 'Stress moves with the suffix' },
        { text: 'COMfortable', note: 'Three syllables in natural speech: COMF-ta-ble' },
        { text: 'deVElop, deVElopment', note: 'Not DE-ve-lop' },
        { text: 'a REcord (noun) – to reCORD (verb)', note: 'Stress changes the word class' },
      ],
    },
    {
      type: 'p',
      text: "That last pattern applies to many two-syllable words: nouns tend to be stressed on the first syllable and verbs on the second (*a PREsent / to preSENT, an OBject / to obJECT*). It is a tendency rather than a rule, but it covers many common pairs.",
    },
    {
      type: 'tip',
      title: 'Learn stress with every new word',
      text: "When you add a word to your notebook, mark the stressed syllable in capitals or with an underline. A dictionary shows stress with a mark (ˈ) before the stressed syllable. Learning it once is far easier than fixing a habit later.",
    },
    { type: 'h2', id: 'the-schwa', text: 'The schwa: the most common vowel in English' },
    {
      type: 'p',
      text: "The schwa /ə/ is a short, relaxed “uh” sound. It appears in unstressed syllables everywhere: the *a* in *about*, the *e* in *taken*, the *o* in *police*, the *er* in *teacher* (in British English). Many learners pronounce every vowel fully, as written, which makes their English sound choppy and unnatural.",
    },
    {
      type: 'examples',
      items: [
        { text: 'banana → /bəˈnɑːnə/', note: 'Only the middle “a” is a full vowel' },
        { text: 'I want to go → I want /tə/ go', note: 'Small words become weak' },
        { text: 'a cup of tea → a cup /əv/ tea' },
      ],
    },
    {
      type: 'p',
      text: "Function words such as *to, of, for, and, a, the, can, was* usually take their weak form in normal speech. Using these weak forms is a big step towards natural rhythm.",
    },
    { type: 'h2', id: 'rhythm-and-sentence-stress', text: 'Rhythm and sentence stress' },
    {
      type: 'p',
      text: "English rhythm is built on stressed words. Content words (nouns, main verbs, adjectives, adverbs) are usually stressed; function words are reduced. This creates a pattern of strong and weak beats.",
    },
    {
      type: 'examples',
      items: [
        { text: 'I WANT to BUY a NEW CAR.' },
        { text: 'She’s GOing to the SHOPS after WORK.' },
      ],
    },
    {
      type: 'p',
      text: "Stress also carries meaning. Moving the main stress changes what you emphasise: *I didn’t take your PEN* (I took something else) versus *I didn’t take YOUR pen* (I took someone else’s).",
    },
    { type: 'h2', id: 'tricky-sounds', text: 'Tricky sounds and minimal pairs' },
    {
      type: 'p',
      text: "Which sounds are difficult depends on your first language. Minimal pairs, words that differ by only one sound, are the best way to train both your ear and your mouth. Here are pairs that challenge many learners:",
    },
    {
      type: 'table',
      head: ['Sounds', 'Minimal pairs', 'Tip'],
      rows: [
        ['/ɪ/ vs /iː/', 'ship – sheep, live – leave, fill – feel', '/iː/ is longer, with lips spread'],
        ['/æ/ vs /ʌ/', 'cat – cut, bag – bug, hat – hut', '/æ/ has the mouth more open'],
        ['/θ/ vs /s/ or /t/', 'think – sink, three – tree', 'Tongue tip lightly between the teeth'],
        ['/ð/ vs /d/ or /z/', 'they – day, breathe – breeze', 'Like /θ/ but with voice'],
        ['/v/ vs /w/', 'vest – west, vine – wine', '/v/ uses the top teeth on the lower lip'],
        ['/l/ vs /r/', 'light – right, collect – correct', 'For /r/, the tongue does not touch the roof of the mouth'],
      ],
    },
    {
      type: 'p',
      text: "Practise in three stages: listen and identify which word you hear, say each word slowly, then put both words in a sentence (*The sheep is on the ship*). Our [pronunciation resource](/resources/pronunciation) has audio you can use for this.",
    },
    { type: 'h2', id: 'ed-endings', text: 'The three sounds of -ed' },
    {
      type: 'p',
      text: "The regular past ending *-ed* has three pronunciations, depending on the final sound of the verb. Adding an extra syllable where there should not be one (*walk-ed*) is a very common error.",
    },
    {
      type: 'table',
      head: ['Pronunciation', 'After', 'Examples'],
      rows: [
        ['/ɪd/ (extra syllable)', '/t/ or /d/', 'wanted, needed, decided'],
        ['/t/', 'voiceless sounds: /p, k, s, ʃ, tʃ, f/', 'stopped, worked, missed, washed, watched, laughed'],
        ['/d/', 'voiced sounds and vowels', 'played, called, lived, opened, cleaned'],
      ],
    },
    {
      type: 'p',
      text: "Remember that the rule follows the final **sound**, not the spelling: *laughed* ends in an /f/ sound, so it is pronounced /lɑːft/ or /læft/. For irregular past forms, which do not follow this pattern at all, see our [irregular verbs list](/resources/english-irregular-verbs).",
    },
    { type: 'h2', id: 'connected-speech', text: 'Connected speech' },
    {
      type: 'p',
      text: "In natural speech, words flow together. Understanding these changes helps your listening as much as your speaking.",
    },
    {
      type: 'ul',
      items: [
        "**Linking**: a final consonant joins the next vowel: *turn‿off* sounds like *tur-noff*, *pick‿it‿up* like *pi-ki-tup*.",
        "**Linking /r/** (British English): *far away*, *where is*, with the r pronounced when a vowel follows.",
        "**Elision**: sounds disappear in clusters: *next day* often sounds like *nex day*, *last night* like *las night*.",
        "**Contractions**: *I’m, you’re, it’s, don’t, can’t, I’ll*. Using them in speech sounds natural; avoiding them makes you sound formal or stiff.",
      ],
    },
    { type: 'h2', id: 'daily-practice-plan', text: 'A 10-minute daily practice plan' },
    {
      type: 'ol',
      items: [
        "**2 minutes**: warm up with one minimal pair set. Say each pair five times slowly, then quickly.",
        "**3 minutes**: shadow a short audio clip, copying stress and rhythm rather than individual sounds.",
        "**3 minutes**: read a paragraph aloud and record it. Mark the stressed words beforehand.",
        "**2 minutes**: listen back and pick *one* thing to improve tomorrow.",
      ],
    },
    {
      type: 'tip',
      title: 'Record yourself',
      text: "We hear our own voice differently while speaking. A recording reveals stress mistakes and missing sounds you cannot notice in the moment. Compare your recording with the original audio, line by line, and focus on one feature at a time.",
    },
    {
      type: 'p',
      text: "Pronunciation improves through regular, focused practice, not occasional long sessions. A few minutes every day on stress, rhythm and your personal problem sounds will make a noticeable difference in how easily people understand you. If you are preparing to speak in front of an audience, our guide to [preparing an academic presentation in English](/blog/prepare-academic-presentation-in-english) shows how to apply these skills under pressure.",
    },
  ],
};
