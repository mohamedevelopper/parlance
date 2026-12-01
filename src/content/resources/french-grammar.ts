// French grammar questions: one gap ("___") or one choice, with a short explanation.
import type { L10n } from '@/components/learning/tools/types';

import type { GrammarQuestion, GrammarTopic } from './grammar-types';

export const frenchGrammarTopics: GrammarTopic[] = [
  {
    key: 'articles',
    label: {
      en: 'Articles and gender',
      fr: 'Articles et genre',
      ar: 'أدوات التعريف والجنس (مذكر/مؤنث)',
    },
  },
  {
    key: 'adjectives',
    label: {
      en: 'Adjective agreement',
      fr: 'Accord des adjectifs',
      ar: 'مطابقة الصفات',
    },
  },
  {
    key: 'passe',
    label: {
      en: 'Passé composé: être or avoir, agreement',
      fr: 'Passé composé : être ou avoir, accord',
      ar: 'الماضي المركّب: être أم avoir، والمطابقة',
    },
  },
  {
    key: 'pronouns',
    label: {
      en: 'Direct and indirect pronouns',
      fr: 'Pronoms COD et COI',
      ar: 'ضمائر المفعول المباشر وغير المباشر',
    },
  },
  {
    key: 'partitive',
    label: {
      en: 'Partitive articles',
      fr: 'Articles partitifs',
      ar: 'أدوات التبعيض',
    },
  },
  { key: 'negation', label: { en: 'Negation', fr: 'Négation', ar: 'النفي' } },
  {
    key: 'imparfait',
    label: {
      en: 'Imparfait or passé composé',
      fr: 'Imparfait ou passé composé',
      ar: 'الماضي الناقص أم الماضي المركّب',
    },
  },
];

const q = (id: string, topic: string, prompt: string, options: string[], answer: number, explain: L10n): GrammarQuestion => ({ id, topic, prompt, options, answer, explain });

