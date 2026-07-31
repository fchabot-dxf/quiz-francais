import { orthographeGrammaticaleQuestions } from './orthographeGrammaticale.js';
import { orthographeLexicaleQuestions } from './orthographeLexicale.js';
import { syntaxeQuestions } from './syntaxe.js';
import { ponctuationQuestions } from './ponctuation.js';
import { marqueursQuestions } from './marqueurs.js';
import { vocabulaireQuestions } from './vocabulaire.js';
import { justificationsQuestions } from './justifications.js';

// Ordre des catégories tel qu'il apparaît dans l'examen du CAFÉO.
export const CATEGORIES = [
    'Orthographe grammaticale',
    'Orthographe lexicale',
    'Syntaxe',
    'Ponctuation',
    'Marqueurs de relation',
    'Vocabulaire',
    'Justifications'
];

export const QUIZ_DATA = [
    ...orthographeGrammaticaleQuestions,
    ...orthographeLexicaleQuestions,
    ...syntaxeQuestions,
    ...ponctuationQuestions,
    ...marqueursQuestions,
    ...vocabulaireQuestions,
    ...justificationsQuestions
];
