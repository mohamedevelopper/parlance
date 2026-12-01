// The twelve English tense-aspect forms: structure, use, examples and a timeline description.
// Timeline positions go from 0 (far past) to 100 (far future); "now" is at 50.
import type { L10n } from '@/components/learning/tools/types';

export type TimeKey = 'present' | 'past' | 'future';
export type AspectKey = 'simple' | 'continuous' | 'perfect' | 'perfectContinuous';

export type TimelineMark =
  /** A completed action at one moment. */
  | { type: 'point'; at: number }
  /** Repeated actions (habits, routines). */
  | { type: 'repeat'; from: number; to: number }
  /** An action in progress (drawn as a wave). */
  | { type: 'progress'; from: number; to: number }
  /** A link from an earlier action up to a later moment (perfect aspect). */
  | { type: 'link'; from: number; to: number };

export type EnglishTense = {
  time: TimeKey;
  aspect: AspectKey;
  /** English name, e.g. "Present perfect continuous". */
  name: string;
  affirmative: string[];
  negative: string[];
  question: string[];
  use: L10n;
  examples: string[];
  marks: TimelineMark[];
  /** A reference moment other than "now" (past or future perfect, interrupted actions). */
  reference?: number;
};

export const TIMES: { key: TimeKey; label: L10n }[] = [
  { key: 'present', label: { en: 'Present', fr: 'Présent', ar: 'الحاضر' } },
  { key: 'past', label: { en: 'Past', fr: 'Passé', ar: 'الماضي' } },
  { key: 'future', label: { en: 'Future', fr: 'Futur', ar: 'المستقبل' } },
];

export const ASPECTS: { key: AspectKey; label: L10n }[] = [
  { key: 'simple', label: { en: 'Simple', fr: 'Simple', ar: 'البسيط' } },
  {
    key: 'continuous',
    label: { en: 'Continuous', fr: 'Progressif', ar: 'المستمر' },
  },
  {
    key: 'perfect',
    label: { en: 'Perfect', fr: 'Parfait (perfect)', ar: 'التام' },
  },
  {
    key: 'perfectContinuous',
    label: {
      en: 'Perfect continuous',
      fr: 'Parfait progressif',
      ar: 'التام المستمر',
    },
  },
];

