// Format « erreur » : repérer la phrase dont le mot souligné est mal orthographié.
const CONSIGNE = "Dans quelle phrase le mot souligné présente-t-il une erreur d'orthographe ?";

export const orthographeLexicaleQuestions = [
    {
        id: "ol1",
        category: "Orthographe lexicale",
        type: "erreur",
        topic: "Nom vs verbe (soutien)",
        question: CONSIGNE,
        options: [
            "La situation est <u>critique</u> et demande une solution rapide.",
            "Ils ont organisé un <u>banquet</u> en son honneur.",
            "Ce projet nécessite un <u>soutient</u> constant.",
            "Le vent soufflait avec une grande <u>intensité</u>."
        ],
        correctAnswer: 2,
        explanation: "Le nom s'écrit « soutien » (sans « t »). « Soutient » est une forme du verbe soutenir.",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/"
    },
    {
        id: "ol2",
        category: "Orthographe lexicale",
        type: "erreur",
        topic: "Nom vs adjectif (diagnostic)",
        question: CONSIGNE,
        options: [
            "Il a préparé un <u>discours</u> plein de compassion.",
            "Ce <u>diagnostique</u> leur a fait froid dans le dos.",
            "Les étoiles <u>scintillent</u> dans le ciel nocturne.",
            "Le client est arrivé avec un regard <u>menaçant</u>."
        ],
        correctAnswer: 1,
        explanation: "Le nom s'écrit « diagnostic ». « Diagnostique » est l'adjectif ou une forme du verbe diagnostiquer.",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/"
    },
    {
        id: "ol3",
        category: "Orthographe lexicale",
        type: "erreur",
        topic: "Consonne double",
        question: CONSIGNE,
        options: [
            "Elle passe le <u>balai</u> chaque matin dans toutes les pièces.",
            "Elle a pris la <u>décision</u> de partir.",
            "Nous avons <u>consulté</u> le médecin de garde.",
            "J'ai ressenti une immense <u>désilusion</u>."
        ],
        correctAnswer: 3,
        explanation: "« Désillusion » prend deux « l ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/"
    },
    {
        id: "ol4",
        category: "Orthographe lexicale",
        type: "erreur",
        topic: "Lettre muette (h)",
        question: CONSIGNE,
        options: [
            "Ce comédien est vraiment <u>exhubérant</u>.",
            "La mer est calme et <u>apaisante</u>.",
            "Ils ont utilisé une technique <u>innovante</u> pour résoudre le problème.",
            "La communication entre les équipes est <u>primordiale</u>."
        ],
        correctAnswer: 0,
        explanation: "« Exubérant » s'écrit sans « h ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/"
    },
    {
        id: "ol5",
        category: "Orthographe lexicale",
        type: "erreur",
        topic: "Accent inutile",
        question: CONSIGNE,
        options: [
            "Il a fait preuve de beaucoup de <u>patience</u>.",
            "Cette <u>éxception</u> confirme la règle.",
            "Le <u>rythme</u> de la musique était entraînant.",
            "Elle a un <u>dilemme</u> à résoudre."
        ],
        correctAnswer: 1,
        explanation: "« Exception » s'écrit sans accent sur le premier « e ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/"
    },
    {
        id: "ol6",
        category: "Orthographe lexicale",
        type: "erreur",
        topic: "Paronymie orthographique (langage)",
        question: CONSIGNE,
        options: [
            "Nous avons visité un <u>musée</u> fascinant.",
            "Ce <u>language</u> est difficile à comprendre.",
            "Il a montré un grand <u>courage</u>.",
            "La <u>connexion</u> Internet est lente aujourd'hui."
        ],
        correctAnswer: 1,
        explanation: "« Langage » s'écrit sans « u » après le « g ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/"
    },
    {
        id: "ol7",
        category: "Orthographe lexicale",
        type: "erreur",
        topic: "Accents",
        question: CONSIGNE,
        options: [
            "Ils ont acheté du <u>matériel</u> neuf.",
            "Le <u>developpement</u> du projet avance bien.",
            "C'est une <u>occasion</u> unique.",
            "Elle a une <u>écriture</u> soignée."
        ],
        correctAnswer: 1,
        explanation: "« Développement » prend deux accents aigus : « dé-ve-lop-pe-ment ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/"
    },
    {
        id: "ol8",
        category: "Orthographe lexicale",
        type: "erreur",
        topic: "Consonne double (acompte)",
        question: CONSIGNE,
        options: [
            "La <u>rue</u> était complètement déserte.",
            "Il a versé un <u>accompte</u> de cent dollars.",
            "Elle a un <u>abonnement</u> mensuel au gym.",
            "Ce <u>pharmacien</u> est très compétent."
        ],
        correctAnswer: 1,
        explanation: "« Acompte » s'écrit avec un seul « c ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/"
    },
    {
        id: "ol9",
        category: "Orthographe lexicale",
        type: "erreur",
        topic: "Paronymes (censé / sensé)",
        question: CONSIGNE,
        options: [
            "Tu es <u>censé</u> respecter les consignes de sécurité.",
            "C'est un projet <u>ambicieux</u> mais réalisable.",
            "Nous avons pris une décision <u>réfléchie</u>.",
            "Le trajet a été particulièrement <u>éprouvant</u>."
        ],
        correctAnswer: 1,
        explanation: "« Ambitieux » s'écrit avec « ti » (et non « ci »).",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/"
    },
    {
        id: "ol10",
        category: "Orthographe lexicale",
        type: "erreur",
        topic: "Finale en -tion",
        question: CONSIGNE,
        options: [
            "La <u>circulation</u> était dense ce matin.",
            "Il a reçu une <u>récompense</u> méritée.",
            "Cette <u>proposicion</u> mérite d'être étudiée.",
            "Le <u>professeur</u> a corrigé les copies."
        ],
        correctAnswer: 2,
        explanation: "« Proposition » se termine par « -tion » (et non « -cion »).",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/"
    }
];
