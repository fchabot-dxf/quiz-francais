// Format « erreur » : repérer la phrase dont le mot ou le groupe de mots
// souligné (balise <u>) est fautif. correctAnswer = index de la phrase FAUTIVE.
const CONSIGNE = "Dans quelle phrase le mot ou le groupe de mots souligné présente-t-il une erreur ?";

export const orthographeGrammaticaleQuestions = [
    {
        id: "og1",
        category: "Orthographe grammaticale",
        type: "erreur",
        topic: "Adjectifs de couleur / déterminants",
        question: CONSIGNE,
        options: [
            "Ces souliers <u>bleu lavande</u> me plaisent énormément.",
            "Vous ne devrez payer <u>aucun</u> frais avant la fin des travaux.",
            "Ces mitaines <u>orange</u> iront parfaitement avec ton manteau.",
            "Il a dégusté des pétoncles <u>succulents</u> dans ce restaurant."
        ],
        correctAnswer: 1,
        explanation: "« Frais » est un nom qui n'a pas de singulier ; devant un tel nom, « aucun » se met au pluriel : « aucuns frais ». Les couleurs composées (bleu lavande) et les noms employés comme couleurs (orange) restent invariables.",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/24379/la-grammaire/le-determinant/determinant-indefini/emploi-de-aucun"
    },
    {
        id: "og2",
        category: "Orthographe grammaticale",
        type: "erreur",
        topic: "Participe passé placé en tête",
        question: CONSIGNE,
        options: [
            "C'est plus de cinquante kilomètres que j'ai <u>parcourus</u> avant d'atteindre le village.",
            "Je pense avoir déniché la biographie que vous m'avez <u>recommandée</u>.",
            "Elle était complètement <u>épuisée</u> après avoir grimpé la montagne.",
            "<u>Construit</u> il y a plus de dix ans, l'autoroute a déjà perdu son utilité."
        ],
        correctAnswer: 3,
        explanation: "« Construit » se rapporte à « l'autoroute », nom féminin : il faut donc « Construite ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21734/la-grammaire/le-verbe/accord-du-participe-passe/participe-passe-employe-seul"
    },
    {
        id: "og3",
        category: "Orthographe grammaticale",
        type: "erreur",
        topic: "Subjonctif",
        question: CONSIGNE,
        options: [
            "Bien que nous ne <u>soyons</u> pas certains, nous pensons avoir réussi.",
            "J'ai vu les chanteurs qui <u>partageaient</u> la scène avec des musiciens.",
            "Il faut que tu <u>crois</u> en toi pour surmonter cette épreuve.",
            "Ils ont insisté pour que nous ne <u>prenions</u> pas part à la réunion."
        ],
        correctAnswer: 2,
        explanation: "« Il faut que » commande le subjonctif : « que tu croies » (et non « crois », qui est l'indicatif).",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21402/la-grammaire/le-verbe/modes-et-temps/le-subjonctif/valeurs-du-subjonctif"
    },
    {
        id: "og4",
        category: "Orthographe grammaticale",
        type: "erreur",
        topic: "Tout adverbe",
        question: CONSIGNE,
        options: [
            "Ses sentiments <u>obsédants</u> compliquaient ses prises de décision.",
            "Je serais <u>prêt</u> à accepter de nouvelles responsabilités.",
            "Elle est <u>toute</u> essoufflée d'avoir couru aussi longtemps.",
            "<u>Quelle que</u> soit la difficulté, tout repose sur la façon d'agir."
        ],
        correctAnswer: 2,
        explanation: "« Essoufflée » commence par une voyelle : l'adverbe « tout » reste alors invariable (« tout essoufflée »).",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21787/la-grammaire/ladverbe/accord-de-tout-adverbe"
    },
    {
        id: "og5",
        category: "Orthographe grammaticale",
        type: "erreur",
        topic: "Participe passé des verbes pronominaux",
        question: CONSIGNE,
        options: [
            "Je pense avoir localisé les documents que vous m'avez <u>demandé</u> de récupérer.",
            "Elles se sont <u>rencontré</u> à l'école secondaire.",
            "Les trois hôtels que tu as <u>visités</u> figurent dans le nouveau guide.",
            "Ils se sont <u>souvenus</u> de ces moments joyeux pendant la fête."
        ],
        correctAnswer: 1,
        explanation: "Dans « se rencontrer », le pronom « se » est complément direct placé avant : le participe s'accorde (« se sont rencontrées »).",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21730/la-grammaire/le-verbe/accord-du-participe-passe/accord-du-participe-passe-des-verbes-pronominaux"
    },
    {
        id: "og6",
        category: "Orthographe grammaticale",
        type: "erreur",
        topic: "Adjectifs de couleur variables",
        question: CONSIGNE,
        options: [
            "Elle porte très souvent des pantalons <u>rose</u>.",
            "Nous avons pris <u>toutes</u> nos vacances en début d'année.",
            "La façade de l'hôtel de ville compte de nombreux <u>soupiraux</u>.",
            "Environ <u>trois cent cinquante</u> coureurs ont pris part au marathon."
        ],
        correctAnswer: 0,
        explanation: "« Rose » est un véritable adjectif : il s'accorde (« des pantalons roses »). Seuls les noms employés comme couleurs (orange, marron) restent invariables.",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21764/la-grammaire/ladjectif/accord-de-ladjectif/accord-des-adjectifs-de-couleur"
    },
    {
        id: "og7",
        category: "Orthographe grammaticale",
        type: "erreur",
        topic: "Conditionnel / futur",
        question: CONSIGNE,
        options: [
            "Elles ont insisté pour que nous ne les <u>accompagnions</u> pas.",
            "Lors de ma prochaine compétition, je <u>lèverai</u> cinquante kilogrammes de plus.",
            "Ce sont les résultats obtenus qui <u>détermineront</u> la suite.",
            "Si j'avais plus de temps, je <u>courais</u> volontiers avec toi."
        ],
        correctAnswer: 3,
        explanation: "Après « si » + imparfait, la principale se met au conditionnel : « je courrais » (deux « r »).",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21419/la-grammaire/le-verbe/modes-et-temps/le-conditionnel/emploi-du-conditionnel"
    },
    {
        id: "og8",
        category: "Orthographe grammaticale",
        type: "erreur",
        topic: "Participe passé sans auxiliaire",
        question: CONSIGNE,
        options: [
            "<u>Excepté</u> Anna et Laurianne, ils avaient tous oublié leur repas.",
            "Les deux auberges où tu as <u>séjournées</u> se trouvent dans le guide officiel.",
            "La manière dont ils ont <u>résolu</u> cette situation est remarquable.",
            "<u>Vues</u> sous cet angle, les solutions simples semblent insuffisantes."
        ],
        correctAnswer: 1,
        explanation: "« Séjourner » est intransitif ; « où » n'est pas un complément direct. Le participe reste donc invariable : « où tu as séjourné ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21711/la-grammaire/le-verbe/accord-du-participe-passe/accord-du-participe-passe-avec-lauxiliaire-avoir"
    },
    {
        id: "og9",
        category: "Orthographe grammaticale",
        type: "erreur",
        topic: "Accord de demi",
        question: CONSIGNE,
        options: [
            "<u>Édifiée</u> en 1890, la gare centrale dessert quelques villes de la région.",
            "À cause des embouteillages, elle n'est arrivée qu'à cinq heures et <u>demi</u>.",
            "L'aube se levait, <u>effaçant</u> la lueur des étoiles sous un voile de brume.",
            "Le campeur est sorti pieds <u>nus</u> de sa tente, totalement détendu."
        ],
        correctAnswer: 1,
        explanation: "Placé après le nom, « demi » s'accorde en genre : « cinq heures et demie ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21774/la-grammaire/ladjectif/accord-de-ladjectif/accord-de-demi"
    },
    {
        id: "og10",
        category: "Orthographe grammaticale",
        type: "erreur",
        topic: "Impératif",
        question: CONSIGNE,
        options: [
            "<u>Informes</u>-nous dès que possible si ça tourne mal.",
            "Il est important que je <u>résolve</u> ce problème avant la fin de la journée.",
            "Les arguments <u>dérivèrent</u> rapidement vers des considérations générales.",
            "Bien qu'ils n'<u>aient</u> pas atteint leurs objectifs, on ne peut nier leurs efforts."
        ],
        correctAnswer: 0,
        explanation: "À l'impératif, les verbes en « -er » ne prennent pas de « s » (sauf devant « en » ou « y ») : « Informe-nous ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21411/la-grammaire/le-verbe/modes-et-temps/limperatif/formation-de-limperatif"
    },
    {
        id: "og11",
        category: "Orthographe grammaticale",
        type: "erreur",
        topic: "Pluriels particuliers",
        question: CONSIGNE,
        options: [
            "<u>Quatre mille</u> manifestants se sont retrouvés sur la place du village.",
            "Il a des <u>joujoux</u> en forme de dinosaures aquatiques.",
            "Des propriétaires malhonnêtes font signer aux aînés des <u>bails</u> abusifs.",
            "Le chercheur était à des <u>années-lumière</u> de la bonne solution."
        ],
        correctAnswer: 2,
        explanation: "Le pluriel de « bail » est « baux ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21813/la-grammaire/le-nom/le-nombre-du-nom/pluriel-des-noms-communs"
    },
    {
        id: "og12",
        category: "Orthographe grammaticale",
        type: "erreur",
        topic: "Participe passé de « coûter »",
        question: CONSIGNE,
        options: [
            "<u>Érigé</u> il y a plus de cent ans, ce pont est toujours en service.",
            "Les deux cent cinquante dollars que ces réparations ont <u>coutés</u> ont été bien investis.",
            "Tu aurais <u>dû</u> terminer ce projet bien avant la date prévue.",
            "Les secousses qu'il y a <u>eu</u> cette nuit ont provoqué des dégâts."
        ],
        correctAnswer: 1,
        explanation: "Au sens de « valoir un prix », « coûter » est intransitif : le montant est un complément de mesure, pas un COD. Le participe reste invariable (« couté »).",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21716/la-grammaire/le-verbe/accord-du-participe-passe/participe-passe-des-verbes-impersonnels-et-de-couter-peser-valoir-vivre"
    },
    {
        id: "og13",
        category: "Orthographe grammaticale",
        type: "erreur",
        topic: "Tout déterminant",
        question: CONSIGNE,
        options: [
            "Il est possible de louer un appartement pour <u>tout</u> une semaine.",
            "Des vendeurs <u>peu</u> scrupuleux font signer des contrats désavantageux.",
            "Aucun paiement ne <u>leur</u> sera exigé avant la livraison.",
            "<u>Quelque</u> imparfaites qu'elles soient, leurs propositions méritent examen."
        ],
        correctAnswer: 0,
        explanation: "Devant « une semaine » (féminin), le déterminant « tout » s'accorde : « toute une semaine ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21786/la-grammaire/le-determinant/accord-de-tout"
    },
    {
        id: "og14",
        category: "Orthographe grammaticale",
        type: "erreur",
        topic: "Participe passé + COD antéposé",
        question: CONSIGNE,
        options: [
            "Ces bâtiments, que l'on a <u>vus</u> pousser comme des champignons, sont bien entretenus.",
            "L'idée proposée est plus intéressante que je l'avais <u>imaginé</u>.",
            "Des solutions innovantes, ils en ont <u>proposé</u> des dizaines cette année.",
            "Les présidents se sont <u>succédé</u> sans heurts à la tête de l'organisme."
        ],
        correctAnswer: 1,
        explanation: "« l' » reprend « l'idée » (féminin), complément direct placé avant le verbe : il faut « imaginée ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21711/la-grammaire/le-verbe/accord-du-participe-passe/accord-du-participe-passe-avec-lauxiliaire-avoir"
    },
    {
        id: "og15",
        category: "Orthographe grammaticale",
        type: "erreur",
        topic: "Même adverbe",
        question: CONSIGNE,
        options: [
            "Elles ont <u>mêmes</u> insisté pour que je reste plus longtemps à la soirée.",
            "Ses propos <u>choquants</u> ont vraiment dépassé les bornes !",
            "Le professeur ne tolérait aucun <u>différend</u> dans sa salle de cours.",
            "Les ingénieurs ont essayé de <u>contourner</u> le problème sans le résoudre."
        ],
        correctAnswer: 0,
        explanation: "Ici « même » signifie « aussi, y compris » : c'est un adverbe, donc invariable (« elles ont même insisté »).",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21785/la-grammaire/le-determinant/accord-de-meme"
    },
    {
        id: "og16",
        category: "Orthographe grammaticale",
        type: "erreur",
        topic: "Confusion de verbes au futur",
        question: CONSIGNE,
        options: [
            "Les technologies modernes <u>créeront</u> de nouvelles possibilités d'étudier.",
            "Une fois le foin séché, les agriculteurs en feront des bottes qu'ils <u>liront</u> par deux.",
            "Malgré les objections, l'employée <u>maintint</u> fermement sa position.",
            "Ce geste, anodin en apparence, <u>eut</u> des conséquences irréparables."
        ],
        correctAnswer: 1,
        explanation: "Le contexte (attacher des bottes de foin) appelle le verbe « lier » : « qu'ils lieront ». « Liront » est le futur de « lire ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21418/la-grammaire/le-verbe/modes-et-temps/le-futur/emploi-du-futur-simple"
    },
    {
        id: "og17",
        category: "Orthographe grammaticale",
        type: "erreur",
        topic: "Pluriel des noms en -au",
        question: CONSIGNE,
        options: [
            "<u>Établie</u> depuis plus de deux cents ans, cette université attire le monde entier.",
            "C'est ce renard <u>roux</u> qui a saccagé mon jardin.",
            "Les <u>sarraux</u> sont obligatoires à l'intérieur du laboratoire.",
            "Les <u>garde-robes</u> de la reine sont immenses."
        ],
        correctAnswer: 2,
        explanation: "Le pluriel de « sarrau » est « sarraus » (comme « landau/landaus »), et non « sarraux ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21813/la-grammaire/le-nom/le-nombre-du-nom/pluriel-des-noms-communs"
    },
    {
        id: "og18",
        category: "Orthographe grammaticale",
        type: "erreur",
        topic: "Participe passé « fait » + infinitif",
        question: CONSIGNE,
        options: [
            "Je crois avoir trouvé la référence que vous m'avez <u>faite</u> chercher.",
            "La plupart des spectateurs <u>rencontrés</u> n'ont eu que de bons commentaires.",
            "Plusieurs commerces se sont <u>succédé</u> à ce coin de rue en dix ans.",
            "Les étudiants <u>fatigués</u> ont quitté la salle après l'examen."
        ],
        correctAnswer: 0,
        explanation: "Suivi d'un infinitif, le participe « fait » reste toujours invariable : « que vous m'avez fait chercher ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21723/la-grammaire/le-verbe/accord-du-participe-passe/participe-passe-suivi-dun-infinitif"
    },
    {
        id: "og19",
        category: "Orthographe grammaticale",
        type: "erreur",
        topic: "Accord de « tel »",
        question: CONSIGNE,
        options: [
            "Cet été, la station de ski a remplacé tous ses <u>remonte-pentes</u>.",
            "Malgré tous <u>leurs</u> efforts, les dysfonctionnements persistent.",
            "Des feuilles <u>rougeâtres</u> tapissaient le sol de ce magnifique parc.",
            "Il aimerait leur raconter <u>tel</u> anecdote."
        ],
        correctAnswer: 3,
        explanation: "« Anecdote » est un nom féminin : « telle anecdote ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21778/la-grammaire/ladjectif/accord-de-ladjectif/accord-de-tel-tel-que-et-tel-quel"
    },
    {
        id: "og20",
        category: "Orthographe grammaticale",
        type: "erreur",
        topic: "Quelque adverbe devant un nombre",
        question: CONSIGNE,
        options: [
            "Cet employé <u>négligent</u> a fait perdre un gros contrat à son entreprise.",
            "L'enseignante a demandé de regrouper les jetons en des <u>touts</u> de taille égale.",
            "Ce chef d'orchestre <u>influent</u> a su créer une belle cohésion.",
            "<u>Quelques</u> vingt-cinq danseurs de flamenco se partageaient la scène."
        ],
        correctAnswer: 3,
        explanation: "Devant un nombre, « quelque » signifie « environ » : c'est un adverbe invariable (« quelque vingt-cinq danseurs »).",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21782/la-grammaire/le-determinant/accord-de-quelque"
    },
    {
        id: "og21",
        category: "Orthographe grammaticale",
        type: "erreur",
        topic: "Quoi que / quoique",
        question: CONSIGNE,
        options: [
            "<u>Quoiqu'</u>il en dise, mon idée n'était pas si inintéressante que cela.",
            "Il est encore possible de réserver une chambre pour <u>toute</u> une semaine.",
            "Ce n'est pas une question de stratégie, mais <u>plutôt</u> une question de perspective.",
            "<u>Quel</u> que soit le résultat, ces chercheurs auront raffiné leurs méthodes."
        ],
        correctAnswer: 0,
        explanation: "Ici, le sens est « peu importe ce qu'il en dise » : il faut la locution « quoi qu' » en deux mots. « Quoiqu' » signifie « bien que ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/22335/lorthographe/homophones/quoique-et-quoi-que"
    },
    {
        id: "og22",
        category: "Orthographe grammaticale",
        type: "erreur",
        topic: "Verbes pronominaux (se permettre, se faire)",
        question: CONSIGNE,
        options: [
            "Nous nous sommes <u>parlé</u> pendant des heures au téléphone.",
            "Elle s'est <u>permise</u> de répondre à ma place.",
            "Les lettres qu'il a <u>écrites</u> sont vraiment touchantes.",
            "Ils se sont <u>succédé</u> à ce poste sans jamais se rencontrer."
        ],
        correctAnswer: 1,
        explanation: "Dans « se permettre quelque chose », « se » est complément indirect et le COD (« de répondre ») suit le verbe : le participe reste invariable (« elle s'est permis »).",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21730/la-grammaire/le-verbe/accord-du-participe-passe/accord-du-participe-passe-des-verbes-pronominaux"
    },
    {
        id: "og23",
        category: "Orthographe grammaticale",
        type: "erreur",
        topic: "Demi devant le nom",
        question: CONSIGNE,
        options: [
            "Ils ont couru une <u>demi-heure</u> avant l'orage.",
            "Nous avons attendu deux heures et <u>demie</u>.",
            "Les <u>demis-finales</u> auront lieu samedi prochain.",
            "Il est midi et <u>demi</u>."
        ],
        correctAnswer: 2,
        explanation: "Placé avant le nom et relié par un trait d'union, « demi » est invariable : « les demi-finales ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21774/la-grammaire/ladjectif/accord-de-ladjectif/accord-de-demi"
    },
    {
        id: "og24",
        category: "Orthographe grammaticale",
        type: "erreur",
        topic: "Se faire + infinitif / censé",
        question: CONSIGNE,
        options: [
            "Je me suis <u>rendu</u> compte de mon erreur trop tard.",
            "La somme qu'elle a <u>dépensée</u> est vraiment énorme.",
            "Ils sont <u>censés</u> arriver à midi.",
            "Elle s'est <u>faite</u> couper les cheveux hier."
        ],
        correctAnswer: 3,
        explanation: "Devant un infinitif, « fait » du pronominal « se faire » reste invariable : « elle s'est fait couper les cheveux ».",
        bdlLink: "https://vitrinelinguistique.oqlf.gouv.qc.ca/21723/la-grammaire/le-verbe/accord-du-participe-passe/participe-passe-suivi-dun-infinitif"
    }
];
