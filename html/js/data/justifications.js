// Format « justification » : la phrase (stem) ne contient PAS d'erreur.
// Choisir l'explication qui justifie l'emploi ou l'accord du mot souligné.
// correctAnswer = index de la bonne justification.
const CONSIGNE_GRAM = "Cette phrase ne contient pas d'erreur. Choisissez l'explication qui justifie l'emploi ou l'accord du mot souligné.";
const CONSIGNE_SYNT = "Cette phrase ne contient pas d'erreur. Choisissez l'explication qui justifie l'emploi du mot ou du signe de ponctuation souligné.";

export const justificationsQuestions = [
    {
        id: "just1",
        category: "Justifications",
        type: "justification",
        topic: "Adjectif verbal",
        question: CONSIGNE_GRAM,
        stem: "Cet enseignant <u>exigeant</u> envers chaque élève de son groupe est estimé de toute la communauté.",
        options: [
            "« Exigeant » est un participe présent et est donc invariable.",
            "« Exigeant » est un adjectif verbal qui s'accorde en genre et en nombre avec le nom « enseignant ».",
            "« Exigeant » est un adjectif verbal qui s'accorde en genre et en nombre avec le nom « élève ».",
            "« Exigeant » est un adjectif verbal qui s'accorde en genre et en nombre avec le nom « groupe »."
        ],
        correctAnswer: 1,
        explanation: "« Exigeant » exprime une qualité de l'enseignant : c'est un adjectif verbal, qui s'accorde avec « enseignant » (masculin singulier, forme ici sans marque visible).",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21796/la-grammaire/le-participe-present-et-ladjectif-verbal/distinction-entre-le-participe-present-et-ladjectif-verbal"
    },
    {
        id: "just2",
        category: "Justifications",
        type: "justification",
        topic: "Pronom personnel « lui »",
        question: CONSIGNE_GRAM,
        stem: "L'athlète paralympique de l'équipe canadienne a offert à la foule une expérience mémorable qui <u>lui</u> a valu des applaudissements sans fin.",
        options: [
            "Le pronom « lui » remplace le GPrép « à cette équipe ».",
            "Le pronom « lui » remplace le GPrép « à cette foule ».",
            "Le pronom « lui » remplace le GPrép « à cette athlète ».",
            "Le pronom « lui » remplace le GPrép « à cette expérience »."
        ],
        correctAnswer: 2,
        explanation: "C'est l'athlète qui reçoit les applaudissements : « lui » reprend « à cet(te) athlète » (bénéficiaire de l'action).",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/22089/la-grammaire/les-pro-mots/pronoms/pronoms-personnels/emploi-des-pronoms-personnels"
    },
    {
        id: "just3",
        category: "Justifications",
        type: "justification",
        topic: "Pronom relatif « que » attribut",
        question: CONSIGNE_GRAM,
        stem: "La sympathique personne <u>que</u> ma cousine est devenue ressemble beaucoup à sa propre mère.",
        options: [
            "Le pronom relatif « que » est complément direct du verbe « devenir ».",
            "Le pronom relatif « que » est attribut du sujet « ma cousine ».",
            "Le pronom relatif « que » est complément du nom « personne ».",
            "Le pronom relatif « que » est attribut du sujet « la sympathique personne »."
        ],
        correctAnswer: 1,
        explanation: "« Devenir » est un verbe attributif : « que » (mis pour « la sympathique personne ») est attribut du sujet « ma cousine ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/22093/la-grammaire/les-pro-mots/pronoms/pronoms-relatifs/emploi-de-que"
    },
    {
        id: "just4",
        category: "Justifications",
        type: "justification",
        topic: "Participe passé avec « en »",
        question: CONSIGNE_GRAM,
        stem: "Tout au long de notre tour du monde, nous en avons <u>rencontré</u> beaucoup, des gens accueillants.",
        options: [
            "Le participe est invariable, car le complément direct (repris par « en ») est placé après le verbe.",
            "Le participe est invariable, car le verbe « rencontrer » est ici transitif indirect.",
            "Le participe est invariable, car son complément direct masculin singulier est placé avant le verbe.",
            "Le participe est invariable, car seule une partie du complément direct est placée avant le verbe."
        ],
        correctAnswer: 0,
        explanation: "Le vrai complément direct, « des gens accueillants » (repris par « en »), est placé après le verbe : le participe reste invariable.",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21719/la-grammaire/le-verbe/accord-du-participe-passe/participe-passe-precede-de-en"
    },
    {
        id: "just5",
        category: "Justifications",
        type: "justification",
        topic: "« quel que » en deux mots",
        question: CONSIGNE_GRAM,
        stem: "Elles trouveront des solutions, <u>quelles</u> que soient les difficultés.",
        options: [
            "« Quelles » est un adjectif qui s'accorde avec le nom « solutions ».",
            "« Quelles » s'accorde avec le pronom personnel « elles ».",
            "« Quelles » est un déterminant interrogatif qui s'accorde avec le nom « difficultés ».",
            "« Quelles » est un adjectif qui s'accorde avec le nom « difficultés »."
        ],
        correctAnswer: 3,
        explanation: "Dans « quel que » en deux mots, « quel » s'accorde avec le sujet du verbe être qui suit, ici « les difficultés » (féminin pluriel).",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/22336/lorthographe/homophones/quel-que-et-quelque"
    },
    {
        id: "just6",
        category: "Justifications",
        type: "justification",
        topic: "Deux-points (cause)",
        question: CONSIGNE_SYNT,
        stem: "Je suis arrivé en retard à l'université <u>:</u> ma voiture est tombée en panne.",
        options: [
            "Les deux-points introduisent une cause.",
            "Les deux-points introduisent une énumération.",
            "Les deux-points introduisent une conséquence.",
            "Les deux-points introduisent une opposition."
        ],
        correctAnswer: 0,
        explanation: "La seconde partie explique pourquoi je suis arrivé en retard : les deux-points introduisent une cause.",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21245/la-ponctuation/le-deux-points/fonctions-du-deux-points"
    },
    {
        id: "just7",
        category: "Justifications",
        type: "justification",
        topic: "Virgules (relative explicative)",
        question: CONSIGNE_SYNT,
        stem: "Mon père<u>,</u> qui a bien dormi<u>,</u> est plein d'énergie.",
        options: [
            "Les virgules encadrent une subordonnée relative explicative.",
            "Les virgules encadrent une subordonnée relative déterminative.",
            "Les virgules encadrent un complément circonstanciel.",
            "Les virgules encadrent une subordonnée complétive."
        ],
        correctAnswer: 0,
        explanation: "La relative « qui a bien dormi » ajoute une information non essentielle : c'est une relative explicative, encadrée de virgules.",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21269/la-ponctuation/la-virgule/virgule-et-subordonnee-relative"
    },
    {
        id: "just8",
        category: "Justifications",
        type: "justification",
        topic: "Pronom relatif « auxquels »",
        question: CONSIGNE_SYNT,
        stem: "Les ouvrages <u>auxquels</u> il a fait allusion pendant le cours sont vraiment instructifs.",
        options: [
            "« Auxquels » est un pronom relatif complément direct du verbe.",
            "« Auxquels » est un pronom relatif complément de phrase.",
            "« Auxquels » est un pronom démonstratif dont l'antécédent est « ouvrage ».",
            "« Auxquels » est un pronom relatif complément indirect du verbe."
        ],
        correctAnswer: 3,
        explanation: "On dit « faire allusion à quelque chose » : « auxquels » (à + lesquels) est complément indirect du verbe.",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/22095/la-grammaire/les-pro-mots/pronoms/pronoms-relatifs/emploi-de-lequel-et-de-ses-composes"
    }
];
