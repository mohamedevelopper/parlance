// English grammar questions: one gap ("___") or one choice, with a short explanation.
import type { L10n } from '@/components/learning/tools/types';

import type { GrammarQuestion, GrammarTopic } from './grammar-types';

export const englishGrammarTopics: GrammarTopic[] = [
  {
    key: 'articles',
    label: {
      en: 'Articles (a, an, the)',
      fr: 'Articles (a, an, the)',
      ar: 'أدوات التعريف والتنكير (a, an, the)',
    },
  },
  {
    key: 'present',
    label: {
      en: 'Present simple or continuous',
      fr: 'Present simple ou continuous',
      ar: 'المضارع البسيط أم المستمر',
    },
  },
  {
    key: 'past',
    label: {
      en: 'Past simple or present perfect',
      fr: 'Past simple ou present perfect',
      ar: 'الماضي البسيط أم المضارع التام',
    },
  },
  {
    key: 'prepositions',
    label: {
      en: 'Prepositions of time and place',
      fr: 'Prépositions de temps et de lieu',
      ar: 'حروف الجر للزمان والمكان',
    },
  },
  {
    key: 'comparatives',
    label: {
      en: 'Comparatives and superlatives',
      fr: 'Comparatifs et superlatifs',
      ar: 'المقارنة والتفضيل',
    },
  },
  {
    key: 'countable',
    label: {
      en: 'Countable and uncountable',
      fr: 'Dénombrables et indénombrables',
      ar: 'المعدود وغير المعدود',
    },
  },
  {
    key: 'modals',
    label: {
      en: 'Modal verbs',
      fr: 'Verbes modaux',
      ar: 'الأفعال الناقصة (modals)',
    },
  },
];

const q = (id: string, topic: string, prompt: string, options: string[], answer: number, explain: L10n): GrammarQuestion => ({ id, topic, prompt, options, answer, explain });

