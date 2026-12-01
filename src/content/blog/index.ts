// All blog articles. Add an article: create src/content/blog/<slug>.ts and import it here.
import type { Article } from '@/types/content';

import { article as developConversationalConfidence } from './develop-conversational-confidence';
import { article as englishForScientificResearchers } from './english-for-scientific-researchers';
import { article as englishForUniversityStudents } from './english-for-university-students';
import { article as howToLearnEnglishEffectively } from './how-to-learn-english-effectively';
import { article as improveEnglishPronunciation } from './improve-english-pronunciation';
import { article as improveFrenchSpeakingSkills } from './improve-french-speaking-skills';
import { article as learnFrenchConjugationNaturally } from './learn-french-conjugation-naturally';
import { article as mostUsefulEnglishVerbsForBeginners } from './most-useful-english-verbs-for-beginners';
import { article as moveFromA1ToA2 } from './move-from-a1-to-a2';
import { article as practiseEnglishEveryDay } from './practise-english-every-day';
import { article as prepareAcademicPresentationInEnglish } from './prepare-academic-presentation-in-english';
import { article as spacedRepetitionLanguageLearning } from './spaced-repetition-language-learning';
import { article as stopTranslatingInYourHead } from './stop-translating-in-your-head';
import { article as twelveEnglishTenseAspectForms } from './twelve-english-tense-aspect-forms';
import { article as visualLearningLanguageAcquisition } from './visual-learning-language-acquisition';

export const articles: Article[] = [
  developConversationalConfidence,
  englishForScientificResearchers,
  englishForUniversityStudents,
  howToLearnEnglishEffectively,
  improveEnglishPronunciation,
  improveFrenchSpeakingSkills,
  learnFrenchConjugationNaturally,
  mostUsefulEnglishVerbsForBeginners,
  moveFromA1ToA2,
  practiseEnglishEveryDay,
  prepareAcademicPresentationInEnglish,
  spacedRepetitionLanguageLearning,
  stopTranslatingInYourHead,
  twelveEnglishTenseAspectForms,
  visualLearningLanguageAcquisition,
].sort((a, b) => b.published.localeCompare(a.published) || a.title.localeCompare(b.title));

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
