// Format « définition » : choisir la bonne définition du mot, du préfixe,
// du suffixe ou de l'expression. correctAnswer = index de la bonne réponse.
export const vocabulaireQuestions = [
    {
        id: "voc1",
        category: "Vocabulaire",
        type: "definition",
        topic: "Suffixe -logie",
        question: "Que signifie le suffixe « -logie » comme dans « biologie » ?",
        options: ["étude de", "écriture de", "relation avec", "description de"],
        correctAnswer: 0,
        explanation: "Le suffixe « -logie » (du grec logos) signifie « étude, science de » : la biologie est l'étude du vivant."
    },
    {
        id: "voc2",
        category: "Vocabulaire",
        type: "definition",
        topic: "Préfixe anti-",
        question: "Que signifie le préfixe « anti- » comme dans « antibiotique » ?",
        options: ["contre", "pour", "avec", "après"],
        correctAnswer: 0,
        explanation: "Le préfixe « anti- » signifie « contre » : un antibiotique agit contre les bactéries."
    },
    {
        id: "voc3",
        category: "Vocabulaire",
        type: "definition",
        topic: "Suffixe -vore",
        question: "Que signifie le suffixe « -vore » comme dans « herbivore » ?",
        options: ["qui fuit", "qui détruit", "qui mange", "qui crée"],
        correctAnswer: 2,
        explanation: "Le suffixe « -vore » (du latin vorare) signifie « qui mange » : un herbivore se nourrit d'herbe."
    },
    {
        id: "voc4",
        category: "Vocabulaire",
        type: "definition",
        topic: "Verbe galvaniser",
        question: "Que signifie le verbe « galvaniser » ?",
        options: ["immobiliser", "encourager vivement", "ignorer", "fatiguer"],
        correctAnswer: 1,
        explanation: "« Galvaniser » signifie stimuler, enthousiasmer, pousser à l'action avec énergie."
    },
    {
        id: "voc5",
        category: "Vocabulaire",
        type: "definition",
        topic: "Adjectif pondéré",
        question: "Que signifie l'adjectif « pondéré » ?",
        options: ["équilibré", "impatient", "excité", "indifférent"],
        correctAnswer: 0,
        explanation: "Une personne « pondérée » est mesurée, calme et équilibrée dans ses jugements."
    },
    {
        id: "voc6",
        category: "Vocabulaire",
        type: "definition",
        topic: "Verbe cautionner",
        question: "Que signifie le verbe « cautionner » ?",
        options: ["contredire", "approuver", "condamner", "éviter"],
        correctAnswer: 1,
        explanation: "« Cautionner » signifie soutenir, approuver, se porter garant de quelque chose."
    },
    {
        id: "voc7",
        category: "Vocabulaire",
        type: "definition",
        topic: "Adjectif volubile",
        question: "Que signifie l'adjectif « volubile » ?",
        options: ["silencieux", "qui parle beaucoup", "qui bouge beaucoup", "timide"],
        correctAnswer: 1,
        explanation: "Une personne « volubile » parle beaucoup, avec abondance et rapidité."
    },
    {
        id: "voc8",
        category: "Vocabulaire",
        type: "definition",
        topic: "Verbe obtempérer",
        question: "Que signifie le verbe « obtempérer » ?",
        options: ["obéir", "discuter", "protester", "ignorer"],
        correctAnswer: 0,
        explanation: "« Obtempérer » signifie obéir, se soumettre à un ordre."
    },
    {
        id: "voc9",
        category: "Vocabulaire",
        type: "definition",
        topic: "Expression « passer l'éponge »",
        question: "Que signifie l'expression « passer l'éponge » ?",
        options: ["pardonner", "ignorer", "se disputer", "s'entêter"],
        correctAnswer: 0,
        explanation: "« Passer l'éponge » signifie pardonner, oublier une faute ou un tort."
    },
    {
        id: "voc10",
        category: "Vocabulaire",
        type: "definition",
        topic: "Expression « être sur des charbons ardents »",
        question: "Que signifie l'expression « être sur des charbons ardents » ?",
        options: ["être très impatient", "être à l'aise", "être indifférent", "être découragé"],
        correctAnswer: 0,
        explanation: "« Être sur des charbons ardents » signifie être très impatient, anxieux, dans l'attente fébrile de quelque chose."
    },
    {
        id: "voc11",
        category: "Vocabulaire",
        type: "definition",
        topic: "Expression « mettre sur un piédestal »",
        question: "Que signifie l'expression « mettre sur un piédestal » ?",
        options: ["se moquer", "critiquer", "admirer", "rabaisser"],
        correctAnswer: 2,
        explanation: "« Mettre sur un piédestal » signifie admirer, idéaliser, vouer une grande admiration à quelqu'un."
    },
    {
        id: "voc12",
        category: "Vocabulaire",
        type: "definition",
        topic: "Expression « au pied de la lettre »",
        question: "Que signifie l'expression « au pied de la lettre » ?",
        options: ["littéralement", "de manière vague", "avec scepticisme", "avec prudence"],
        correctAnswer: 0,
        explanation: "« Prendre au pied de la lettre » signifie prendre au sens strict, littéralement."
    },
    {
        id: "voc13",
        category: "Vocabulaire",
        type: "definition",
        topic: "Expression « couper les cheveux en quatre »",
        question: "Que signifie l'expression « couper les cheveux en quatre » ?",
        options: ["être méticuleux à l'excès", "être impatient", "être très pressé", "être négligent"],
        correctAnswer: 0,
        explanation: "« Couper les cheveux en quatre » signifie se perdre dans des détails inutiles, être excessivement minutieux."
    },
    {
        id: "voc14",
        category: "Vocabulaire",
        type: "definition",
        topic: "Adjectif laconique",
        question: "Que signifie l'adjectif « laconique » ?",
        options: ["bavard", "bref et concis", "ennuyeux", "confus"],
        correctAnswer: 1,
        explanation: "Une réponse « laconique » est exprimée en peu de mots, de façon brève et concise."
    },
    {
        id: "voc15",
        category: "Vocabulaire",
        type: "definition",
        topic: "Verbe éluder",
        question: "Que signifie le verbe « éluder » ?",
        options: ["résoudre", "éviter, esquiver", "expliquer", "accepter"],
        correctAnswer: 1,
        explanation: "« Éluder » signifie éviter adroitement, esquiver une question ou une difficulté."
    },
    {
        id: "voc16",
        category: "Vocabulaire",
        type: "definition",
        topic: "Expression « tomber dans les pommes »",
        question: "Que signifie l'expression « tomber dans les pommes » ?",
        options: ["s'évanouir", "se tromper", "réussir", "s'endormir"],
        correctAnswer: 0,
        explanation: "« Tomber dans les pommes » est une expression familière qui signifie s'évanouir, perdre connaissance."
    },
    {
        id: "voc17",
        category: "Vocabulaire",
        type: "definition",
        topic: "Préfixe poly-",
        question: "Que signifie le préfixe « poly- » comme dans « polygone » ?",
        options: ["plusieurs", "contre", "après", "petit"],
        correctAnswer: 0,
        explanation: "Le préfixe « poly- » (du grec polus) signifie « plusieurs, nombreux » : un polygone a plusieurs côtés."
    },
    {
        id: "voc18",
        category: "Vocabulaire",
        type: "definition",
        topic: "Adjectif prolixe",
        question: "Que signifie l'adjectif « prolixe » ?",
        options: ["avare de mots", "qui s'exprime trop longuement", "rapide", "poli"],
        correctAnswer: 1,
        explanation: "Une personne « prolixe » parle ou écrit de façon abondante, avec trop de mots."
    },
    {
        id: "voc19",
        category: "Vocabulaire",
        type: "definition",
        topic: "Expression « avoir le cœur sur la main »",
        question: "Que signifie l'expression « avoir le cœur sur la main » ?",
        options: ["être généreux", "être anxieux", "être amoureux", "être malade"],
        correctAnswer: 0,
        explanation: "« Avoir le cœur sur la main » signifie être très généreux, prêt à aider les autres."
    },
    {
        id: "voc20",
        category: "Vocabulaire",
        type: "definition",
        topic: "Suffixe -cide",
        question: "Que signifie le suffixe « -cide » comme dans « homicide » ?",
        options: ["qui tue", "qui soigne", "qui étudie", "qui fuit"],
        correctAnswer: 0,
        explanation: "Le suffixe « -cide » (du latin caedere, tuer) signifie « qui tue » : un homicide est le fait de tuer un être humain."
    },
    {
        id: "voc21",
        category: "Vocabulaire",
        type: "definition",
        topic: "Verbe stigmatiser",
        question: "Que signifie le verbe « stigmatiser » ?",
        options: ["féliciter", "blâmer publiquement", "ignorer", "encourager"],
        correctAnswer: 1,
        explanation: "« Stigmatiser » signifie critiquer, dénoncer ou condamner publiquement quelqu'un ou quelque chose."
    }
];
