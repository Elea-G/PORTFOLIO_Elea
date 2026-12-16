/* ============================================
   data.js — TOUTES les données du portfolio.
   Pour ajouter un projet, une certification ou un article de veille,
   il suffit de modifier ce fichier : le rendu (main.js) s'adapte seul.
   Aucune donnée confidentielle d'entreprise ou de client ici.
   ============================================ */
window.PORTFOLIO = {

    /* Les 6 blocs de compétences du tableau de synthèse E5 (BTS SIO 2026) */
    blocs: [
        { id: 'patrimoine', titre: 'Gérer le patrimoine informatique' },
        { id: 'incidents', titre: 'Répondre aux incidents et aux demandes d’assistance et d’évolution' },
        { id: 'presence', titre: 'Développer la présence en ligne de l’organisation' },
        { id: 'projet', titre: 'Travailler en mode projet' },
        { id: 'service', titre: 'Mettre à disposition des utilisateurs un service informatique' },
        { id: 'devpro', titre: 'Organiser son développement professionnel' }
    ],

    /* Parcours (frise chronologique) */
    parcours: [
        {
            periode: '2025',
            titre: 'Baccalauréat Général',
            lieu: 'Lycée Marguerite Filhol, Fumel',
            texte: 'Spécialités Sciences de l’Ingénieur et Mathématiques : de bonnes bases pour me diriger vers l’informatique.'
        },
        {
            periode: 'En cours',
            titre: 'BTS SIO option SLAM',
            lieu: 'Formation',
            texte: 'Solutions Logicielles et Applications Métiers : cahier des charges, spécifications, développement et intégration.'
        },
        {
            periode: 'En alternance',
            titre: 'Apprentie au Cabinet PAGOS',
            lieu: 'Cabinet PAGOS',
            texte: 'Projets clients autour des progiciels ERP : requêtes SQL, tableaux de bord, configurateurs, site WebTask.'
        },
        {
            periode: 'Objectif',
            titre: 'Continuer chez PAGOS',
            lieu: 'Cabinet PAGOS',
            texte: 'J’aimerais continuer à travailler dans mon entreprise.'
        }
    ],

    /* Compétences techniques, regroupées (aucun niveau chiffré : rien d'inventé) */
    competences: [
        {
            categorie: 'Développement web',
            description: 'Création de sites web responsives et interactifs.',
            items: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Symfony', 'Twig', 'MySQL']
        },
        {
            categorie: 'Base de données',
            description: 'Gestion et exploitation de bases de données relationnelles.',
            items: ['Requêtes SQL', 'MySQL']
        },
        {
            categorie: 'Business Intelligence',
            description: 'Conception et réalisation de tableaux de bord dynamiques.',
            items: ['Tableaux de bord', 'JasperSoft', 'États d’édition']
        },
        {
            categorie: 'ERP & logique applicative',
            description: 'Création de configurateurs basés sur des scénarios de questions et l’application de formules.',
            items: ['ERP', 'Configurateurs', 'Modélisation de processus métiers']
        }
    ],

    /* Réalisations professionnelles — rattachées au tableau E5 */
    projets: [
        {
            id: 'nva',
            categorie: 'Entreprise',
            titre: 'Réalisation d’un flux NVA',
            sousTitre: 'Cabinet PAGOS · ERP',
            resume: 'Conception et développement d’un flux complet permettant d’assurer le suivi de la non valeur ajoutée (NVA) par employé.',
            periode: 'du 01/10/2025 – 01/05/2026',
            bloc: 'incidents',
            image: 'images/FLUX NVA.png',
            tags: ['ERP', 'Reporting', 'Tableau de bord', 'JasperSoft'],
            realisations: [
                'Tableau de bord NVA par employé : suivi sur un mois glissant, tâches refusées, heures de reprises en cours, graphique par rapport à l’objectif.',
                'Tableau de bord NVA globale : vue d’ensemble sur tous les employés, avec tableaux donnant accès aux requêtes de détail.',
                'Configurateur « NVA Mesure » : lance le calcul de la NVA et liste les NVA par employé et par mois.',
                'État d’édition créé sur JasperSoft pour sortir la mesure de la performance par employé et par mois.'
            ],
            livrables: [{ label: 'Dossier de réalisation (PDF)', href: 'documents/Projet 1_Construction du flux NVA_EG.pdf' }],
            code: null
        },
        {
            id: 'webtask',
            categorie: 'Entreprise',
            titre: 'Amélioration d’un site Web',
            sousTitre: 'Cabinet PAGOS · Site WebTask',
            resume: 'Le projet WebTask vise à développer le site de suivi de projet interne à PAGOS, également utilisé par les clients du Cabinet. En 2ème année, j’y ai ajouté la gestion des versions des tâches.',
            periode: 'du 16/04/2026 – 30/04/2027',
            bloc: 'presence',
            image: 'images/SITE WTK.png',
            tags: ['PHP', 'Symfony', 'Twig', 'JavaScript'],
            realisations: [
                'Page de connexion et création d’un rôle « développeur ».',
                'Bas de page : modification de la version possible uniquement pour certains rôles attribués.',
                'Page d’historique des versions, visible uniquement pour certains rôles attribués.',
                'Gestion des versions des tâches : les commentaires d’une tâche sont regroupés par version (V00.00, V01.00, V02.00…).',
                'Rubrique « Anciens commentaires » : liste des versions avec statut, date et nombre de commentaires, filtre « Tout afficher » et affichage de la version choisie.'
            ],
            livrables: [{ label: 'Dossier de réalisation (PDF)', href: 'documents/Projet 2_Développement et amélioration du site Webtask_EG.pdf' }],
            code: null
        },
        {
            id: 'stock',
            categorie: 'Entreprise',
            titre: 'Déploiement d’un configurateur',
            sousTitre: 'Cabinet PAGOS · ERP · pour un client',
            resume: 'Créer un configurateur permettant de faire des mouvements de stocks, et plus particulièrement des transferts et des sorties.',
            periode: 'du 01/02/2026 – 01/03/2026',
            bloc: 'service',
            image: 'images/MOUVEMENT DE STOCKS.png',
            tags: ['ERP', 'Configurateur', 'Gestion de stock'],
            realisations: [
                'Demande du client : transferts et sorties de stock, avec une cause saisie pour garder une trace.',
                'Configurateur « tronc commun » qui redirige vers le configurateur adapté (entrer, transférer, sortir du stock, etc.).',
                'Configurateur « Sortir du stock » : sélection par n° de série ou de lot, saisie de la quantité et du motif, mise à jour de l’entité « Mouvementer les stocks ».'
            ],
            livrables: [{ label: 'Dossier de réalisation (PDF)', href: 'documents/Projet 3_Déploiement d’un configurateur de gestion des mouvements de stock_EG.pdf' }],
            code: null
        },
        {
            id: 'refonte-pagos',
            categorie: 'Entreprise',
            titre: 'Refonte du site de l’entreprise',
            sousTitre: 'Cabinet PAGOS · Site web',
            resume: 'Refonte du site web de PAGOS (projet en cours), avec un site de développement sécurisé pour que mes N+1 suivent l’avancement.',
            periode: 'du 16/09/2026 – 01/02/2027 (en cours)',
            bloc: 'presence',
            image: 'images/REFONTE PAGOS.png',
            tags: ['HTML', 'CSS', 'JavaScript', 'Figma'],
            realisations: [
                'Sauvegarde en local de l’ancien site WordPress (fichiers et export SQL) avant le début des travaux.',
                'Maquettes réalisées sur Figma.',
                'Développement du site sans WordPress, avec des fichiers CSS et JavaScript séparés par page.',
                'Création du sous-domaine dev.pagos.fr, sécurisé (identification obligatoire), où les évolutions sont mises en ligne au fur et à mesure pour mes N+1.'
            ],
            livrables: [{ label: 'Dossier de réalisation (PDF)', href: 'documents/Projet 5_Refonte du site pagos.fr_EG.pdf' }],
            code: null
        },
        {
            id: 'transfert-lots',
            categorie: 'Entreprise',
            titre: 'Déploiement d’un configurateur transfert multi-lots',
            sousTitre: 'Cabinet PAGOS · ERP · pour un client',
            resume: 'Configurateur permettant de scanner plusieurs numéros de lot à la suite pour les transférer en une seule fois vers un emplacement et/ou un lieu de stockage de destination.',
            periode: 'du 10/11/2026 – 12/11/2026',
            bloc: 'service',
            image: 'images/TRANSFERT MULTI-LOTS.png',
            tags: ['ERP', 'Configurateur', 'Gestion de stock'],
            realisations: [
                'Scan de plusieurs numéros de lot à la suite, provenant du même lieu de stockage et du même emplacement que le premier lot scanné.',
                'Contrôle à la saisie : la validation est bloquée avec un message si le lieu de stockage ou l’emplacement d’origine diffère de celui du premier lot.',
                'Saisie de l’emplacement et/ou du lieu de stockage de destination, puis confirmation du transfert (Oui / Non).'
            ],
            livrables: [{ label: 'Dossier de réalisation (PDF)', href: 'documents/Projet 6_Configurateur de transfert de stock multi-lots_EG.pdf' }],
            code: null
        },
        {
            id: 'portfolio',
            categorie: 'Formation',
            titre: 'Sauvegarde et sécurisation du portfolio',
            sousTitre: 'Formation · PORTFOLIO',
            resume: 'Site statique déployé sur GitHub Pages, avec sauvegarde locale du dépôt GitHub.',
            periode: 'du 01/05/2026 – 30/04/2027',
            bloc: 'patrimoine',
            image: 'images/PORTFOLIO.png',
            tags: ['HTML', 'CSS', 'JavaScript', 'Git', 'GitHub Pages'],
            realisations: [
                'Site statique en HTML, CSS et JavaScript, déployé sur GitHub Pages.',
                'Sauvegarde locale : clone du dépôt GitHub avec la commande « git clone » dans le dossier « SAUVEGARDE_GITHUB ».'
            ],
            livrables: [{ label: 'Dossier de réalisation (PDF)', href: 'documents/Projet 4_Sauvegarde GITHUB du Portfolio en local.pdf' }],
            code: { href: 'https://github.com/Elea-G/PORTFOLIO_Elea', prive: false }
        },
        {
            id: 'vitrine',
            categorie: 'Projets E6',
            titre: 'Site vitrine de voyage (POC)',
            sousTitre: 'Travail en équipe',
            resume: 'Projet d’équipe : site vitrine interactif pour une start-up de voyages sur mesure, avec simulation de voyage et espace d’administration.',
            periode: 'du 01/01/2026 – 30/04/2027',
            bloc: 'projet',
            image: 'images/SITE VITRINE.png',
            tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
            realisations: [
                'Cahier des charges : analyse du besoin, objectifs SMART, architecture, maquettes, MCD/MLD.',
                'Simulation de voyage à deux niveaux (anonyme puis membre), espace membre et tableau de bord d’administration.',
                'Exigences RGPD : consentement, mentions légales, politique de confidentialité.'
            ],
            livrables: [{ label: 'Cahier des charges (PDF)', href: 'documents/CAHIER DES CHARGES_TP SITE VITRINE.pdf' }],
            code: { href: 'https://github.com/Campus-Ermitage/PROJET-SITE-VITRINE/tree/main/09012025_CODE_SITE%20VITRINE_Elea%20Guilmot', prive: true }
        }
    ],

    certifications: [
        {
            titre: 'MOOC de l’ANSSI',
            organisme: 'ANSSI',
            date: '25 février 2026',
            description: 'Formation aux fondamentaux de la cybersécurité dispensée par l’Agence Nationale de la Sécurité des Systèmes d’Information.',
            icone: 'shield',
            lienSite: 'https://secnumacademie.gouv.fr/',
            lienCertif: 'documents/Certification MOOC ANSSI_Elea GUILMOT_25022026.pdf'
        },
        {
            titre: 'MOOC EBIOS Risk Manager',
            organisme: 'ANSSI',
            date: '4 mars 2026',
            description: 'Méthode d’appréciation et de traitement des risques numériques publiée par l’ANSSI, référence en analyse de risques cyber.',
            icone: 'target',
            lienSite: 'https://cyber.gouv.fr/la-methode-ebios-risk-manager',
            lienCertif: 'documents/Test_final___ANSSI_x_Club_EBIOS_04-03-2026.pdf'
        },
        {
            titre: 'MOOC de la CNIL',
            organisme: 'CNIL',
            date: '8 juillet 2026',
            description: 'Formation à la protection des données personnelles et au Règlement Général sur la Protection des Données (RGPD), dispensée par la CNIL.',
            icone: 'lock',
            lienSite: 'https://atelier-rgpd.cnil.fr/',
            lienCertif: 'documents/Certification MOOC CNIL_Elea GUILMOT_08072026.pdf'
        }
    ],

    veille: {
        sujet: 'La cybersécurité et l’actualité informatique',
        sources: [
            { nom: 'Solutions Numériques', lien: 'https://www.solutions-numeriques.com/' },
            { nom: 'IT-Connect', lien: 'https://www.it-connect.fr/' },
            { nom: 'Blog du Modérateur', lien: 'https://www.blogdumoderateur.com/' },
            { nom: 'CNIL', lien: 'https://www.cnil.fr/' },
            { nom: 'ANSSI', lien: 'https://cyber.gouv.fr/' }
        ]
    }
};