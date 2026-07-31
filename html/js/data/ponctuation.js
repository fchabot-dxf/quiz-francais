// Format « erreur » : repérer la phrase qui comporte une erreur de ponctuation.
const CONSIGNE = "Quelle phrase comporte une erreur de ponctuation ?";

export const ponctuationQuestions = [
    {
        id: "pon1",
        category: "Ponctuation",
        type: "erreur",
        topic: "Virgule après une charnière",
        question: CONSIGNE,
        options: [
            "L'orange, qui est mon fruit préféré, peut se manger à tous les repas.",
            "De plus Léonie viendra m'aider la semaine prochaine.",
            "J'ai acheté des stylos, des cahiers et des carnets.",
            "Dans l'école régnait un silence malaisant."
        ],
        correctAnswer: 1,
        explanation: "Une charnière placée en tête de phrase est suivie d'une virgule : « De plus, Léonie viendra… ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/23411/la-ponctuation/virgule/la-virgule-et-les-charnieres"
    },
    {
        id: "pon2",
        category: "Ponctuation",
        type: "erreur",
        topic: "Deux-points entre le verbe et son complément",
        question: CONSIGNE,
        options: [
            "Il m'a dit : « Je ne comprends pas ce que tu veux dire. »",
            "Ils sont allés au cinéma; nous, au théâtre.",
            "Elle adore les romans policiers, mais elle n'aime pas les romans à l'eau de rose.",
            "Nous avons visité : Paris, Londres et Berlin."
        ],
        correctAnswer: 3,
        explanation: "On ne met pas de deux-points entre un verbe et son complément direct : « Nous avons visité Paris, Londres et Berlin ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21245/la-ponctuation/le-deux-points/fonctions-du-deux-points"
    },
    {
        id: "pon3",
        category: "Ponctuation",
        type: "erreur",
        topic: "Virgule entre le sujet et le verbe",
        question: CONSIGNE,
        options: [
            "Mon frère, adore jouer au hockey le samedi.",
            "Le matin, je bois un café avant de partir.",
            "Paul, viens ici tout de suite !",
            "Fatigué, il s'est endormi sur le canapé."
        ],
        correctAnswer: 0,
        explanation: "On ne sépare jamais le sujet de son verbe par une seule virgule : « Mon frère adore jouer au hockey ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21262/la-ponctuation/la-virgule/virgule-entre-le-sujet-et-le-verbe"
    },
    {
        id: "pon4",
        category: "Ponctuation",
        type: "erreur",
        topic: "Virgule devant « et »",
        question: CONSIGNE,
        options: [
            "Elle a acheté des pommes, des poires, et des cerises.",
            "Il pleut; je prends donc mon parapluie.",
            "« Bonjour », dit-elle en souriant.",
            "Nous partons demain, car tout est prêt."
        ],
        correctAnswer: 0,
        explanation: "Dans une énumération simple, on ne met pas de virgule devant le « et » final : « des pommes, des poires et des cerises ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21252/la-ponctuation/la-virgule/virgule-et-coordination"
    },
    {
        id: "pon5",
        category: "Ponctuation",
        type: "erreur",
        topic: "Virgule mal placée",
        question: CONSIGNE,
        options: [
            "Vraiment, ce film était excellent.",
            "Il a dit qu'il, viendrait plus tard.",
            "Les élèves, attentifs, écoutaient la leçon.",
            "En résumé, tout va pour le mieux."
        ],
        correctAnswer: 1,
        explanation: "La virgule sépare ici, à tort, le sujet « il » de son verbe « viendrait » à l'intérieur de la subordonnée. Il faut : « Il a dit qu'il viendrait plus tard ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21262/la-ponctuation/la-virgule/virgule-entre-le-sujet-et-le-verbe"
    },
    {
        id: "pon6",
        category: "Ponctuation",
        type: "erreur",
        topic: "Point d'interrogation",
        question: CONSIGNE,
        options: [
            "Sais-tu à quelle heure commence le spectacle ?",
            "Je me demande si tu viendras demain ?",
            "Quel magnifique coucher de soleil !",
            "Peux-tu me passer le sel, s'il te plait ?"
        ],
        correctAnswer: 1,
        explanation: "L'interrogation indirecte (« je me demande si… ») n'est pas une vraie question : elle se termine par un point, non par un point d'interrogation.",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21284/la-ponctuation/le-point-dinterrogation/emploi-du-point-dinterrogation"
    }
];
