// Phrases for pronunciation practice, each with a note on the sound being practised.
import type { L10n } from '@/components/learning/tools/types';

export type PronunciationPhrase = { id: string; text: string; focus: L10n };

export const pronunciationPhrases: Record<'en' | 'fr', PronunciationPhrase[]> = {
  en: [
    {
      id: 'en-th1',
      text: 'I think these three things are true.',
      focus: {
        en: 'The voiceless “th” /θ/ in think, three, things: put the tip of your tongue between your teeth and blow gently. Not /s/ or /t/.',
        fr: 'Le « th » sourd /θ/ de think, three, things : le bout de la langue entre les dents, on souffle doucement. Ni /s/ ni /t/.',
        ar: 'صوت «th» المهموس /θ/ في think وthree وthings: ضع طرف اللسان بين الأسنان وانفخ بلطف، كصوت «ث» العربي، لا «س» ولا «ت».',
      },
    },
    {
      id: 'en-th2',
      text: 'This is my brother’s other bag.',
      focus: {
        en: 'The voiced “th” /ð/ in this, brother, other: same tongue position as /θ/, but with your voice on. Not /z/ or /d/.',
        fr: 'Le « th » sonore /ð/ de this, brother, other : même position que pour /θ/, mais avec la voix. Ni /z/ ni /d/.',
        ar: 'صوت «th» المجهور /ð/ في this وbrother وother: نفس وضع اللسان لكن مع اهتزاز الصوت، كصوت «ذ» العربي، لا «ز» ولا «د».',
      },
    },
    {
      id: 'en-vw',
      text: 'We went to a very small village in the west.',
      focus: {
        en: '/v/ and /w/: for /v/, your top teeth touch your lower lip; for /w/, round your lips without touching your teeth.',
        fr: '/v/ et /w/ : pour /v/, les dents du haut touchent la lèvre inférieure ; pour /w/, on arrondit les lèvres sans toucher les dents.',
        ar: '/v/ و/w/: في /v/ تلمس الأسنان العليا الشفة السفلى، وفي /w/ نستدير الشفتين دون أن تلمسا الأسنان.',
      },
    },
    {
      id: 'en-pb',
      text: 'Please put the paper back in the blue bag.',
      focus: {
        en: '/p/ and /b/: /p/ has no voice and a small puff of air (put, paper); /b/ uses your voice (back, blue, bag).',
        fr: '/p/ et /b/ : /p/ est sourd avec un petit souffle (put, paper) ; /b/ est sonore (back, blue, bag).',
        ar: '/p/ و/b/: صوت /p/ مهموس مع دفعة هواء خفيفة (put وpaper)، أما /b/ فمجهور (back وblue وbag). لا يوجد /p/ في العربية فانتبه له.',
      },
    },
    {
      id: 'en-ii',
      text: 'Please sit in this seat and eat your meal.',
      focus: {
        en: 'Short /ɪ/ (sit, in, this) and long /iː/ (please, seat, eat, meal). The difference changes the meaning: sit / seat.',
        fr: '/ɪ/ bref (sit, in, this) et /iː/ long (please, seat, eat, meal). La différence change le sens : sit / seat.',
        ar: 'الصوت القصير /ɪ/ ‏(sit وin وthis) والطويل /iː/ ‏(please وseat وeat وmeal). الفرق يغيّر المعنى: sit / seat.',
      },
    },
    {
      id: 'en-ae',
      text: 'My cat sat on my hat in the hut.',
      focus: {
        en: '/æ/ in cat, sat, hat (mouth open, lips spread) and /ʌ/ in hut (short, relaxed, central).',
        fr: '/æ/ de cat, sat, hat (bouche ouverte, lèvres étirées) et /ʌ/ de hut (bref, détendu, central).',
        ar: '/æ/ في cat وsat وhat (الفم مفتوح والشفتان ممدودتان)، و/ʌ/ في hut (صوت قصير ومرتخٍ).',
      },
    },
    {
      id: 'en-er',
      text: 'The nurse works early on Thursday.',
      focus: {
        en: 'The long vowel /ɜː/ in nurse, works, early, Thursday. In British English the r is not pronounced here.',
        fr: 'La voyelle longue /ɜː/ de nurse, works, early, Thursday. En anglais britannique, le r ne se prononce pas ici.',
        ar: 'الصوت الطويل /ɜː/ في nurse وworks وearly وThursday. في الإنجليزية البريطانية لا يُنطق حرف r هنا.',
      },
    },
    {
      id: 'en-h',
      text: 'Hello, how are you? I’m happy to help.',
      focus: {
        en: 'The /h/ in hello, how, happy, help is a light breath. French speakers: do not drop it; Arabic speakers: keep it soft, like ه.',
        fr: 'Le /h/ de hello, how, happy, help est un léger souffle. Ne le supprimez pas : en anglais, il se prononce.',
        ar: 'صوت /h/ في hello وhow وhappy وhelp نَفَس خفيف مثل «ه»، فلا تحذفه ولا تجعله «ح».',
      },
    },
    {
      id: 'en-ed1',
      text: 'I walked to the park and played football.',
      focus: {
        en: 'Past -ed: /t/ after voiceless sounds (walked = /wɔːkt/), /d/ after voiced sounds (played = /pleɪd/). No extra syllable.',
        fr: 'Terminaison -ed : /t/ après un son sourd (walked = /wɔːkt/), /d/ après un son sonore (played = /pleɪd/). Pas de syllabe en plus.',
        ar: 'نهاية ‎-ed‎: تُنطق /t/ بعد الأصوات المهموسة (walked = /wɔːkt/) و/d/ بعد المجهورة (played = /pleɪd/)، دون مقطع إضافي.',
      },
    },
    {
      id: 'en-ed2',
      text: 'She needed help, so she waited for us.',
      focus: {
        en: 'After /t/ or /d/, -ed adds a syllable /ɪd/: needed, waited.',
        fr: 'Après /t/ ou /d/, -ed ajoute une syllabe /ɪd/ : needed, waited.',
        ar: 'بعد /t/ أو /d/ تضيف ‎-ed‎ مقطعًا /ɪd/: needed وwaited.',
      },
    },
    {
      id: 'en-stress',
      text: 'Can you photograph the photographer?',
      focus: {
        en: 'Word stress moves: PHOtograph, phoTOgrapher. Make the stressed syllable longer and louder.',
        fr: 'L’accent tonique se déplace : PHOtograph, phoTOgrapher. La syllabe accentuée est plus longue et plus forte.',
        ar: 'يتغيّر موضع النبر: PHOtograph ثم phoTOgrapher. اجعل المقطع المنبور أطول وأعلى.',
      },
    },
    {
      id: 'en-weak',
      text: 'What do you want to do at the weekend?',
      focus: {
        en: 'Weak forms: “do you” often sounds like /djə/, “to” like /tə/, “at the” like /ət ðə/. Stress the content words: want, do, weekend.',
        fr: 'Formes faibles : « do you » se prononce souvent /djə/, « to » /tə/, « at the » /ət ðə/. On accentue les mots pleins : want, do, weekend.',
        ar: 'الصيغ الضعيفة: «do you» تُنطق غالبًا /djə/ و«to» ‏/tə/ و«at the» ‏/ət ðə/. ونضغط على الكلمات المهمة: want وdo وweekend.',
      },
    },
    {
      id: 'en-ss',
      text: 'She sells sea shells on the shore.',
      focus: {
        en: '/s/ (sells, sea) and /ʃ/ (she, shells, shore): for /ʃ/, round your lips and pull your tongue back a little.',
        fr: '/s/ (sells, sea) et /ʃ/ (she, shells, shore) : pour /ʃ/, arrondissez les lèvres et reculez un peu la langue.',
        ar: '/s/ ‏(sells وsea) و/ʃ/ ‏(she وshells وshore): في /ʃ/ استدر الشفتين وأرجع اللسان قليلًا، كصوت «ش».',
      },
    },
  ],
  fr: [
    {
      id: 'fr-u',
      text: 'Tu vois tout au bout de la rue ?',
      focus: {
        en: '/y/ (tu, rue) and /u/ (tout, bout). For /y/, say “ee” with rounded lips.',
        fr: '/y/ (tu, rue) et /u/ (tout, bout). Pour /y/, dites « i » en arrondissant les lèvres.',
        ar: '/y/ ‏(tu وrue) و/u/ ‏(tout وbout). لنطق /y/ قل «ي» مع استدارة الشفتين.',
      },
    },
    {
      id: 'fr-nasal',
      text: 'Un bon vin blanc, s’il vous plaît.',
      focus: {
        en: 'Nasal vowels: /œ̃/ or /ɛ̃/ (un, vin), /ɔ̃/ (bon), /ɑ̃/ (blanc). The air goes through the nose; do not pronounce an n.',
        fr: 'Voyelles nasales : /œ̃/ ou /ɛ̃/ (un, vin), /ɔ̃/ (bon), /ɑ̃/ (blanc). L’air passe par le nez ; on ne prononce pas de n.',
        ar: 'الأصوات الأنفية: /œ̃/ أو /ɛ̃/ ‏(un وvin) و/ɔ̃/ ‏(bon) و/ɑ̃/ ‏(blanc). يخرج الهواء من الأنف ولا يُنطق حرف n.',
      },
    },
    {
      id: 'fr-r',
      text: 'Robert range rarement sa chambre.',
      focus: {
        en: 'The French R is made at the back of the throat, a soft friction, not rolled with the tongue tip.',
        fr: 'Le R français se prononce au fond de la gorge, avec un léger frottement, sans rouler la pointe de la langue.',
        ar: 'يُنطق حرف R الفرنسي في مؤخرة الحلق باحتكاك خفيف قريب من «غ»، دون ترديد طرف اللسان.',
      },
    },
    {
      id: 'fr-liaison',
      text: 'Les enfants ont acheté des oranges.',
      focus: {
        en: 'Liaison: the final s is pronounced /z/ before a vowel: les‿enfants, des‿oranges. Also enfants‿ont is possible.',
        fr: 'Liaison : le s final se prononce /z/ devant une voyelle : les‿enfants, des‿oranges.',
        ar: 'الربط (liaison): يُنطق حرف s الأخير /z/ قبل حرف متحرّك: les‿enfants وdes‿oranges.',
      },
    },
    {
      id: 'fr-e',
      text: 'Mon père préfère le thé.',
      focus: {
        en: 'é /e/ (préfère, thé) is closed, like a short “ay”; è /ɛ/ (père, -fère) is more open.',
        fr: 'é /e/ (pré-, thé) est fermé ; è /ɛ/ (père, -fère) est plus ouvert.',
        ar: 'الحرف é ‏/e/ ‏(pré- وthé) مغلق، والحرف è ‏/ɛ/ ‏(père و‎-fère‎) أكثر انفتاحًا.',
      },
    },
    {
      id: 'fr-mute',
      text: 'Je ne le sais pas encore.',
      focus: {
        en: 'The “e” in je, ne, le is light and often dropped in fast speech: “j’ne l’sais pas”. Final s of pas is silent.',
        fr: 'Le « e » de je, ne, le est léger et souvent supprimé à l’oral rapide : « j’ne l’sais pas ». Le s de pas ne se prononce pas.',
        ar: 'حرف «e» في je وne وle خفيف ويُحذف غالبًا في الكلام السريع: «j’ne l’sais pas». ولا يُنطق s في pas.',
      },
    },
    {
      id: 'fr-o',
      text: 'Il fait chaud, le ciel est beau.',
      focus: {
        en: 'The sound /o/ has several spellings: au (chaud), eau (beau), o (vélo). The final d of chaud is silent.',
        fr: 'Le son /o/ s’écrit de plusieurs façons : au (chaud), eau (beau), o (vélo). Le d de chaud ne se prononce pas.',
        ar: 'للصوت /o/ عدة كتابات: au ‏(chaud) وeau ‏(beau) وo ‏(vélo). ولا يُنطق d في chaud.',
      },
    },
    {
      id: 'fr-ch',
      text: 'Sacha cherche ses chaussettes.',
      focus: {
        en: '/ʃ/ (ch) and /s/ (s, ss): Sacha, cherche, chaussettes against ses.',
        fr: '/ʃ/ (ch) et /s/ (s, ss) : Sacha, cherche, chaussettes face à ses.',
        ar: '/ʃ/ ‏(ch) مثل «ش» و/s/ ‏(s وss) مثل «س»: Sacha وcherche وchaussettes مقابل ses.',
      },
    },
    {
      id: 'fr-ill',
      text: 'La fille de ma voisine travaille ici.',
      focus: {
        en: '“ill” after a vowel or in “fille” sounds /j/, like the y in “yes”: fille, travaille. But “ville” and “mille” keep /l/.',
        fr: '« ill » se prononce /j/ dans fille, travaille. Attention : ville et mille gardent le son /l/.',
        ar: '«ill» تُنطق /j/ مثل «ي» في fille وtravaille، لكن ville وmille تحتفظان بصوت /l/.',
      },
    },
    {
      id: 'fr-j',
      text: 'Jean joue du jazz le jeudi.',
      focus: {
        en: '/ʒ/ (j): like the s in “pleasure”, not /dʒ/ as in “jam”.',
        fr: '/ʒ/ (j) : un son continu, sans « d » devant (pas /dʒ/ comme dans l’anglais jam).',
        ar: '/ʒ/ ‏(j): صوت ممتد مثل «ج» الشامية، دون «د» قبله.',
      },
    },
    {
      id: 'fr-eu',
      text: 'Deux œufs et un peu de beurre.',
      focus: {
        en: '/ø/ (deux, œufs in the plural, peu) is closed with rounded lips; /œ/ (beurre) is more open.',
        fr: '/ø/ (deux, œufs au pluriel, peu) est fermé, lèvres arrondies ; /œ/ (beurre) est plus ouvert.',
        ar: '/ø/ ‏(deux وœufs في الجمع وpeu) صوت مغلق مع استدارة الشفتين، و/œ/ ‏(beurre) أكثر انفتاحًا.',
      },
    },
    {
      id: 'fr-final',
      text: 'Les trois petits chats sont contents.',
      focus: {
        en: 'Final consonants are usually silent: trois, petits, chats, sont, contents. Only the vowel is heard.',
        fr: 'Les consonnes finales sont généralement muettes : trois, petits, chats, sont, contents.',
        ar: 'الحروف الساكنة في آخر الكلمة صامتة عادةً: trois وpetits وchats وsont وcontents.',
      },
    },
    {
      id: 'fr-question',
      text: 'Tu viens au cinéma ce soir ?',
      focus: {
        en: 'In a yes/no question without “est-ce que”, the voice rises at the end.',
        fr: 'Dans une question fermée sans « est-ce que », la voix monte à la fin.',
        ar: 'في السؤال الذي جوابه نعم أو لا دون «est-ce que» يرتفع الصوت في آخر الجملة.',
      },
    },
  ],
};
