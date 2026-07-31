// Format « erreur » : repérer la phrase dans laquelle le marqueur de relation
// souligné est mal employé (relation logique incohérente).
const CONSIGNE = "Dans quelle phrase le marqueur de relation souligné est-il mal employé ?";

export const marqueursQuestions = [
    {
        id: "mr1",
        category: "Marqueurs de relation",
        type: "erreur",
        topic: "Conséquence incohérente",
        question: CONSIGNE,
        options: [
            "Je vous donnerai une réponse dès que possible, <u>mais</u> je dois consulter mes collègues avant.",
            "Ce produit est recommandé pour les enfants, <u>à savoir</u> ceux de moins de 10 ans.",
            "Il est parti trop rapidement, <u>c'est pourquoi</u> il a eu pleinement le temps de nous saluer.",
            "Ils sont restés à la maison <u>parce que</u> la réunion a été annulée."
        ],
        correctAnswer: 2,
        explanation: "« C'est pourquoi » annonce une conséquence logique, mais partir vite ne peut pas donner « pleinement le temps » de saluer : le lien est incohérent.",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/25160/la-redaction-et-la-communication/organisation-textuelle/generalites-sur-les-charnieres"
    },
    {
        id: "mr2",
        category: "Marqueurs de relation",
        type: "erreur",
        topic: "Cause inversée",
        question: CONSIGNE,
        options: [
            "Elle souhaite venir à la soirée <u>bien qu'</u>elle soit fatiguée.",
            "Nous avons reçu plusieurs candidats; <u>d'ailleurs</u>, aucun n'a été retenu.",
            "Les transports publics étaient en grève <u>parce que</u> je suis arrivée en retard.",
            "Il préfère travailler seul, <u>car</u> il trouve cela plus efficace."
        ],
        correctAnswer: 2,
        explanation: "« Parce que » inverse la cause : c'est la grève qui cause le retard, et non l'inverse. Il faudrait « de sorte que » ou « si bien que ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/25159/la-redaction-et-la-communication/organisation-textuelle/liste-de-charnieres"
    },
    {
        id: "mr3",
        category: "Marqueurs de relation",
        type: "erreur",
        topic: "Conséquence contradictoire",
        question: CONSIGNE,
        options: [
            "Il pleut, <u>donc</u> je prends mon parapluie.",
            "Elle est très douée, <u>par contre</u> elle manque encore d'expérience.",
            "Il n'a pas étudié, <u>c'est pourquoi</u> il a réussi brillamment son examen.",
            "Nous partons tôt <u>afin d'</u>éviter les bouchons."
        ],
        correctAnswer: 2,
        explanation: "Ne pas étudier ne peut pas entraîner logiquement une réussite brillante : « c'est pourquoi » (conséquence) est mal employé ; on attendrait une opposition (« pourtant »).",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/25159/la-redaction-et-la-communication/organisation-textuelle/liste-de-charnieres"
    },
    {
        id: "mr4",
        category: "Marqueurs de relation",
        type: "erreur",
        topic: "Cause positive / négative",
        question: CONSIGNE,
        options: [
            "Elle sourit, <u>car</u> elle vient d'apprendre une bonne nouvelle.",
            "Il a été félicité <u>grâce à</u> son échec cuisant.",
            "<u>Puisque</u> tu insistes, je viendrai avec toi.",
            "Il travaille très fort <u>afin de</u> réussir ses examens."
        ],
        correctAnswer: 1,
        explanation: "« Grâce à » introduit une cause favorable ; un « échec cuisant » est négatif. Il faudrait « malgré » ou « à cause de ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/25159/la-redaction-et-la-communication/organisation-textuelle/liste-de-charnieres"
    },
    {
        id: "mr5",
        category: "Marqueurs de relation",
        type: "erreur",
        topic: "Opposition mal choisie",
        question: CONSIGNE,
        options: [
            "<u>Étant donné</u> la pluie, le match a été reporté.",
            "Il est malade; <u>néanmoins</u>, il tient à travailler.",
            "Elle a beaucoup dormi, <u>en revanche</u> elle est parfaitement reposée.",
            "<u>Dès que</u> tu arrives, appelle-moi."
        ],
        correctAnswer: 2,
        explanation: "« En revanche » marque une opposition ; or être reposé est la conséquence normale d'avoir beaucoup dormi. On attendrait « aussi » ou « donc ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/25159/la-redaction-et-la-communication/organisation-textuelle/liste-de-charnieres"
    },
    {
        id: "mr6",
        category: "Marqueurs de relation",
        type: "erreur",
        topic: "Addition vs opposition",
        question: CONSIGNE,
        options: [
            "Ce logement est spacieux; <u>de plus</u>, il est très bien situé.",
            "Ce logement est spacieux; <u>cependant</u>, il est aussi lumineux et bien situé.",
            "<u>Comme</u> il pleuvait, nous sommes restés à l'intérieur.",
            "Il a réussi <u>parce qu'</u>il a beaucoup travaillé."
        ],
        correctAnswer: 1,
        explanation: "« Cependant » annonce une opposition, mais « lumineux et bien situé » va dans le même sens que « spacieux » : il faudrait un marqueur d'addition (« de plus »).",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/25159/la-redaction-et-la-communication/organisation-textuelle/liste-de-charnieres"
    }
];