export const englishTenses: EnglishTense[] = [
  {
    time: 'present',
    aspect: 'simple',
    name: 'Present simple',
    affirmative: ['I / you / we / they work.', 'He / she / it works.'],
    negative: ['I / you / we / they don’t (do not) work.', 'He / she / it doesn’t (does not) work.'],
    question: ['Do I / you / we / they work?', 'Does he / she / it work?'],
    use: {
      en: 'Habits and routines, facts that are always or generally true, and timetables. Add -s / -es with he, she and it.',
      fr: 'Habitudes et routines, faits toujours ou généralement vrais, horaires. On ajoute -s / -es avec he, she et it.',
      ar: 'للعادات والروتين، وللحقائق الصحيحة دائمًا أو عمومًا، وللجداول الزمنية. نضيف ‎-s / -es‎ مع he وshe وit.',
    },
    examples: ['She works in a hospital.', 'Water boils at 100 degrees Celsius.', 'The train leaves at 7.30 every morning.'],
    marks: [{ type: 'repeat', from: 12, to: 88 }],
  },
  {
    time: 'present',
    aspect: 'continuous',
    name: 'Present continuous',
    affirmative: ['I am (I’m) working.', 'He / she / it is working.', 'You / we / they are working.'],
    negative: ['I am not working.', 'He / she / it isn’t working.', 'You / we / they aren’t working.'],
    question: ['Am I working?', 'Is he / she / it working?', 'Are you / we / they working?'],
    use: {
      en: 'Actions happening now or around now, temporary situations, and fixed plans for the near future.',
      fr: 'Actions en cours maintenant ou en ce moment, situations temporaires, et projets déjà organisés pour un futur proche.',
      ar: 'للأفعال التي تحدث الآن أو في هذه الفترة، وللمواقف المؤقتة، وللخطط المرتّبة في المستقبل القريب.',
    },
    examples: ['I’m reading a really good book at the moment.', 'Look! It’s snowing.', 'We’re meeting Sara for lunch tomorrow.'],
    marks: [{ type: 'progress', from: 38, to: 62 }],
  },
  {
    time: 'present',
    aspect: 'perfect',
    name: 'Present perfect',
    affirmative: ['I / you / we / they have (’ve) worked.', 'He / she / it has (’s) worked.'],
    negative: ['I / you / we / they haven’t worked.', 'He / she / it hasn’t worked.'],
    question: ['Have I / you / we / they worked?', 'Has he / she / it worked?'],
    use: {
      en: 'A past action connected to now: life experience (time not stated), a recent result, or a situation that started in the past and continues (with for / since). Not with a finished time like “yesterday”.',
      fr: 'Action passée liée au présent : expérience de vie (sans date), résultat récent, ou situation commencée dans le passé qui continue (avec for / since). Jamais avec un moment terminé comme « yesterday ».',
      ar: 'لفعل ماضٍ مرتبط بالحاضر: تجربة حياتية دون ذكر الوقت، أو نتيجة حديثة، أو حالة بدأت في الماضي وما زالت مستمرة (مع for / since). لا يُستعمل مع زمن منتهٍ مثل «yesterday».',
    },
    examples: ['I have visited Morocco twice.', 'She has lost her keys, so she can’t get in.', 'We have lived here since 2019.'],
    marks: [
      { type: 'link', from: 18, to: 50 },
      { type: 'point', at: 30 },
    ],
  },
  {
    time: 'present',
    aspect: 'perfectContinuous',
    name: 'Present perfect continuous',
    affirmative: ['I / you / we / they have been working.', 'He / she / it has been working.'],
    negative: ['I / you / we / they haven’t been working.', 'He / she / it hasn’t been working.'],
    question: ['Have I / you / we / they been working?', 'Has he / she / it been working?'],
    use: {
      en: 'An activity that started in the past and is still going on (or has just stopped), stressing its duration or a visible result.',
      fr: 'Activité commencée dans le passé qui continue encore (ou vient de s’arrêter), en insistant sur la durée ou sur un résultat visible.',
      ar: 'لنشاط بدأ في الماضي وما زال مستمرًا (أو توقف للتوّ)، مع التركيز على مدّته أو على نتيجة ظاهرة.',
    },
    examples: ['I have been learning French for two years.', 'It has been raining all morning.', 'Why are you out of breath? Have you been running?'],
    marks: [{ type: 'progress', from: 18, to: 50 }],
  },
  {
    time: 'past',
    aspect: 'simple',
    name: 'Past simple',
    affirmative: ['I / you / he / she / we / they worked.', 'Irregular verbs: I went, she saw…'],
    negative: ['I / you / he / she / we / they didn’t (did not) work.'],
    question: ['Did I / you / he / she / we / they work?'],
    use: {
      en: 'A finished action or situation at a definite time in the past, often with yesterday, last week, in 2010, ago. Use the base form after did / didn’t.',
      fr: 'Action ou situation terminée à un moment précis du passé, souvent avec yesterday, last week, in 2010, ago. Après did / didn’t, le verbe reste à la base verbale.',
      ar: 'لفعل أو حالة انتهت في وقت محدد في الماضي، غالبًا مع yesterday وlast week وin 2010 وago. بعد did / didn’t يأتي الفعل في صيغته الأصلية.',
    },
    examples: ['We watched a film last night.', 'He didn’t call me yesterday.', 'Did you go to the market on Saturday?'],
    marks: [{ type: 'point', at: 26 }],
  },
  {
    time: 'past',
    aspect: 'continuous',
    name: 'Past continuous',
    affirmative: ['I / he / she / it was working.', 'You / we / they were working.'],
    negative: ['I / he / she / it wasn’t working.', 'You / we / they weren’t working.'],
    question: ['Was I / he / she / it working?', 'Were you / we / they working?'],
    use: {
      en: 'An action in progress at a moment in the past, often interrupted by a shorter action in the past simple, or the background of a story.',
      fr: 'Action en cours à un moment du passé, souvent interrompue par une action courte au past simple, ou décor d’un récit.',
      ar: 'لفعل كان جاريًا في لحظة من الماضي، وغالبًا ما يقطعه فعل قصير في الماضي البسيط، أو لوصف خلفية القصة.',
    },
    examples: ['I was cooking when the phone rang.', 'At eight o’clock yesterday, they were having dinner.', 'The sun was shining and the birds were singing.'],
    marks: [
      { type: 'progress', from: 12, to: 38 },
      { type: 'point', at: 26 },
    ],
    reference: 26,
  },
  {
    time: 'past',
    aspect: 'perfect',
    name: 'Past perfect',
    affirmative: ['I / you / he / she / we / they had (’d) worked.'],
    negative: ['I / you / he / she / we / they hadn’t worked.'],
    question: ['Had I / you / he / she / we / they worked?'],
    use: {
      en: 'An action completed before another moment or action in the past: “the past of the past”.',
      fr: 'Action terminée avant un autre moment ou une autre action du passé : « le passé du passé ».',
      ar: 'لفعل اكتمل قبل لحظة أو فعل آخر في الماضي: «ماضي الماضي».',
    },
    examples: ['When we arrived, the film had already started.', 'She had never seen the sea before that trip.', 'I couldn’t pay because I had left my wallet at home.'],
    marks: [
      { type: 'point', at: 14 },
      { type: 'link', from: 14, to: 34 },
    ],
    reference: 34,
  },
  {
    time: 'past',
    aspect: 'perfectContinuous',
    name: 'Past perfect continuous',
    affirmative: ['I / you / he / she / we / they had been working.'],
    negative: ['I / you / he / she / we / they hadn’t been working.'],
    question: ['Had I / you / he / she / we / they been working?'],
    use: {
      en: 'An activity that had been in progress for some time up to a moment in the past, often explaining a past situation.',
      fr: 'Activité qui durait depuis un certain temps jusqu’à un moment du passé, souvent pour expliquer une situation passée.',
      ar: 'لنشاط استمر مدةً حتى لحظة معيّنة في الماضي، وغالبًا ما يفسّر حالةً ماضية.',
    },
    examples: ['They had been waiting for an hour when the bus finally came.', 'Her eyes were red because she had been crying.', 'He had been working there for ten years before he retired.'],
    marks: [{ type: 'progress', from: 8, to: 34 }],
    reference: 34,
  },
  {
    time: 'future',
    aspect: 'simple',
    name: 'Future simple',
    affirmative: ['I / you / he / she / we / they will (’ll) work.'],
    negative: ['I / you / he / she / we / they won’t (will not) work.'],
    question: ['Will I / you / he / she / we / they work?'],
    use: {
      en: 'Predictions, decisions made at the moment of speaking, promises and offers. For plans already decided, “be going to” or the present continuous is often more natural.',
      fr: 'Prédictions, décisions prises au moment où l’on parle, promesses et offres. Pour un projet déjà décidé, « be going to » ou le present continuous est souvent plus naturel.',
      ar: 'للتوقعات، وللقرارات المتخذة لحظة الكلام، وللوعود والعروض. أما للخطط المقررة مسبقًا فغالبًا ما يكون «be going to» أو المضارع المستمر أكثر طبيعية.',
    },
    examples: ['I think it will rain tomorrow.', 'The phone is ringing. I’ll answer it.', 'Don’t worry, I won’t tell anyone.'],
    marks: [{ type: 'point', at: 74 }],
  },
  {
    time: 'future',
    aspect: 'continuous',
    name: 'Future continuous',
    affirmative: ['I / you / he / she / we / they will be working.'],
    negative: ['I / you / he / she / we / they won’t be working.'],
    question: ['Will I / you / he / she / we / they be working?'],
    use: {
      en: 'An action that will be in progress at a particular moment in the future.',
      fr: 'Action qui sera en cours à un moment précis du futur.',
      ar: 'لفعل سيكون جاريًا في لحظة محددة في المستقبل.',
    },
    examples: ['This time tomorrow, I’ll be flying to Paris.', 'Don’t call at nine — we’ll be having dinner.', 'Will you be using the car this evening?'],
    marks: [{ type: 'progress', from: 62, to: 88 }],
    reference: 75,
  },
  {
    time: 'future',
    aspect: 'perfect',
    name: 'Future perfect',
    affirmative: ['I / you / he / she / we / they will have worked.'],
    negative: ['I / you / he / she / we / they won’t have worked.'],
    question: ['Will I / you / he / she / we / they have worked?'],
    use: {
      en: 'An action that will be completed before a moment in the future, often with by (by Friday, by the time…).',
      fr: 'Action qui sera terminée avant un moment du futur, souvent avec by (by Friday, by the time…).',
      ar: 'لفعل سيكتمل قبل لحظة معيّنة في المستقبل، وغالبًا مع by ‏(by Friday، by the time…).',
    },
    examples: ['I will have finished the report by Friday.', 'By the time you arrive, we will have eaten.', 'Will they have built the bridge by next year?'],
    marks: [
      { type: 'point', at: 66 },
      { type: 'link', from: 66, to: 86 },
    ],
    reference: 86,
  },
  {
    time: 'future',
    aspect: 'perfectContinuous',
    name: 'Future perfect continuous',
    affirmative: ['I / you / he / she / we / they will have been working.'],
    negative: ['I / you / he / she / we / they won’t have been working.'],
    question: ['Will I / you / he / she / we / they have been working?'],
    use: {
      en: 'The duration of an activity up to a moment in the future. It is used much less often than the other forms.',
      fr: 'Durée d’une activité jusqu’à un moment du futur. Cette forme est beaucoup moins fréquente que les autres.',
      ar: 'لمدّة نشاط ما حتى لحظة معيّنة في المستقبل. وهو أقل استعمالًا بكثير من الأزمنة الأخرى.',
    },
    examples: ['In June, I will have been working here for five years.', 'By midnight, they will have been driving for ten hours.', 'Next month, we will have been living in London for a year.'],
    marks: [{ type: 'progress', from: 40, to: 86 }],
    reference: 86,
  },
];
