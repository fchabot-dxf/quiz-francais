// Format « erreur » : repérer la phrase qui comporte une erreur de syntaxe
// (emploi des pronoms, des prépositions, des modes et des temps, négation…).
const CONSIGNE = "Quelle phrase comporte une erreur de syntaxe ?";

export const syntaxeQuestions = [
    {
        id: "syn1",
        category: "Syntaxe",
        type: "erreur",
        topic: "Accord du verbe après « c'est… qui »",
        question: CONSIGNE,
        options: [
            "Thomas a pallié le problème : il a trouvé un bassiste pour son groupe.",
            "Tu as composé cette chanson, mais ce n'est pas moi qui aie eu la chance de l'interpréter.",
            "Comme il est têtu, aucun argument ne le fera changer d'avis.",
            "C'est son chat que vous avez vu dans la cour de l'école."
        ],
        correctAnswer: 1,
        explanation: "Après « ce n'est pas moi qui », le verbe se met à la 1re personne de l'indicatif : « qui ai eu » (et non « aie eu »).",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/22093/la-grammaire/les-pro-mots/pronoms/pronoms-relatifs/accord-du-verbe-avec-le-pronom-relatif-qui"
    },
    {
        id: "syn2",
        category: "Syntaxe",
        type: "erreur",
        topic: "Subjonctif après « craindre que »",
        question: CONSIGNE,
        options: [
            "Simon n'est pas retourné au Centre Bell depuis le dernier match.",
            "Après l'école, j'irai me promener à vélo dans les rues de mon quartier.",
            "Je crains qu'il est trop tôt pour prendre une décision.",
            "Donne-m'en encore, s'il te plait."
        ],
        correctAnswer: 2,
        explanation: "« Craindre que » commande le subjonctif : « je crains qu'il soit trop tôt ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21402/la-grammaire/le-verbe/modes-et-temps/le-subjonctif/valeurs-du-subjonctif"
    },
    {
        id: "syn3",
        category: "Syntaxe",
        type: "erreur",
        topic: "Pléonasme (prévoir d'avance)",
        question: CONSIGNE,
        options: [
            "La directrice, que j'ai rencontrée à la conférence, a exposé le projet avec ferveur.",
            "En général, il prévoit d'avance de prendre ses pilules.",
            "Elle a insisté pour aller à cette conférence malgré les critiques.",
            "Assieds-toi dans le fauteuil et attends-moi."
        ],
        correctAnswer: 1,
        explanation: "« Prévoir d'avance » est un pléonasme : « prévoir » signifie déjà « voir à l'avance ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/23628/le-vocabulaire/pleonasmes/liste-de-pleonasmes-frequents"
    },
    {
        id: "syn4",
        category: "Syntaxe",
        type: "erreur",
        topic: "Double marque de « de… dont »",
        question: CONSIGNE,
        options: [
            "C'est de cette voisine dont je t'ai parlé l'autre jour.",
            "Elle a insisté pour participer à la rencontre malgré son horaire chargé.",
            "Après avoir entendu le chat miauler, Isabelle s'est mise à le chercher.",
            "Son fils le lui promet chaque fois qu'il la voit."
        ],
        correctAnswer: 0,
        explanation: "« Dont » contient déjà « de » : la double marque est fautive. On dit « C'est de cette voisine que je t'ai parlé » ou « C'est cette voisine dont je t'ai parlé ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/22097/la-grammaire/les-pro-mots/pronoms/pronoms-relatifs/emploi-de-dont"
    },
    {
        id: "syn5",
        category: "Syntaxe",
        type: "erreur",
        topic: "Mode après « après que »",
        question: CONSIGNE,
        options: [
            "Il est allé se baigner après que ses parents soient arrivés.",
            "Je ne me souviens pas de ce que nous avons décidé lors de l'assemblée.",
            "Si j'étais plus en forme, je courrais tous les matins.",
            "Pour aider sa mère, il a sorti toutes les poubelles ce matin."
        ],
        correctAnswer: 0,
        explanation: "« Après que » introduit un fait réel et se construit avec l'indicatif : « après que ses parents sont arrivés ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/23472/la-syntaxe/les-conjonctions/emploi-de-apres-que"
    },
    {
        id: "syn6",
        category: "Syntaxe",
        type: "erreur",
        topic: "Se rappeler (transitif direct)",
        question: CONSIGNE,
        options: [
            "L'exercice dont je me rappelle est celui sur les multiplications.",
            "Le cuisinier a besoin d'autres ingrédients pour terminer son plat.",
            "Le président de cette entreprise a-t-il effectivement démissionné ?",
            "Malheureusement, je ne pourrai pas aller en Saskatchewan cet été."
        ],
        correctAnswer: 0,
        explanation: "« Se rappeler » est transitif direct (se rappeler quelque chose) : on dit « l'exercice que je me rappelle », et non « dont ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/24073/le-vocabulaire/verbes/se-rappeler-et-se-souvenir"
    },
    {
        id: "syn7",
        category: "Syntaxe",
        type: "erreur",
        topic: "Préposition (aller chez)",
        question: CONSIGNE,
        options: [
            "Je vais au dentiste demain matin.",
            "Il habite à Montréal depuis dix ans.",
            "Nous partons en vacances la semaine prochaine.",
            "Elle se souvient très bien de son enfance."
        ],
        correctAnswer: 0,
        explanation: "Devant un nom de personne, on emploie « chez » : « aller chez le dentiste ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/23789/la-syntaxe/les-prepositions/emploi-de-chez"
    },
    {
        id: "syn8",
        category: "Syntaxe",
        type: "erreur",
        topic: "Pronom relatif (dont / que)",
        question: CONSIGNE,
        options: [
            "C'est la personne à qui je pense le plus souvent.",
            "Le livre que j'ai besoin est malheureusement épuisé.",
            "Voici l'ami avec qui je voyage chaque été.",
            "C'est le sujet auquel je m'intéresse depuis longtemps."
        ],
        correctAnswer: 1,
        explanation: "On dit « avoir besoin de quelque chose » : le pronom correct est « dont ». « Le livre dont j'ai besoin ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/22097/la-grammaire/les-pro-mots/pronoms/pronoms-relatifs/emploi-de-dont"
    },
    {
        id: "syn9",
        category: "Syntaxe",
        type: "erreur",
        topic: "Construction de « préférer »",
        question: CONSIGNE,
        options: [
            "Bien qu'il soit tard, nous continuons de travailler.",
            "Il faut que tu fasses attention à la marche.",
            "Je préfère rester ici que de sortir sous la pluie.",
            "Après avoir mangé, il est parti sans dire un mot."
        ],
        correctAnswer: 2,
        explanation: "On préfère une chose À une autre, ou « plutôt que de ». Il faut dire « je préfère rester ici plutôt que de sortir ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/24073/le-vocabulaire/verbes/emploi-du-verbe-preferer"
    },
    {
        id: "syn10",
        category: "Syntaxe",
        type: "erreur",
        topic: "Construction de « pallier »",
        question: CONSIGNE,
        options: [
            "Ils ont pallié au manque de personnel en embauchant des étudiants.",
            "Elle a insisté pour venir malgré la tempête.",
            "Nous nous rappelons très bien cette histoire.",
            "Il ressemble beaucoup à son père."
        ],
        correctAnswer: 0,
        explanation: "« Pallier » est transitif direct : on pallie quelque chose (et non « à quelque chose »). « Ils ont pallié le manque de personnel ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/24073/le-vocabulaire/verbes/emploi-du-verbe-pallier"
    }
];
