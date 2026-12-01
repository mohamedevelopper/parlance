// Interface labels used by the free resource tools that are not (yet) in the dictionaries.
// Each one is written in English, French and Modern Standard Arabic.
import type { L10n } from '@/components/learning/tools/types';

export const labels = {
  listenForms: {
    en: 'Listen to the three forms',
    fr: 'Écouter les trois formes',
    ar: 'استمع إلى الصيغ الثلاث',
  },
  listenWord: {
    en: 'Listen to the word',
    fr: 'Écouter le mot',
    ar: 'استمع إلى الكلمة',
  },
  listenExample: {
    en: 'Listen to the example',
    fr: 'Écouter l’exemple',
    ar: 'استمع إلى المثال',
  },
  listenForm: { en: 'Listen', fr: 'Écouter', ar: 'استمع' },
  backToList: {
    en: 'Back to the list',
    fr: 'Retour à la liste',
    ar: 'العودة إلى القائمة',
  },
  finished: {
    en: 'Well done, you have finished this round.',
    fr: 'Bravo, vous avez terminé cette série.',
    ar: 'أحسنت، لقد أنهيت هذه الجولة.',
  },
  quizIntro: {
    en: 'Write the past simple and the past participle of the verb.',
    fr: 'Écrivez le prétérit (past simple) et le participe passé du verbe.',
    ar: 'اكتب صيغة الماضي البسيط واسم المفعول (التصريف الثالث) للفعل.',
  },
  bothAccepted: {
    en: 'Both forms are correct.',
    fr: 'Les deux formes sont correctes.',
    ar: 'الصيغتان صحيحتان.',
  },
  affirmative: { en: 'Affirmative', fr: 'Affirmative', ar: 'الإثبات' },
  past: { en: 'Past', fr: 'Passé', ar: 'الماضي' },
  now: { en: 'Now', fr: 'Maintenant', ar: 'الآن' },
  future: { en: 'Future', fr: 'Futur', ar: 'المستقبل' },
  reference: {
    en: 'reference point',
    fr: 'point de repère',
    ar: 'نقطة مرجعية',
  },
  topic: { en: 'Topic', fr: 'Thème', ar: 'الموضوع' },
  allTopics: { en: 'All topics', fr: 'Tous les thèmes', ar: 'كل المواضيع' },
  example: { en: 'Example', fr: 'Exemple', ar: 'مثال' },
  chooseAnswer: {
    en: 'Choose the right answer.',
    fr: 'Choisissez la bonne réponse.',
    ar: 'اختر الإجابة الصحيحة.',
  },
  whichWord: {
    en: 'Which word has this meaning?',
    fr: 'Quel mot a ce sens ?',
    ar: 'ما الكلمة التي تحمل هذا المعنى؟',
  },
  nearly: {
    en: 'Nearly! Only the accents are different. The exact sentence is:',
    fr: 'Presque ! Seuls les accents diffèrent. La phrase exacte est :',
    ar: 'اقتربت! الاختلاف في علامات النطق (accents) فقط. الجملة الصحيحة هي:',
  },
  wordsToCheck: {
    en: 'Highlighted words were missed or misspelled.',
    fr: 'Les mots surlignés manquent ou sont mal écrits.',
    ar: 'الكلمات المظلَّلة ناقصة أو مكتوبة بشكل خاطئ.',
  },
  extraWords: {
    en: 'Words that are not in the sentence:',
    fr: 'Mots qui ne sont pas dans la phrase :',
    ar: 'كلمات ليست في الجملة:',
  },
  needsAudio: {
    en: 'This exercise needs your browser to read sentences aloud, and your browser cannot do that. Try a recent version of Chrome, Edge, Safari or Firefox.',
    fr: 'Cet exercice a besoin que votre navigateur lise les phrases à voix haute, ce qu’il ne sait pas faire. Essayez une version récente de Chrome, Edge, Safari ou Firefox.',
    ar: 'يحتاج هذا التمرين إلى أن يقرأ متصفحك الجمل بصوت عالٍ، ومتصفحك لا يدعم ذلك. جرّب إصدارًا حديثًا من Chrome أو Edge أو Safari أو Firefox.',
  },
  focus: { en: 'Focus', fr: 'Point travaillé', ar: 'محور التدريب' },
  stop: { en: 'Stop', fr: 'Arrêter', ar: 'إيقاف' },
  permissionDenied: {
    en: 'The microphone is blocked. Allow it in your browser settings, or type what you said below.',
    fr: 'Le micro est bloqué. Autorisez-le dans les réglages du navigateur, ou écrivez ce que vous avez dit ci-dessous.',
    ar: 'الميكروفون محظور. اسمح به من إعدادات المتصفح، أو اكتب ما قلته في الأسفل.',
  },
  noSpeech: {
    en: 'Nothing was heard. Try again, a little closer to the microphone.',
    fr: 'Rien n’a été entendu. Réessayez, un peu plus près du micro.',
    ar: 'لم يُسمع شيء. حاول مرة أخرى واقترب قليلًا من الميكروفون.',
  },
  recognitionError: {
    en: 'Speech recognition did not work this time. Try again or type what you said.',
    fr: 'La reconnaissance vocale n’a pas fonctionné cette fois. Réessayez ou écrivez ce que vous avez dit.',
    ar: 'لم يعمل التعرّف على الكلام هذه المرة. حاول مجددًا أو اكتب ما قلته.',
  },
  checkTyped: { en: 'Compare', fr: 'Comparer', ar: 'قارن' },
  recognitionLimit: {
    en: 'Recognition is not a pronunciation score: it shows which words your browser understood.',
    fr: 'La reconnaissance n’est pas une note de prononciation : elle montre les mots que votre navigateur a compris.',
    ar: 'التعرّف على الكلام ليس تقييمًا للنطق: إنه يُظهر الكلمات التي فهمها متصفحك.',
  },
  yourSentence: { en: 'Your sentence', fr: 'Votre phrase', ar: 'جملتك' },
  availableWords: {
    en: 'Available words',
    fr: 'Mots disponibles',
    ar: 'الكلمات المتاحة',
  },
  removeWord: {
    en: 'Remove “{word}”',
    fr: 'Retirer « {word} »',
    ar: 'أزل «{word}»',
  },
  addWord: { en: 'Add “{word}”', fr: 'Ajouter « {word} »', ar: 'أضف «{word}»' },
  correctSentence: {
    en: 'Correct sentence:',
    fr: 'Phrase correcte :',
    ar: 'الجملة الصحيحة:',
  },
  sentenceOf: {
    en: 'Sentence {n} of {total}',
    fr: 'Phrase {n} sur {total}',
    ar: 'الجملة {n} من {total}',
  },
  wordOf: {
    en: 'Word {n} of {total}',
    fr: 'Mot {n} sur {total}',
    ar: 'الكلمة {n} من {total}',
  },
  verbOf: {
    en: 'Verb {n} of {total}',
    fr: 'Verbe {n} sur {total}',
    ar: 'الفعل {n} من {total}',
  },
  phraseOf: {
    en: 'Phrase {n} of {total}',
    fr: 'Phrase {n} sur {total}',
    ar: 'العبارة {n} من {total}',
  },
  noImperative: {
    en: 'This verb is not used in the imperative.',
    fr: 'Ce verbe ne s’emploie pas à l’impératif.',
    ar: 'لا يُستعمل هذا الفعل في صيغة الأمر.',
  },
  impersonalNote: {
    en: 'Impersonal verb: it is only used with « il ».',
    fr: 'Verbe impersonnel : il s’emploie seulement avec « il ».',
    ar: 'فعل غير شخصي: يُستعمل مع الضمير « il » فقط.',
  },
  pronominalNote: {
    en: 'Pronominal verb: it takes a reflexive pronoun and the auxiliary être.',
    fr: 'Verbe pronominal : il prend un pronom réfléchi et l’auxiliaire être.',
    ar: 'فعل ضميري: يأخذ ضميرًا انعكاسيًا والفعل المساعد être.',
  },
  agreementNote: {
    en: 'With être, the past participle agrees with the subject: (e) for feminine, (s) for plural.',
    fr: 'Avec être, le participe passé s’accorde avec le sujet : (e) au féminin, (s) au pluriel.',
    ar: 'مع être يتطابق اسم المفعول مع الفاعل: ‎(e)‎ للمؤنث و‎(s)‎ للجمع.',
  },
  irregularNote: {
    en: 'Irregular verb: some forms do not follow the regular pattern. Learn them by heart.',
    fr: 'Verbe irrégulier : certaines formes ne suivent pas le modèle régulier. Apprenez-les par cœur.',
    ar: 'فعل شاذ: بعض صيغه لا تتبع القاعدة المنتظمة، فاحفظها.',
  },
  variantSpelling: { en: 'also written', fr: 'aussi', ar: 'ويُكتب أيضًا' },
  pastParticiple: {
    en: 'Past participle',
    fr: 'Participe passé',
    ar: 'اسم المفعول',
  },
  presentParticiple: {
    en: 'Present participle',
    fr: 'Participe présent',
    ar: 'اسم الفاعل (participe présent)',
  },
  suggestions: { en: 'Suggestions', fr: 'Suggestions', ar: 'اقتراحات' },
  loadError: {
    en: 'The verb list could not be loaded. Check your connection and reload the page.',
    fr: 'La liste des verbes n’a pas pu être chargée. Vérifiez votre connexion et rechargez la page.',
    ar: 'تعذّر تحميل قائمة الأفعال. تحقّق من اتصالك وأعد تحميل الصفحة.',
  },
  resultsByLevel: {
    en: 'Results by level',
    fr: 'Résultats par niveau',
    ar: 'النتائج حسب المستوى',
  },
  belowA1: { en: 'A1 (starting)', fr: 'A1 (débutant)', ar: 'A1 (مبتدئ)' },
  chooseLanguage: {
    en: 'Which language do you want to test?',
    fr: 'Quelle langue voulez-vous tester ?',
    ar: 'ما اللغة التي تريد اختبارها؟',
  },
  quizLength: {
    en: '{n} questions, from A1 to B2. Answer without help: the result is only useful if it reflects what you know.',
    fr: '{n} questions, du niveau A1 au B2. Répondez sans aide : le résultat n’est utile que s’il reflète ce que vous savez.',
    ar: '{n} سؤالًا من المستوى A1 إلى B2. أجب دون مساعدة: النتيجة مفيدة فقط إذا عكست ما تعرفه.',
  },
  meaningLabel: { en: 'Meaning', fr: 'Sens', ar: 'المعنى' },
  timelineAlt: {
    en: 'Timeline of the {name}',
    fr: 'Frise chronologique : {name}',
    ar: 'الخط الزمني: {name}',
  },
  nextVerb: { en: 'Next verb', fr: 'Verbe suivant', ar: 'الفعل التالي' },
} satisfies Record<string, L10n>;

export type LabelKey = keyof typeof labels;