export const englishGrammarQuestions: GrammarQuestion[] = [
  q('a1', 'articles', 'I saw ___ elephant at the zoo.', ['a', 'an', 'the', '— (no article)'], 1, {
    en: 'Use “an” before a vowel sound: an elephant, an hour. Here it is the first mention, so not “the”.',
    fr: 'On emploie « an » devant un son voyelle : an elephant, an hour. C’est la première mention, donc pas « the ».',
    ar: 'نستعمل «an» قبل الكلمة التي تبدأ بصوت متحرّك: an elephant وan hour. وهذه أول مرة نذكره، لذلك لا نستعمل «the».',
  }),
  q('a2', 'articles', 'She is ___ university student.', ['a', 'an', 'the', '— (no article)'], 0, {
    en: '“University” begins with the sound /j/ (“you”), a consonant sound, so we say “a university”.',
    fr: '« University » commence par le son /j/ (« you »), un son consonne : on dit donc « a university ».',
    ar: 'تبدأ «university» بصوت /j/ (مثل «you»)، وهو صوت ساكن، لذلك نقول «a university».',
  }),
  q('a3', 'articles', 'Could you close ___ door, please? It’s cold.', ['a', 'an', 'the', '— (no article)'], 2, {
    en: 'Use “the” when the listener knows which one you mean: the door of this room.',
    fr: 'On emploie « the » quand l’interlocuteur sait de quoi on parle : la porte de cette pièce.',
    ar: 'نستعمل «the» عندما يعرف السامع الشيء المقصود: باب هذه الغرفة.',
  }),
  q('a4', 'articles', '___ life is full of surprises.', ['A', 'An', 'The', '— (no article)'], 3, {
    en: 'No article with uncountable or plural nouns used in a general sense: Life is…, Music is…, Dogs are…',
    fr: 'Pas d’article avec un nom indénombrable ou pluriel pris au sens général : Life is…, Music is…, Dogs are…',
    ar: 'لا نستعمل أداة مع الأسماء غير المعدودة أو الجمع عندما نقصد المعنى العام: Life is… وMusic is… وDogs are…',
  }),
  q('p1', 'present', 'Water ___ at 100 degrees Celsius.', ['boils', 'is boiling'], 0, {
    en: 'The present simple is used for facts that are always true.',
    fr: 'Le present simple exprime les faits toujours vrais.',
    ar: 'يُستعمل المضارع البسيط للحقائق الثابتة.',
  }),
  q('p2', 'present', 'Be quiet! The baby ___.', ['sleeps', 'is sleeping'], 1, {
    en: 'The present continuous is used for an action happening right now. “Be quiet!” shows it is happening at this moment.',
    fr: 'Le present continuous exprime une action en cours maintenant. « Be quiet! » montre que cela se passe en ce moment.',
    ar: 'يُستعمل المضارع المستمر لفعل يحدث الآن. وعبارة «Be quiet!» تدلّ على أنه يحدث في هذه اللحظة.',
  }),
  q('p3', 'present', 'I ___ this soup. It’s delicious!', ['love', 'am loving'], 0, {
    en: 'State verbs (love, like, know, want, believe) are normally not used in the continuous form.',
    fr: 'Les verbes d’état (love, like, know, want, believe) ne s’emploient normalement pas à la forme continue.',
    ar: 'أفعال الحالة (love وlike وknow وwant وbelieve) لا تُستعمل عادةً في صيغة الاستمرار.',
  }),
  q('p4', 'present', 'How often ___ to the gym?', ['do you go', 'are you going'], 0, {
    en: '“How often” asks about a habit, so we use the present simple: do you go.',
    fr: '« How often » porte sur une habitude : on emploie le present simple, do you go.',
    ar: '«How often» سؤال عن عادة، لذلك نستعمل المضارع البسيط: do you go.',
  }),
  q('pp1', 'past', 'I ___ him yesterday.', ['have seen', 'saw'], 1, {
    en: '“Yesterday” is a finished time, so we use the past simple, not the present perfect.',
    fr: '« Yesterday » est un moment terminé : on emploie le past simple, pas le present perfect.',
    ar: '«Yesterday» زمن منتهٍ، لذلك نستعمل الماضي البسيط لا المضارع التام.',
  }),
  q('pp2', 'past', '___ to Canada? — Yes, twice.', ['Have you ever been', 'Did you ever be', 'Have you ever went'], 0, {
    en: 'For life experience without a time, use the present perfect: have + past participle (been).',
    fr: 'Pour une expérience de vie sans date, on emploie le present perfect : have + participe passé (been).',
    ar: 'للتجربة الحياتية دون تحديد الوقت نستعمل المضارع التام: have + التصريف الثالث (been).',
  }),
  q('pp3', 'past', 'She ___ here since 2020.', ['lives', 'has lived', 'lived'], 1, {
    en: 'With “since” or “for” for a situation that started in the past and continues now, use the present perfect.',
    fr: 'Avec « since » ou « for », pour une situation commencée dans le passé qui dure encore, on emploie le present perfect.',
    ar: 'مع «since» أو «for» لحالة بدأت في الماضي وما زالت مستمرة، نستعمل المضارع التام.',
  }),
  q('pp4', 'past', 'When ___ the email?', ['have you sent', 'did you send'], 1, {
    en: 'A question with “when” asks about a finished time, so it takes the past simple.',
    fr: 'Une question avec « when » porte sur un moment passé précis : on emploie le past simple.',
    ar: 'السؤال بـ«when» يسأل عن وقت منتهٍ، لذلك يأتي بالماضي البسيط.',
  }),
  q('pr1', 'prepositions', 'The meeting is ___ Monday.', ['in', 'on', 'at'], 1, {
    en: '“On” with days and dates: on Monday, on 3 May, on my birthday.',
    fr: '« On » avec les jours et les dates : on Monday, on 3 May, on my birthday.',
    ar: 'نستعمل «on» مع الأيام والتواريخ: on Monday وon 3 May وon my birthday.',
  }),
  q('pr2', 'prepositions', 'I was born ___ 1998.', ['in', 'on', 'at'], 0, {
    en: '“In” with years, months, seasons and long periods: in 1998, in July, in winter.',
    fr: '« In » avec les années, les mois, les saisons et les longues périodes : in 1998, in July, in winter.',
    ar: 'نستعمل «in» مع السنوات والشهور والفصول والفترات الطويلة: in 1998 وin July وin winter.',
  }),
  q('pr3', 'prepositions', 'I can’t sleep ___ night.', ['in', 'on', 'at'], 2, {
    en: '“At” with clock times and some fixed expressions: at six o’clock, at night, at the weekend (British English).',
    fr: '« At » avec les heures et quelques expressions figées : at six o’clock, at night, at the weekend (anglais britannique).',
    ar: 'نستعمل «at» مع الساعات وبعض التعابير الثابتة: at six o’clock وat night وat the weekend (في الإنجليزية البريطانية).',
  }),
  q('pr4', 'prepositions', 'We waited ___ the bus stop.', ['in', 'on', 'at'], 2, {
    en: '“At” for a point or a place where something happens: at the bus stop, at the door, at the station.',
    fr: '« At » pour un point précis ou un lieu d’activité : at the bus stop, at the door, at the station.',
    ar: 'نستعمل «at» لنقطة محددة أو مكان يحدث فيه شيء: at the bus stop وat the door وat the station.',
  }),
  q('pr5', 'prepositions', 'There is a beautiful picture ___ the wall.', ['in', 'on', 'at'], 1, {
    en: '“On” for a surface: on the wall, on the table, on the floor.',
    fr: '« On » pour une surface : on the wall, on the table, on the floor.',
    ar: 'نستعمل «on» للسطح: on the wall وon the table وon the floor.',
  }),
  q('c1', 'comparatives', 'My brother is ___ than me.', ['tall', 'taller', 'more tall', 'tallest'], 1, {
    en: 'Short adjectives (one syllable) take -er + than: taller than, older than.',
    fr: 'Les adjectifs courts (une syllabe) prennent -er + than : taller than, older than.',
    ar: 'الصفات القصيرة (مقطع واحد) تأخذ ‎-er‎ مع than: taller than وolder than.',
  }),
  q('c2', 'comparatives', 'This book is ___ than the film.', ['interesting', 'more interesting', 'interestinger'], 1, {
    en: 'Long adjectives (three syllables or more, and most with two) use more + adjective + than.',
    fr: 'Les adjectifs longs (trois syllabes ou plus, et la plupart de deux) se construisent avec more + adjectif + than.',
    ar: 'الصفات الطويلة (ثلاثة مقاطع أو أكثر، ومعظم ذات المقطعين) تُستعمل مع more + الصفة + than.',
  }),
  q('c3', 'comparatives', 'Today is ___ day of the year.', ['the hotter', 'the hottest', 'hottest'], 1, {
    en: 'The superlative compares one thing with the whole group: the + -est (hot → the hottest, with a double t).',
    fr: 'Le superlatif compare un élément à tout le groupe : the + -est (hot → the hottest, avec deux t).',
    ar: 'صيغة التفضيل تقارن شيئًا بالمجموعة كلها: the + ‎-est‎ ‏(hot ← the hottest مع مضاعفة t).',
  }),
  q('c4', 'comparatives', 'Her English is ___ than mine.', ['gooder', 'better', 'more good'], 1, {
    en: '“Good” is irregular: good → better → the best.',
    fr: '« Good » est irrégulier : good → better → the best.',
    ar: '«good» صفة شاذة: good ← better ← the best.',
  }),
  q('u1', 'countable', 'Can you give me some ___?', ['advice', 'advices', 'an advice'], 0, {
    en: '“Advice” is uncountable in English: no plural and no “an”. Say “some advice” or “a piece of advice”.',
    fr: '« Advice » est indénombrable en anglais : pas de pluriel ni de « an ». On dit « some advice » ou « a piece of advice ».',
    ar: '«advice» اسم غير معدود في الإنجليزية: لا جمع له ولا يُسبق بـ«an». نقول «some advice» أو «a piece of advice».',
  }),
  q('u2', 'countable', 'How ___ people came to the party?', ['much', 'many'], 1, {
    en: '“Many” with plural countable nouns (people, books); “much” with uncountable nouns (water, time).',
    fr: '« Many » avec les noms dénombrables au pluriel (people, books) ; « much » avec les indénombrables (water, time).',
    ar: '«many» مع الأسماء المعدودة الجمع (people وbooks)، و«much» مع غير المعدودة (water وtime).',
  }),
  q('u3', 'countable', 'There isn’t ___ milk left.', ['many', 'much', 'a'], 1, {
    en: '“Milk” is uncountable, so we use “much” in negative sentences and questions.',
    fr: '« Milk » est indénombrable : on emploie « much » dans les phrases négatives et les questions.',
    ar: '«milk» اسم غير معدود، لذلك نستعمل «much» في النفي والسؤال.',
  }),
  q('u4', 'countable', 'I need ___ information about the course.', ['an', 'some', 'many'], 1, {
    en: '“Information” is uncountable: some information, a lot of information — never “an information” or “informations”.',
    fr: '« Information » est indénombrable en anglais : some information, a lot of information — jamais « an information » ni « informations ».',
    ar: '«information» غير معدود في الإنجليزية: some information أو a lot of information، ولا نقول «an information» ولا «informations».',
  }),
  q('m1', 'modals', 'You ___ smoke here. It’s forbidden.', ['mustn’t', 'don’t have to', 'needn’t'], 0, {
    en: '“Mustn’t” means it is not allowed. “Don’t have to” means it is not necessary.',
    fr: '« Mustn’t » signifie que c’est interdit. « Don’t have to » signifie que ce n’est pas nécessaire.',
    ar: '«mustn’t» تعني أن الأمر ممنوع، أما «don’t have to» فتعني أنه غير ضروري.',
  }),
  q('m2', 'modals', 'It’s Sunday, so I ___ get up early.', ['mustn’t', 'don’t have to', 'can’t'], 1, {
    en: '“Don’t have to” = there is no obligation. You can get up early if you want, but it is not necessary.',
    fr: '« Don’t have to » = il n’y a pas d’obligation. On peut se lever tôt si on veut, mais ce n’est pas nécessaire.',
    ar: '«don’t have to» = لا يوجد إلزام. يمكنك أن تستيقظ مبكرًا إن أردت، لكن ذلك ليس ضروريًا.',
  }),
  q('m3', 'modals', 'She ___ speak four languages when she was ten.', ['can', 'could', 'must'], 1, {
    en: '“Could” is the past of “can” for a general ability in the past.',
    fr: '« Could » est le passé de « can » pour une capacité générale dans le passé.',
    ar: '«could» هي ماضي «can» للتعبير عن قدرة عامة في الماضي.',
  }),
  q('m4', 'modals', 'You look tired. You ___ go to bed.', ['should', 'would', 'can’t'], 0, {
    en: '“Should” gives advice: You should go to bed.',
    fr: '« Should » sert à donner un conseil : You should go to bed.',
    ar: '«should» تُستعمل لإعطاء نصيحة: You should go to bed.',
  }),
];