export const frenchGrammarQuestions: GrammarQuestion[] = [
  q('ar1', 'articles', 'J’ai acheté ___ nouvelle voiture.', ['un', 'une'], 1, {
    en: '“Voiture” is feminine, so the indefinite article is “une”.',
    fr: '« Voiture » est féminin : l’article indéfini est « une ».',
    ar: '«voiture» مؤنث، لذلك أداة التنكير هي «une».',
  }),
  q('ar2', 'articles', '___ soleil brille aujourd’hui.', ['Le', 'La'], 0, {
    en: '“Soleil” is masculine: le soleil. (La lune is feminine.)',
    fr: '« Soleil » est masculin : le soleil. (La lune est féminin.)',
    ar: '«soleil» مذكر: le soleil. (أما la lune فمؤنث.)',
  }),
  q('ar3', 'articles', 'Elle adore ___ chocolat.', ['le', 'du', 'un'], 0, {
    en: 'After verbs of taste (aimer, adorer, détester, préférer), French uses the definite article: j’adore le chocolat.',
    fr: 'Après les verbes de goût (aimer, adorer, détester, préférer), on emploie l’article défini : j’adore le chocolat.',
    ar: 'بعد أفعال الذوق (aimer وadorer وdétester وpréférer) نستعمل أداة التعريف: j’adore le chocolat.',
  }),
  q('ar4', 'articles', 'C’est ___ problème important.', ['un', 'une'], 0, {
    en: '“Problème” is masculine even though it ends in -e: un problème (like un système, un programme).',
    fr: '« Problème » est masculin malgré le -e final : un problème (comme un système, un programme).',
    ar: '«problème» مذكر رغم انتهائه بـ‎-e‎: un problème (مثل un système وun programme).',
  }),
  q('ad1', 'adjectives', 'Ma sœur est très ___.', ['grand', 'grande', 'grands'], 1, {
    en: 'The adjective agrees with the noun: feminine singular → add -e (grande).',
    fr: 'L’adjectif s’accorde avec le nom : féminin singulier → on ajoute -e (grande).',
    ar: 'تتطابق الصفة مع الاسم: مؤنث مفرد ← نضيف ‎-e‎ ‏(grande).',
  }),
  q('ad2', 'adjectives', 'J’ai acheté des chaussures ___.', ['noir', 'noirs', 'noires'], 2, {
    en: '“Chaussures” is feminine plural, so the adjective takes -es: noires.',
    fr: '« Chaussures » est féminin pluriel : l’adjectif prend -es, noires.',
    ar: '«chaussures» مؤنث جمع، لذلك تأخذ الصفة ‎-es‎: noires.',
  }),
  q('ad3', 'adjectives', 'Ce sont de ___ amis.', ['bon', 'bons', 'bonnes'], 1, {
    en: '“Amis” is masculine plural: bons. Before a plural adjective, “des” often becomes “de”: de bons amis.',
    fr: '« Amis » est masculin pluriel : bons. Devant un adjectif pluriel, « des » devient souvent « de » : de bons amis.',
    ar: '«amis» مذكر جمع: bons. وقبل صفة جمع تتحوّل «des» غالبًا إلى «de»: de bons amis.',
  }),
  q('ad4', 'adjectives', 'Elle porte une ___ robe.', ['beau', 'bel', 'belle'], 2, {
    en: 'Beau has three forms: beau (masculine), bel (masculine before a vowel: un bel homme), belle (feminine).',
    fr: 'Beau a trois formes : beau (masculin), bel (masculin devant une voyelle : un bel homme), belle (féminin).',
    ar: 'للصفة beau ثلاث صيغ: beau للمذكر، وbel للمذكر قبل حرف متحرّك (un bel homme)، وbelle للمؤنث.',
  }),
  q('pc1', 'passe', 'Hier, nous ___ au musée.', ['avons allé', 'sommes allés', 'sommes allé'], 1, {
    en: 'Aller takes être in the passé composé, and the participle agrees with the subject: nous sommes allés (allées for a group of women).',
    fr: 'Aller se conjugue avec être au passé composé, et le participe s’accorde avec le sujet : nous sommes allés (allées pour un groupe de femmes).',
    ar: 'يُصرَّف الفعل aller مع être في الماضي المركّب، ويتطابق اسم المفعول مع الفاعل: nous sommes allés (وallées لمجموعة من النساء).',
  }),
  q('pc2', 'passe', 'Elle ___ ses devoirs.', ['a fini', 'est finie', 'a finie'], 0, {
    en: 'Most verbs take avoir. With avoir, the participle does not agree with the subject: elle a fini.',
    fr: 'La plupart des verbes se conjuguent avec avoir. Avec avoir, le participe ne s’accorde pas avec le sujet : elle a fini.',
    ar: 'معظم الأفعال تُصرَّف مع avoir، ومع avoir لا يتطابق اسم المفعول مع الفاعل: elle a fini.',
  }),
  q('pc3', 'passe', 'Marie ___ tard ce matin.', ['s’est levée', 'a levé', 's’est levé'], 0, {
    en: 'Pronominal verbs take être, and here the participle agrees with Marie (feminine): elle s’est levée.',
    fr: 'Les verbes pronominaux se conjuguent avec être ; ici le participe s’accorde avec Marie (féminin) : elle s’est levée.',
    ar: 'الأفعال الضميرية تُصرَّف مع être، وهنا يتطابق اسم المفعول مع Marie (مؤنث): elle s’est levée.',
  }),
  q('pc4', 'passe', 'Les lettres ? Je les ___ hier.', ['ai écrit', 'ai écrites', 'suis écrites'], 1, {
    en: 'With avoir, the participle agrees with a direct object placed before the verb: les (= les lettres, feminine plural) → écrites.',
    fr: 'Avec avoir, le participe s’accorde avec le COD placé avant le verbe : les (= les lettres, féminin pluriel) → écrites.',
    ar: 'مع avoir يتطابق اسم المفعول مع المفعول به المباشر إذا جاء قبل الفعل: les (= les lettres، مؤنث جمع) ← écrites.',
  }),
  q('pr1', 'pronouns', 'Tu vois Paul ? — Oui, je ___ vois.', ['le', 'lui', 'la'], 0, {
    en: 'Voir quelqu’un has a direct object (no preposition): Paul → le.',
    fr: 'Voir quelqu’un : complément direct (sans préposition). Paul → le.',
    ar: 'الفعل voir يأخذ مفعولًا مباشرًا (دون حرف جر): Paul ← le.',
  }),
  q('pr2', 'pronouns', 'Tu parles à ta mère ? — Oui, je ___ parle tous les jours.', ['la', 'lui', 'leur'], 1, {
    en: 'Parler à quelqu’un has an indirect object (à + person). Singular → lui (for a man or a woman).',
    fr: 'Parler à quelqu’un : complément indirect (à + personne). Au singulier → lui (pour un homme ou une femme).',
    ar: 'parler à quelqu’un يأخذ مفعولًا غير مباشر (à + شخص). في المفرد ← lui (للمذكر والمؤنث).',
  }),
  q('pr3', 'pronouns', 'Tu as téléphoné à tes parents ? — Oui, je ___ ai téléphoné.', ['les', 'leur', 'lui'], 1, {
    en: 'Téléphoner à quelqu’un: indirect object. Plural → leur.',
    fr: 'Téléphoner à quelqu’un : complément indirect. Au pluriel → leur.',
    ar: 'téléphoner à quelqu’un: مفعول غير مباشر. في الجمع ← leur.',
  }),
  q('pr4', 'pronouns', 'Tu connais ces chansons ? — Oui, je ___ connais.', ['les', 'leur', 'en'], 0, {
    en: 'Connaître quelque chose: direct object, plural → les.',
    fr: 'Connaître quelque chose : complément direct au pluriel → les.',
    ar: 'connaître quelque chose: مفعول مباشر في الجمع ← les.',
  }),
  q('pa1', 'partitive', 'Je voudrais ___ eau, s’il vous plaît.', ['de la', 'de l’', 'du'], 1, {
    en: 'Partitive before a vowel or a mute h: de l’ (de l’eau, de l’huile).',
    fr: 'Partitif devant une voyelle ou un h muet : de l’ (de l’eau, de l’huile).',
    ar: 'أداة التبعيض قبل حرف متحرّك أو h صامتة: de l’ ‏(de l’eau وde l’huile).',
  }),
  q('pa2', 'partitive', 'Il mange ___ pain tous les matins.', ['du', 'de la', 'des'], 0, {
    en: 'An unspecified quantity of a masculine noun: du (de + le) pain.',
    fr: 'Quantité non précisée d’un nom masculin : du (de + le) pain.',
    ar: 'كمية غير محددة من اسم مذكر: du (de + le) pain.',
  }),
  q('pa3', 'partitive', 'Je ne bois pas ___ café.', ['du', 'de', 'le'], 1, {
    en: 'After a negation, du / de la / des become de (d’ before a vowel): je ne bois pas de café.',
    fr: 'Après une négation, du / de la / des deviennent de (d’ devant une voyelle) : je ne bois pas de café.',
    ar: 'بعد النفي تتحوّل du / de la / des إلى de (وd’ قبل حرف متحرّك): je ne bois pas de café.',
  }),
  q('pa4', 'partitive', 'Il y a ___ pommes dans le panier.', ['des', 'du', 'de la'], 0, {
    en: 'Plural countable noun, unspecified number: des pommes.',
    fr: 'Nom dénombrable au pluriel, nombre non précisé : des pommes.',
    ar: 'اسم معدود في الجمع وعدد غير محدد: des pommes.',
  }),
  q('ne1', 'negation', 'Il a mangé. → (negative)', ['Il n’a pas mangé.', 'Il n’a mangé pas.', 'Il ne pas a mangé.'], 0, {
    en: 'In compound tenses, ne… pas goes around the auxiliary: il n’a pas mangé.',
    fr: 'Aux temps composés, ne… pas encadre l’auxiliaire : il n’a pas mangé.',
    ar: 'في الأزمنة المركّبة تحيط ne… pas بالفعل المساعد: il n’a pas mangé.',
  }),
  q('ne2', 'negation', 'Elle ne sort ___ le soir : elle reste toujours à la maison.', ['jamais', 'rien', 'personne'], 0, {
    en: 'Ne… jamais = never, the opposite of “toujours”.',
    fr: 'Ne… jamais est le contraire de « toujours ».',
    ar: 'ne… jamais تعني «أبدًا»، وهي عكس «toujours».',
  }),
  q('ne3', 'negation', 'Je n’ai vu ___ dans la rue : elle était vide.', ['personne', 'rien', 'jamais'], 0, {
    en: 'Ne… personne = nobody. In the passé composé, “personne” comes after the participle (je n’ai vu personne), while “rien” comes before it (je n’ai rien vu).',
    fr: 'Ne… personne = aucune personne. Au passé composé, « personne » se place après le participe (je n’ai vu personne), alors que « rien » se place avant (je n’ai rien vu).',
    ar: 'ne… personne تعني «لا أحد». في الماضي المركّب تأتي «personne» بعد اسم المفعول (je n’ai vu personne)، بينما تأتي «rien» قبله (je n’ai rien vu).',
  }),
  q('ne4', 'negation', 'Il n’y a ___ pain : il faut en acheter.', ['plus de', 'plus du', 'pas du'], 0, {
    en: 'Ne… plus = no more, not any longer. After the negation, “du” becomes “de”: il n’y a plus de pain.',
    fr: 'Ne… plus indique qu’il n’en reste pas. Après la négation, « du » devient « de » : il n’y a plus de pain.',
    ar: 'ne… plus تعني «لم يعد». وبعد النفي تتحوّل «du» إلى «de»: il n’y a plus de pain.',
  }),
  q('im1', 'imparfait', 'Quand j’étais enfant, je ___ souvent chez mes grands-parents.', ['suis allé', 'allais'], 1, {
    en: 'The imparfait describes a habit in the past (“souvent”, “quand j’étais enfant”).',
    fr: 'L’imparfait exprime une habitude dans le passé (« souvent », « quand j’étais enfant »).',
    ar: 'يعبّر الماضي الناقص (imparfait) عن عادة في الماضي («souvent» و«quand j’étais enfant»).',
  }),
  q('im2', 'imparfait', 'Hier soir, il ___ quand je suis sorti.', ['a plu', 'pleuvait'], 1, {
    en: 'The imparfait sets the scene (an action in progress); the passé composé gives the event that happens (je suis sorti).',
    fr: 'L’imparfait pose le décor (action en cours) ; le passé composé donne l’événement qui se produit (je suis sorti).',
    ar: 'يرسم الماضي الناقص الخلفية (فعل كان جاريًا)، ويقدّم الماضي المركّب الحدث الذي وقع (je suis sorti).',
  }),
  q('im3', 'imparfait', 'Soudain, le téléphone ___.', ['sonnait', 'a sonné'], 1, {
    en: '“Soudain” introduces a single, completed event: passé composé.',
    fr: '« Soudain » introduit un événement ponctuel et terminé : passé composé.',
    ar: '«Soudain» تقدّم حدثًا مفاجئًا ومنتهيًا: الماضي المركّب.',
  }),
  q('im4', 'imparfait', 'Nous ___ la télévision quand tu as appelé.', ['regardions', 'avons regardé'], 0, {
    en: 'An action in progress (imparfait) interrupted by another action (passé composé).',
    fr: 'Une action en cours (imparfait) est interrompue par une autre action (passé composé).',
    ar: 'فعل كان جاريًا (الماضي الناقص) قطعه فعل آخر (الماضي المركّب).',
  }),
];
