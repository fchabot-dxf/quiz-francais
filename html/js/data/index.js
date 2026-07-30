import { orthographeQuestions } from './orthographe.js';
import { syntaxeQuestions } from './syntaxe.js';
import { ponctuationQuestions } from './ponctuation.js';
import { lexiqueQuestions } from './lexique.js';
import { marqueursQuestions } from './marqueurs.js';
import { vocabulaireQuestions } from './vocabulaire.js';

export const QUIZ_DATA = [
    ...orthographeQuestions,
    ...syntaxeQuestions,
    ...ponctuationQuestions,
    ...lexiqueQuestions,
    ...marqueursQuestions,
    ...vocabulaireQuestions
];
