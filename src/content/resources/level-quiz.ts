// Level practice quiz: four questions per level, from A1 to B2, in order of difficulty.
// The result is indicative only (see the tool's note).

export type QuizLevel = 'A1' | 'A2' | 'B1' | 'B2';
export const QUIZ_LEVELS: QuizLevel[] = ['A1', 'A2', 'B1', 'B2'];

export type LevelQuestion = {
  level: QuizLevel;
  prompt: string;
  options: string[];
  answer: number;
};

const q = (level: QuizLevel, prompt: string, options: string[], answer: number): LevelQuestion => ({ level, prompt, options, answer });

export const levelQuiz: Record<'en' | 'fr', LevelQuestion[]> = {
  en: [
    q('A1', 'She ___ from Spain.', ['is', 'are', 'am'], 0),
    q('A1', 'I ___ two brothers.', ['have', 'has', 'am'], 0),
    q('A1', '___ you like tea?', ['Do', 'Does', 'Are'], 0),
    q('A1', 'There ___ three books on the table.', ['is', 'are', 'be'], 1),
    q('A2', 'I ___ to the cinema last night.', ['go', 'went', 'gone'], 1),
    q('A2', 'She is ___ than her sister.', ['tall', 'taller', 'tallest'], 1),
    q('A2', 'We ___ dinner when the phone rang.', ['had', 'were having', 'have'], 1),
    q('A2', 'I’m going ___ my grandmother this weekend.', ['visit', 'to visit', 'visiting'], 1),
    q('B1', 'I ___ in this city since 2015.', ['live', 'lived', 'have lived'], 2),
    q('B1', 'If I ___ rich, I would travel the world.', ['am', 'were', 'will be'], 1),
    q('B1', 'The letter ___ yesterday.', ['was sent', 'sent', 'has sent'], 0),
    q('B1', 'She asked me where I ___.', ['live', 'lived', 'do live'], 1),
    q('B2', 'I wish I ___ harder for the exam last month.', ['studied', 'had studied', 'would study'], 1),
    q('B2', 'By next June, she ___ her degree.', ['will finish', 'will have finished', 'finishes'], 1),
    q('B2', '___ the rain, the match went ahead.', ['Although', 'Despite', 'However'], 1),
    q('B2', 'He denied ___ the window.', ['to break', 'breaking', 'break'], 1),
  ],
  fr: [
    q('A1', 'Je ___ étudiant.', ['suis', 'es', 'est'], 0),
    q('A1', 'Nous ___ deux enfants.', ['avons', 'avez', 'ont'], 0),
    q('A1', 'Elle habite ___ Paris.', ['à', 'en', 'au'], 0),
    q('A1', 'Il y a ___ livres sur la table.', ['des', 'du', 'une'], 0),
    q('A2', 'Hier soir, je ___ au cinéma avec Paul.', ['vais', 'suis allé', 'irai'], 1),
    q('A2', 'Elle est ___ que son frère.', ['plus grande', 'plus grand', 'la plus grande'], 0),
    q('A2', 'Tu ___ venir ce soir ?', ['peux', 'peut', 'pouvez'], 0),
    q('A2', 'Je ___ lève à sept heures.', ['me', 'se', 'te'], 0),
    q('B1', 'Quand j’étais petit, je ___ au foot tous les jours.', ['jouais', 'ai joué', 'jouerai'], 0),
    q('B1', 'Si j’avais le temps, je ___ plus souvent.', ['voyagerai', 'voyagerais', 'voyage'], 1),
    q('B1', 'Il faut que tu ___ tes devoirs.', ['fais', 'fasses', 'feras'], 1),
    q('B1', 'C’est la ville ___ je suis né.', ['où', 'que', 'qui'], 0),
    q('B2', 'Bien qu’il ___ malade, il est venu travailler.', ['est', 'soit', 'était'], 1),
    q('B2', 'Les fleurs qu’il m’a ___ sont magnifiques.', ['offert', 'offerts', 'offertes'], 2),
    q('B2', 'Je doute qu’elle ___ raison.', ['a', 'ait', 'aura'], 1),
    q('B2', 'Dès qu’il ___ arrivé, nous partirons.', ['sera', 'est', 'serait'], 0),
  ],
};
