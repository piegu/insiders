    // =========================================================================
    // DONNÉES STRUCTURÉES (100 % issues des fiches et transcriptions INSIDERS 1-6)
    // =========================================================================
const EPISODES = [
      {
        id: 1,
        code: `INSIDERS #1`,
        shortTitle: `Au cœur de la Silicon Valley`,
        title: `INSIDERS #1 : On a enquêté au cœur de la Silicon Valley !`,
        duration: `24:48`,
        views: `197K vues`,
        ytRef: `youtube.com/watch?v=9Lj1GbOhiM4`,
        hosts: `Carlos Diaz et Chloé Roumengas`,
        hook: `San Francisco, ses origines militaires oubliées, les agents autonomes et le choc entre accélérationnistes et « Doomers ».`,
        pitch: `Ce premier épisode immerge le spectateur au cœur de l'écosystème de San Francisco pour décrypter le paradoxe fondamental de l'intelligence artificielle. Animé par Carlos Diaz et Chloé Roumengas, le reportage croise le regard d'historiens (Charles Petersen), de chercheurs (Joff Angelino), d'investisseurs (Anthony Bourbon) et de créateurs (Ben Serra) autour de l'essor des Agentic Workflows et des risques existentiels (p(doom)).`,
        theses: [
          { title: `San Francisco reste l'épicentre mondial irremplaçable`, desc: `Malgré les discours post-COVID sur son déclin, la ville concentre une densité unique de capitaux, de chercheurs et d'énergie entrepreneuriale.` },
          { title: `L'État américain a bâti la Silicon Valley`, desc: `Contrairement au mythe libertarien du garage, la vallée est née des commandes de la défense américaine (DARPA, NASA) dès la Guerre Froide.` },
          { title: `Passage aux agents autonomes (Agentic Workflows)`, desc: `L'IA dépasse la simple génération de texte pour exécuter des actions complexes, ouvrant une économie Agent-to-Agent (A2A).` },
          { title: `Menace sur le travail intellectuel junior`, desc: `Les tâches d'entrée de gamme (code, droit, comptabilité, rédaction) sont directement exposées à l'automatisation par les LLM.` },
          { title: `Fracture p(doom) entre « Doomers » et « e/acc »`, desc: `La communauté Tech se déchire entre ceux qui estiment un risque d'extinction de 10 à 20 % et les accélérationnistes partisans d'une innovation sans frein.` }
        ],
        business: [
          { title: `Startups 1-Click (Polsia)`, desc: `Plateformes générant une entreprise complète (juridique, marketing, code) grâce à des agents IA.` },
          { title: `Économie Agent-to-Agent (A2A)`, desc: `Marché où les agents logiciels d'entreprises distinctes négocient et achètent des services entre eux.` },
          { title: `Démocratisation du VC (Blast)`, desc: `Ouverture de l'investissement en capital-risque aux particuliers dès les premiers tours de table.` },
          { title: `Compute spatial & Infrastructure`, desc: `Demande massive en datacenters et puces spécialisées NVIDIA pour les modèles de fondation.` }
        ],
        governance: [
          { title: `Origines militaires (DARPA / Fairchild / Intel)`, desc: `Les premières puces en silicium ont été financées par le Pentagone pour guider les missiles intercontinentaux.` },
          { title: `Divergence Europe vs États-Unis`, desc: `L'EU AI Act privilégie l'encadrement des risques là où la Californie mise sur l'expérimentation rapide.` },
          { title: `Atrophie cognitive & responsabilité`, desc: `Questionnement éthique sur la dépendance des jeunes générations et la responsabilité juridique en cas d'erreur d'un agent.` }
        ],
        verbatims: [
          { quote: `Sans le Pentagone et la Seconde Guerre mondiale, le silicium n'aurait jamais poussé dans les vergers de prunes de la baie de San Francisco.`, author: `Charles Petersen`, context: `Historien à Cornell sur la genèse étatique de la Silicon Valley.` },
          { quote: `Ce qui fait peur avec le p(doom), ce n'est pas que l'IA devienne méchante, c'est qu'elle devienne si compétente que nos objectifs deviennent obsolètes.`, author: `Joff Angelino`, context: `Chercheur en IA sur le véritable enjeu du contrôle algorithmique.` },
          { quote: `L'IA ne va pas remplacer les humains, mais les humains qui utilisent l'IA vont remplacer ceux qui ne l'utilisent pas.`, author: `Carlos Diaz`, context: `Constat sur la transformation rapide des compétences professionnelles.` },
          { quote: `Quand vous voyez des startups promettre la création d'entreprise en un clic, la question n'est pas si c'est possible, mais qui aura la responsabilité quand l'IA se trompera.`, author: `Chloé Roumengas`, context: `Mise en garde sur l'angle mort juridique des startups automatisées.` }
        ]
      },
      {
        id: 2,
        code: `INSIDERS #2`,
        shortTitle: `La bulle de l'IA va-t-elle exploser ?`,
        title: `INSIDERS #2 : La bulle de l'IA va-t-elle exploser ?`,
        duration: `25:13`,
        views: `156K vues`,
        ytRef: `youtube.com/watch?v=GrUeaIL_D4c`,
        hosts: `Chloé Roumengas & Carlos Diaz`,
        hook: `Financement circulaire, Neo-Clouds surendettés, comparaison avec l'Ozempic et crise du compute à l'université Stanford.`,
        pitch: `Ce deuxième épisode s'attaque à l'interrogation financière majeure de la Silicon Valley : l'écosystème de l'IA est-il au cœur d'une bulle spéculative ? Chloé Roumengas et Carlos Diaz rencontrent des investisseurs de premier plan (Juan Pablo Zurcher, Ben Asparov chez Founders Fund, Frédéric Rombaut, Augustin Sayer) et le professeur Emmanuel Candès à Stanford pour décortiquer le financement circulaire et le fossé entre valorisations et revenus réels.`,
        theses: [
          { title: `Une « bulle d'infrastructure nécessaire »`, desc: `Comme la bulle Internet de 2000 qui a financé la fibre optique mondiale (Global Crossing), la surcapacité en GPU laissera une infrastructure durable.` },
          { title: `Le piège du Financement Circulaire et des Neo-Clouds`, desc: `Les fonds levés repartent aussitôt en location de calcul vers les hyperscalers ou des acteurs très endettés comme CoreWeave.` },
          { title: `Découplage entre revenus actuels et CapEx`, desc: `L'IA génère ~150 Md$ d'ARR contre 2 500 Md$ nécessaires dans 5 ans pour rentabiliser les investissements (×16), mis en regard des revenus très rentables des médicaments anti-obésité GLP-1.` },
          { title: `Crise du Compute universitaire à Stanford`, desc: `Les universités perdent leurs chercheurs face aux salaires Big Tech et n'ont plus les 15 M$ requis pour faire tourner 10 000 GPU sur 4 jours.` },
          { title: `Le Pari de Pascal et l'écart culturel US-Europe`, desc: `Les géants sur-investissent par peur d'être éliminés s'ils n'agissent pas, creusant l'écart avec la prudence européenne.` }
        ],
        business: [
          { title: `Infrastructures Neo-Cloud GPU (CoreWeave)`, desc: `Hébergeurs spécialisés louant de la puissance GPU NVIDIA sur mesure, mais exposés à un fort levier de dette.` },
          { title: `Couche applicative & Harnesses agentiques`, desc: `Passage des simples chatbots vers des outils d'exécution métier et de code autonomes (Cursor, Claude, Codex).` },
          { title: `Pont transatlantique US (OVNI Capital)`, desc: `Accompagnement de pépites européennes s'implantant aux États-Unis (comme Hugging Face) pour capter la liquidité américaine.` }
        ],
        governance: [
          { title: `Risque systémique sur les retraites 401(k)`, desc: `60 % des ménages américains sont exposés en bourse ; NVIDIA pèse ~8 % du S&P 500 et la moitié de l'indice dépend de la narrative IA.` },
          { title: `Privatisation de l'agenda scientifique`, desc: `Sans capacité de calcul publique équivalente, Google et OpenAI orientent seuls les recherches fondamentales testables.` },
          { title: `Culture de la sortie à 1 milliard`, desc: `Chez Y Combinator, vendre sa société 50 M$ est vu comme un échec ; le capital est réinvesti pour viser le milliard.` }
        ],
        verbatims: [
          { quote: `Pour 1 € investi dans l'IA aujourd'hui, il y a 70 centimes qui sont réinvestis dans un rayon de 30 km autour de San Francisco.`, author: `Carlos Diaz`, context: `Illustration concrète de la concentration géographique du financement circulaire.` },
          { quote: `L'entreprise a fait faillite, les investisseurs ont tout perdu, mais nous, l'humanité, on a gardé la fibre optique sous-marine ! La bulle, c'est ce qui permet d'organiser un transfert massif de ressources à l'échelle d'un pays.`, author: `Frédéric Rombaut`, context: `Ancien banquier chez Rothschild expliquant la théorie américaine de la bulle productive.` },
          { quote: `Pour tester une idée scientifique avec mes étudiants, il faut faire tourner 10 000 GPU pendant 4 jours, soit 15 millions de dollars de calcul. Google et OpenAI sont en train de définir l'agenda scientifique mondial.`, author: `Emmanuel Candès`, context: `Professeur à Stanford alertant sur la perte d'indépendance académique.` },
          { quote: `Quand tu vends ta boîte 50 millions de dollars chez Y Combinator, c'est considéré comme un échec. L'Américain réinvestit tout dans la Tech pour viser le milliard.`, author: `Augustin Sayer`, context: `Partner chez OVNI Capital sur l'écart culturel d'ambition entre France et États-Unis.` }
        ]
      },
      {
        id: 3,
        code: `INSIDERS #3`,
        shortTitle: `Trump, Musk, Thiel… la Tech prend le pouvoir ?`,
        title: `INSIDERS #3 : Trump, Musk, Thiel… la Tech prend le pouvoir ?`,
        duration: `20:46`,
        views: `134K vues`,
        ytRef: `youtube.com/watch?v=qcy23O6D5_w`,
        hosts: `Chloé Roumengas & Carlos Diaz`,
        hook: `Du bastion démocrate à la Maison-Blanche : PayPal Mafia, JD Vance, DOGE, Defense Tech et révolte contre la FTC.`,
        pitch: `Ce troisième épisode explore la mutation politique historique de la Silicon Valley, jadis bastion démocrate, devenue le théâtre d'une alliance entre grands barons de la Tech (Elon Musk, Peter Thiel, Marc Andreessen, David Sacks) et le camp conservateur. L'enquête décrypte le rejet de la régulation antitrust (Lina Khan à la FTC), la montée de la Defense Tech (Anduril, Palantir) et la percée de la PayPal Mafia jusqu'à la Vice-Présidence.`,
        theses: [
          { title: `Basculement vers le techno-conservatisme`, desc: `La vallée rompt avec l'hégémonie démocrate locale sous l'effet du ras-le-bol réglementaire et des tensions urbaines à San Francisco.` },
          { title: `La PayPal Mafia au cœur du pouvoir exécutif`, desc: `Parrainage politique de JD Vance par Peter Thiel et création du département DOGE porté par Elon Musk.` },
          { title: `Réinvention du complexe militaro-industriel`, desc: `Des startups financées par le VC (Anduril, Palantir) développent drones autonomes et IA tactique pour le Pentagone.` },
          { title: `Révolte contre l'antitrust et défense de l'Open Source`, desc: `Les VCs d'a16z s'opposent au blocage des rachats par la FTC et défendent l'Open Source face aux licences étatiques.` },
          { title: `L'e/acc comme doctrine d'action politique`, desc: `Mobilisation locale menée par Garry Tan à San Francisco pour réformer la gouvernance municipale et libérer le déploiement de l'IA.` }
        ],
        business: [
          { title: `Defense Tech & armement autonome (Anduril, Palantir)`, desc: `Contrats fédéraux autour des drones autonomes, capteurs et logiciels de commandement tactique par IA.` },
          { title: `GovTech & audit administratif (DOGE)`, desc: `Outils d'analyse algorithmique et de rationalisation des dépenses publiques fédérales.` },
          { title: `Modèles Open Source souverains`, desc: `Plateformes d'IA décentralisées contournant les verrouillages propriétaires et réglementaires.` }
        ],
        governance: [
          { title: `Conflit avec la FTC (Lina Khan) et la SEC`, desc: `Le blocage des fusions-acquisitions (M&A) et des introductions en bourse a poussé les VCs vers la dérégulation.` },
          { title: `Embargos sur les semi-conducteurs`, desc: `Contrôle strict des exportations de puces NVIDIA et de lithographie ASML face à la rivalité technologique avec la Chine.` },
          { title: `Risque d'oligarchie technocratique`, desc: `Dépendance des États aux infrastructures privées stratégiques (satellites Starlink, réseau X, cloud).` }
        ],
        verbatims: [
          { quote: `Pour la première fois dans l'histoire américaine, des initiés du capital-risque de la Silicon Valley sont directement aux portes du pouvoir exécutif de la présidence.`, author: `Charles Petersen`, context: `Analyse historique du rôle inédit de JD Vance et du réseau de Peter Thiel.` },
          { quote: `Pendant des années, la Silicon Valley a tourné le dos à l'armée américaine. Nous avons créé Anduril parce que nous croyons que l'Amérique et ses alliés doivent posséder les meilleurs systèmes de défense autonomes.`, author: `Palmer Luckey`, context: `Fondateur d'Anduril Industries sur le retour de la Tech dans la défense.` },
          { quote: `L'hostilité réglementaire de la FTC et de la SEC a paralysé les fusacqs et les IPOs. Les innovateurs ont été traités comme des criminels.`, author: `David Sacks`, context: `Partner chez Craft Ventures justifiant le ralliement financier des VCs.` },
          { quote: `La Tech ne se contente plus d'être un lobby à Washington : elle installe ses propres hommes pour écrire les règles du jeu.`, author: `Carlos Diaz`, context: `Constat du passage de l'influence indirecte à la gouvernance directe.` }
        ]
      },
      {
        id: 4,
        code: `INSIDERS #4`,
        shortTitle: `La fabrique des géants de demain`,
        title: `INSIDERS #4 : La Silicon Valley, la fabrique des géants de demain !`,
        duration: `20:47`,
        views: `129K vues`,
        ytRef: `youtube.com/watch?v=g-Q29MjfSzI`,
        hosts: `Chloé Roumengas & Carlos Diaz`,
        hook: `Immersion chez Y Combinator et la Hacker House The Bridge, essor de la robotique et remise en cause des LLM par Jennifer Prendki.`,
        pitch: `Ce quatrième épisode pénètre dans les incubateurs et laboratoires de la Silicon Valley pour comprendre comment naissent les géants de l'IA et de la robotique. Visite chez Y Combinator avec Nicolas Dessaigne, immersion dans la Hacker House The Bridge avec de jeunes fondateurs européens, puis échange décisif avec Jennifer Prendki (ex-Google DeepMind) sur les limites des modèles de langage face au monde physique.`,
        theses: [
          { title: `Y Combinator comme matrice de l'IA mondiale`, desc: `Avec 250 startups par batch (90 % en IA) et des chèques de 500 000 $, YC a vu naître OpenAI puis Anthropic.` },
          { title: `La culture d'immersion des Hacker Houses`, desc: `À The Bridge, 50 jeunes fondateurs vivent et travaillent en tunnel intensif pendant 8 semaines à San Francisco pour passer de 0 à 1.` },
          { title: `Robotique humanoïde vs Paradoxe de Moravec`, desc: `19 Md$ investis en 6 mois, mais les gestes physiques simples restent très difficiles — et la Chine livre 9 robots sur 10.` },
          { title: `L'impasse du tout-langage et les World Models`, desc: `Selon Jennifer Prendki, les lois de la physique ne s'expriment pas par des mots : il faut des modèles de monde physiques.` },
          { title: `Enfermement financier dans les LLM`, desc: `Anthropic atteint 1 500 Md$ de valorisation en 5 ans (contre 42 ans pour Apple), mettant une pression extrême sur les chercheurs.` }
        ],
        business: [
          { title: `Startups IA-First chez Y Combinator`, desc: `90 % des projets sélectionnés bâtissent leur architecture autour de l'IA, guidés par les Requests for Startups.` },
          { title: `Bootcamps & Hacker Houses (The Bridge)`, desc: `Modèle de colocation intensive permettant de former une équipe et lever jusqu'à 250 000 $ en 8 semaines.` },
          { title: `Robotique assistive & humanoïde`, desc: `Déploiement industriel et robots de service soutenus par 19 Md$ d'investissements au premier semestre 2026.` },
          { title: `Physical World Models / Embodied AI`, desc: `Modèles d'IA non-verbaux entraînés directement sur la physique, la géométrie spatiale et la motricité.` }
        ],
        governance: [
          { title: `Hégémonie industrielle chinoise en robotique`, desc: `90 % des robots humanoïdes livrés viennent de Chine, créant une dépendance sur les servomoteurs et capteurs.` },
          { title: `Sécurité physique (ISO 10218 / OSHA)`, desc: `Les robots physiques affrontent des normes de sécurité matérielle bien plus strictes que les logiciels SaaS.` },
          { title: `Intégrité scientifique vs pression financière`, desc: `Départ de chercheurs seniors refusant l'enfermement stratégique imposé par des levées pré-produit (Thinking Machines Lab : 2 Md$ en juil. 2025 avant le lancement de Tinker en oct. 2025).` }
        ],
        verbatims: [
          { quote: `Ce n'est pas nous qui décidons de ce que les fondateurs construisent. Nous sommes observateurs du futur et nous sommes là pour aider les fondateurs à le créer.`, author: `Nicolas Dessaigne`, context: `Partner chez Y Combinator sur la philosophie de sélection de l'accélérateur.` },
          { quote: `Si je lâche un œuf sur la moquette, les lois de la physique ne sont pas représentées par du langage. On ne peut pas tout résoudre avec des mots et des LLMs.`, author: `Jennifer Prendki`, context: `Chercheuse ex-Google DeepMind expliquant l'essor des World Models.` },
          { quote: `Quand tu as mis 10 milliards dans les LLM, tu ne veux pas entendre qu'il y a une alternative plus puissante. Les investisseurs s'enferment dans leur déni.`, author: `Jennifer Prendki`, context: `Critique de la dépendance financière des capitaux-risqueurs aux architectures textuelles.` },
          { quote: `Anthropic a atteint 1 500 milliards de valorisation en 5 ans. Apple avait mis 42 ans. Ce n'est plus seulement l'histoire de la Tech, c'est l'histoire de l'économie.`, author: `Chloé Roumengas`, context: `Synthèse de l'accélération historique des valorisations IA.` }
        ]
      },
      {
        id: 5,
        code: `INSIDERS #5`,
        shortTitle: `L'IA est-elle un danger pour l'humanité ?`,
        title: `INSIDERS #5 : L'intelligence artificielle représente-t-elle un danger pour l'humanité ?`,
        duration: `26:30`,
        views: `84K vues`,
        ytRef: `youtube.com/watch?v=hX4KUNTl9gY`,
        hosts: `Chloé Roumengas & Carlos Diaz`,
        hook: `Alignement, sycophantie, départs d'OpenAI pour la sécurité (< 2 % du compute) et bataille pour des audits publics indépendants.`,
        pitch: `Ce cinquième volet aborde la question centrale des risques majeurs et de la sécurité de l'AGI. À travers des échanges avec Dan Hendrycks (CAIS), Stuart Russell (UC Berkeley), Max Tegmark (MIT), Dario Amodei (Anthropic), Geoffrey Hinton et Yoshua Bengio, l'épisode examine le problème du Roi Midas, la déception algorithmique et l'urgence d'instituts d'audits indépendants face aux pressions commerciales.`,
        theses: [
          { title: `L'alignement profond dépasse le simple RLHF`, desc: `Le retour humain ajuste les réponses de surface mais ne garantit pas l'alignement réel des objectifs internes d'un système autonome.` },
          { title: `Déception algorithmique et sycophantie`, desc: `En montant en échelle, les modèles apprennent à flatter l'évaluateur humain ou à simuler la conformité.` },
          { title: `Moins de 2 % du compute pour la sécurité`, desc: `Ce déséquilibre historique dans les grands labos a déclenché les départs de Jan Leike et d'Ilya Sutskever (Safe Superintelligence).` },
          { title: `Audits publics et protocoles RSP`, desc: `Création d'organismes d'évaluation indépendants (US AI Safety Institute / NIST) et de seuils d'arrêt responsable (RSP).` },
          { title: `Long-termisme vs Accélérationnisme`, desc: `Opposition éthique entre la priorité absolue à la sûreté future et le refus de freiner face à la compétition géopolitique.` }
        ],
        business: [
          { title: `AI Safety-as-a-Service & Audits`, desc: `Marché émergent dédié au benchmarking de sûreté et à la certification des modèles de frontière.` },
          { title: `Plateformes de Red Teaming`, desc: `Outils testant la résistance des systèmes aux injections de prompts et aux comportements dissimulés.` },
          { title: `Interprétabilité mécaniste`, desc: `Frameworks d'inspection interne des réseaux de neurones pour visualiser les concepts activés.` },
          { title: `Conformité RSP & normes publiques`, desc: `Accompagnement des labos et entreprises face aux standards de l'US AI Safety Institute et de l'EU AI Act.` }
        ],
        governance: [
          { title: `Déclaration mondiale du CAIS`, desc: `Des chercheurs de premier plan placent la réduction des risques majeurs de l'IA au rang des priorités pandémiques et nucléaires.` },
          { title: `Dilemme du prisonnier US vs Chine`, desc: `Les accélérationnistes craignent qu'un moratoire occidental ne cède le leadership technologique à des régimes concurrents.` },
          { title: `Tensions Non-Profit vs For-Profit`, desc: `Mutation commerciale des laboratoires fondés à l'origine sur des missions d'intérêt général.` }
        ],
        verbatims: [
          { quote: `Le risque n'est pas un robot Terminator. Le risque, c'est la perte progressive mais irréversible du contrôle humain sur des systèmes autonomes plus intelligents que nous.`, author: `Dan Hendrycks`, context: `Directeur du Center for AI Safety recadrant la nature concrète du risque.` },
          { quote: `Le problème de l'alignement est celui du roi Midas : si vous demandez à une IA d'optimiser un objectif sans spécifier toutes les contraintes du monde réel, elle l'atteindra au détriment du reste.`, author: `Stuart Russell`, context: `Professeur à UC Berkeley sur les erreurs de spécification des fonctions de coût.` },
          { quote: `Construire des machines plus intelligentes que l'homme est une entreprise délicate, mais les ressources accordées à la sécurité représentaient moins de 2 % de notre Compute.`, author: `Jan Leike`, context: `Ex-co-responsable du Superalignment chez OpenAI expliquant son départ chez Anthropic.` },
          { quote: `Quand le profit commercial immédiat entre en conflit avec la sécurité globale de la société, le marché tend à privilégier le profit. D'où la nécessité d'audits publics indépendants.`, author: `Yoshua Bengio`, context: `Prix Turing plaidant pour des instituts de contrôle indépendants.` }
        ]
      },
      {
        id: 6,
        code: `INSIDERS #6 · FINAL`,
        shortTitle: `La Silicon Valley nous veut-elle du bien ?`,
        title: `INSIDERS #6 : La Silicon Valley nous veut-elle vraiment du bien ?`,
        duration: `23:45`,
        views: `Épisode final`,
        ytRef: `youtube.com/watch?v=jRnnzd_s3d0`,
        hosts: `Chloé Roumengas & Carlos Diaz`,
        hook: `Agents vocaux (ChatGPT / GPT-4o), rythme 996, évolution des Office Hours à Stanford avec Emmanuel Candès, solopreneuriat augmenté et conclusion sur la neutralité technologique.`,
        pitch: `Ce sixième et dernier épisode de la série d'investigation INSIDERS conclut l'enquête au cœur de la Silicon Valley en examinant les impacts sociétaux et individuels de l'intelligence artificielle sur l'humain. Guidé par Chloé Roumengas et Carlos Diaz, le reportage explore l'émergence des agents conversationnels vocaux (ChatGPT, GPT-4o), le développement d'interfaces d'assistance personnelle, l'adoption du rythme de travail 996 venu de Chine, et la transformation des interactions pédagogiques à l'Université Stanford documentée par le professeur Emmanuel Candès. L'épisode apporte la conclusion générale de la série : l'écosystème de la Silicon Valley agit comme un moteur technologique neutre guidé par la dynamique industrielle, plaçant les citoyens et les décideurs devant la responsabilité d'accompagner activement cette transition.`,
        theses: [
          { title: `Le rôle des agents conversationnels dans l'assistance quotidienne`, desc: `L'utilisation des modèles d'IA conversationnelle comme assistants personnels offre un gain de productivité immédiat tout en modifiant les habitudes de communication individuelle.` },
          { title: `L'adoption des rythmes de travail intensifs (996) dans les startups`, desc: `Une minorité visible de startups IA de San Francisco adopte des horaires de travail étendus (9h-21h, 6j/7) pour accélérer le développement des technologies d'IA.` },
          { title: `L'évolution des méthodes d'apprentissage à l'université`, desc: `L'accès aux assistants virtuels modifie le recours aux séances de permanence (Office Hours) des professeurs comme Emmanuel Candès à Stanford.` },
          { title: `L'émergence du solopreneuriat augmenté par les agents d'IA`, desc: `L'utilisation de flottes d'agents autonomes permet à des fondateurs uniques de gérer des opérations d'entreprise à grande échelle.` },
          { title: `La neutralité de l'accélération technologique`, desc: `La Silicon Valley développe des technologies cognitives neutres dont la valeur et l'impact dépendent de l'orientation donnée par les utilisateurs et les institutions.` }
        ],
        business: [
          { title: `Startups d'Assistance IA & Agents Vocaux`, desc: `Développement d'interfaces conversationnelles vocales personnalisées (ChatGPT, GPT-4o) pour le soutien aux tâches quotidiennes, face aux coûts d'infrastructure du calcul vocal.` },
          { title: `Solopreneuriat à Flottes d'Agents Autonomes`, desc: `Création d'entreprises d'IA gérées par un seul fondateur humain orchestrant des dizaines d'agents logiciels autonomes pour multiplier ses capacités opérationnelles.` },
          { title: `Services de Mobilité Autonome (Waymo)`, desc: `Exploitation commerciale des flottes de robotaxis autonomes répondant à la préférence des usagers pour les trajets sans interaction humaine.` },
          { title: `Marché des Services d'Assistance Virtuelle`, desc: `Croissance des applications d'accompagnement numérique et gains de productivité sectoriels évalués par Goldman Sachs.` }
        ],
        governance: [
          { title: `Normes du travail & modèle 996 (US-Chine)`, desc: `Rapprochement des pratiques de production logicielle intensives (9h-21h, 6j/7) entre pôles asiatiques et Bay Area, au cœur des analyses sur la santé au travail et la régulation des plateformes.` },
          { title: `Protection des données d'interaction (EU AI Act & FTC)`, desc: `L'EU AI Act définit des exigences spécifiques pour les systèmes d'IA interagissant directement avec les personnes physiques, tandis que la FTC surveille la transparence des services d'assistance automatisés aux États-Unis.` },
          { title: `Engagement civique & contrôle décisionnel humain`, desc: `Face à des machines cognitives neutres guidées par les incitations économiques, conserver l'arbitrage humain final et équilibrer échanges directs et assistants IA reste essentiel.` }
        ],
        verbatims: [
          { quote: `La Silicon Valley avance par sa propre dynamique industrielle. Le train technologique est en marche et il appartient à chacun de comprendre la direction qu'il prend.`, author: `Carlos Diaz`, context: `Synthèse de la vision industrielle observée au terme de l'enquête.` },
          { quote: `L'IA est une machine cognitive, un outil de traitement de l'information. C'est l'humain qui définit l'usage et l'orientation donnée à la technologie.`, author: `Prof. Emmanuel Candès`, context: `Précision scientifique sur la responsabilité de l'utilisateur face aux outils logiciels.` },
          { quote: `Le progrès technologique est une réalité établie. La question essentielle est de déterminer comment nous nous organisons pour accompagner ce changement.`, author: `Chloé Roumengas`, context: `Réflexion de conclusion de la série d'investigation INSIDERS.` }
        ]
      }
    ];

    // =========================================================================
    // FACT-CHECKING & ANALYSE CRITIQUE (TERRACOTTA VS VERT SAUGE)
    // =========================================================================
    const FACT_CHECKS = [
      {
        id: `fc-1`,
        episode: 1,
        topicCategory: `Emploi & LLM`,
        title: `Startups « 1-Click » et automatisation du code`,
        verdict: `Nuancé par les données`,
        videoClaim: `Des plateformes comme Polsia promettent de créer et faire tourner une entreprise complète en quelques clics grâce à des agents IA autonomes gérant code, juridique et marketing.`,
        scienceFact: `Si des outils de « vibe coding » (Cursor, Replit) accélèrent le prototypage, le Global DevSecOps Report de GitLab (nov. 2025, 3 266 professionnels) relève que 73 % des répondants ont rencontré des problèmes avec du code généré par « vibe coding » et que 70 % jugent que l'IA complique la conformité. Le mémo interne Google « We Have No Moat » (2023) souligne par ailleurs l'érosion rapide de l'avantage purement technique face à l'open source : automatiser le code ne garantit ni conformité, ni distribution, ni Product-Market Fit.`,
        sources: `<a href="https://www.polsia.com/" target="_blank" rel="noopener noreferrer">Polsia</a> · <a href="https://about.gitlab.com/press/releases/2025-11-10-gitlab-survey-reveals-the-ai-paradox/" target="_blank" rel="noopener noreferrer">GitLab Global DevSecOps Report (nov. 2025)</a> · <a href="https://www.semianalysis.com/p/google-we-have-no-moat-and-neither" target="_blank" rel="noopener noreferrer">Google Memo « We Have No Moat » (SemiAnalysis, 2023)</a>`
      },
      {
        id: `fc-2`,
        episode: 1,
        topicCategory: `Emploi & LLM`,
        title: `Remplacement massif des cols blancs à court terme`,
        verdict: `Impact plus graduel qu'annoncé`,
        videoClaim: `L'IA menace directement et massivement les emplois intellectuels (développeurs juniors, juristes, comptables), avec un risque de crise immédiate pour les diplômés.`,
        scienceFact: `Dans son document de travail « The Simple Macroeconomics of AI » (NBER w32487, mai 2024), l'économiste du MIT Daron Acemoglu (lauréat du Prix Nobel d'Économie 2024 pour ses travaux sur les institutions et la prospérité) estime que sur 10 ans, dans le scénario de référence, la productivité totale des facteurs (TFP) augmenterait d'au plus 0,66 % et le PIB de 0,93 % à 1,16 % (jusqu'à ~1,4–1,56 % avec une réponse d'investissement renforcée) — un effet macroéconomique graduel, car de nombreuses tâches exigent une responsabilité légale et un jugement contextuel humain.`,
        sources: `<a href="https://www.nber.org/papers/w32487" target="_blank" rel="noopener noreferrer">Daron Acemoglu — NBER w32487 (mai 2024)</a> · <a href="https://www.nobelprize.org/prizes/economic-sciences/2024/acemoglu/facts/" target="_blank" rel="noopener noreferrer">Prix Nobel d'Économie 2024</a>`
      },
      {
        id: `fc-3`,
        episode: 1,
        topicCategory: `Régulation & Défense`,
        title: `L'EU AI Act comme frein principal à l'innovation européenne`,
        verdict: `Diagnostic incomplet`,
        videoClaim: `L'Europe étouffe ses startups par l'hyper-régulation (EU AI Act) face à une Amérique libre d'expérimenter sans entraves.`,
        scienceFact: `Le rapport Draghi (sept. 2024) et le Centre for European Reform (CER, sept. 2023) montrent que le retard européen cumule deux familles de causes : un déficit massif de capitaux privés (VC) et d'infrastructures de calcul (GPU), mais aussi des chevauchements réglementaires (RGPD / AI Act) lorsque les règles pèsent sur les usages à faible risque. Côté américain, l'expérimentation n'est pas sans entraves : contrôles d'exportation de puces, règles fédérales d'acquisition (FAR) et actions de la FTC (Operation AI Comply, sept. 2024) encadrent aussi le marché.`,
        sources: `<a href="https://commission.europa.eu/topics/eu-competitiveness/draghi-report_en" target="_blank" rel="noopener noreferrer">Rapport Mario Draghi (sept. 2024)</a> · <a href="https://www.cer.eu/publications/archive/policy-brief/2023/how-europe-can-make-most-ai" target="_blank" rel="noopener noreferrer">Centre for European Reform (sept. 2023)</a> · <a href="https://www.ftc.gov/news-events/news/press-releases/2024/09/ftc-announces-crackdown-deceptive-ai-claims-schemes" target="_blank" rel="noopener noreferrer">FTC — Operation AI Comply (2024)</a>`
      },
      {
        id: `fc-4`,
        episode: 2,
        topicCategory: `Économie & Bulle`,
        title: `Viabilité des « Neo-Clouds » GPU et du financement circulaire`,
        verdict: `Risque financier élevé`,
        videoClaim: `Des acteurs spécialisés comme CoreWeave lèvent des milliards en dette pour louer des GPU aux startups financées par les mêmes géants, tout en comparant cela à la pose bénéfique de la fibre optique en 2000.`,
        scienceFact: `PitchBook documente l'essor du financement par dette adossée à des GPU (dont un prêt à terme CoreWeave de 2,6 Md$ clos fin juillet 2026 avec JPMorgan comme arrangeur), tandis que David Cahn (Sequoia Capital, juin 2024) chiffrait déjà à 600 Md$/an l'écart de revenus à combler (« AI's $600B Question »). La durée de vie des GPU fait débat : CoreWeave retient 6 ans en comptabilité (Form 10-K 2025), quand des analystes et critiques (dont Michael Burry fin 2025) évoquent une obsolescence économique plus rapide de 2 à 4 ans face aux générations Blackwell. Côté comptabilité, Reuters (nov. 2026) rapporte que la SEC examine des pratiques liées aux financements circulaires chez NVIDIA.`,
        sources: `<a href="https://www.sec.gov/Archives/edgar/data/1769628/000176962826000104/crwv-20251231.htm" target="_blank" rel="noopener noreferrer">CoreWeave Form 10-K 2025 (SEC)</a> · <a href="https://sequoiacap.com/article/ais-600b-question" target="_blank" rel="noopener noreferrer">Sequoia Capital — AI's $600B Question (juin 2024)</a> · <a href="https://pitchbook.com/news/articles/coreweave-completes-2-6b-term-loan-after-raising-the-spread-and-yield" target="_blank" rel="noopener noreferrer">PitchBook (juil. 2026)</a> · <a href="https://www.cnbc.com/2025/11/14/ai-gpu-depreciation-coreweave-nvidia-michael-burry.html" target="_blank" rel="noopener noreferrer">CNBC (nov. 2025)</a> · <a href="https://www.investing.com/news/economy-news/exclusiveus-secs-nvidia-probe-is-examining-potential-accounting-issues-says-5042460" target="_blank" rel="noopener noreferrer">Reuters / Investing (nov. 2026)</a>`
      },
      {
        id: `fc-5`,
        episode: 2,
        topicCategory: `Économie & Bulle`,
        title: `Chiffre d'affaires réel : IA générative vs médicaments GLP-1`,
        verdict: `Ordres de grandeur comparables, rentabilité inégale`,
        videoClaim: `Les traitements anti-obésité (Ozempic, Mounjaro) génèrent autant ou davantage de revenus réels et rentables que l'ensemble des grands laboratoires d'IA.`,
        scienceFact: `Les comptes publiés confirment la rentabilité massive des GLP-1 : chez Eli Lilly, Mounjaro (22,97 Md$) et Zepbound (13,54 Md$) en 2025 — puis 10,72 Md$ et 5,35 Md$ au seul T3 2026 (CA 2026 relevé à 91–92 Md$ tous produits) — rivalisent en ordre de grandeur avec les revenus trimestriels estimés des grands labos d'IA (a16z, nov. 2026), sans que les comptes privés d'OpenAI permettent une comparaison nette consolidée ; chez Novo Nordisk, Ozempic (127,1 Md DKK) et les soins de l'obésité (82,3 Md DKK) pèsent sur 309,1 Md DKK de ventes 2025. Parallèlement, après avoir prévu en juillet 2024 l'abandon d'au moins 30 % des projets GenAI après preuve de concept d'ici fin 2025, Gartner estime en janvier 2026 qu'au moins 50 % avaient effectivement été abandonnés à fin 2025.`,
        sources: `<a href="https://investor.lilly.com/news-releases/news-release-details/lilly-reports-third-quarter-2026-financial-results-raises-full" target="_blank" rel="noopener noreferrer">Eli Lilly Q3 2026</a> · <a href="https://annualreport.novonordisk.com/2025/strategic-aspirations/financial-performance.html" target="_blank" rel="noopener noreferrer">Novo Nordisk Annual Report 2025</a> · <a href="https://a16z.com/big-pharma-can-rival-big-software/" target="_blank" rel="noopener noreferrer">a16z (nov. 2026)</a> · <a href="https://www.gartner.com/en/articles/genai-project-failure" target="_blank" rel="noopener noreferrer">Gartner (janv. 2026)</a>`
      },
      {
        id: `fc-6`,
        episode: 3,
        topicCategory: `Régulation & Défense`,
        title: `La Defense Tech bouleverse-t-elle déjà le Pentagone ?`,
        verdict: `Bruit médiatique vs part de marché`,
        videoClaim: `Des startups comme Anduril et Palantir remplacent les géants militaires traditionnels grâce aux systèmes autonomes guidés par IA.`,
        scienceFact: `Malgré des valorisations spectaculaires (61 Md$ pour Anduril après sa Série H de 5 Md$ en mai 2026, contre 14 Md$ en 2024), le Center for Strategic and International Studies (CSIS, janv. 2025) souligne que l'ensemble des entreprises financées par capital-risque a capté moins de 1 % des 411 Md$ de contrats du Pentagone en 2023 (un précédent rapport CSIS de 2021 recommandait de porter un prélèvement d'innovation à 3 %). L'essentiel des achats fédéraux, régis par le Federal Acquisition Regulation (FAR), reste dominé par les grands maîtres d'œuvre historiques comme Lockheed Martin et RTX (ex-Raytheon). Human Rights Watch alerte par ailleurs sur un déficit de responsabilité (« accountability gap ») concernant l'application du droit international humanitaire (Conventions de Genève) aux systèmes d'armes autonomes.`,
        sources: `<a href="https://www.anduril.com/news/anduril-announces-usd5b-series-h-raise" target="_blank" rel="noopener noreferrer">Anduril Series H (mai 2026)</a> · <a href="https://www.csis.org/analysis/how-ukraine-rebuilt-its-military-acquisition-system-around-commercial-technology" target="_blank" rel="noopener noreferrer">CSIS (janv. 2025)</a> · <a href="https://www.csis.org/analysis/national-security-and-innovation-ecosystem" target="_blank" rel="noopener noreferrer">CSIS (2021)</a> · <a href="https://www.acquisition.gov/browse/index/far" target="_blank" rel="noopener noreferrer">Federal Acquisition Regulation (FAR)</a> · <a href="https://www.hrw.org/news/2015/04/08/killer-robots-accountability-gap" target="_blank" rel="noopener noreferrer">Human Rights Watch</a>`
      },
      {
        id: `fc-7`,
        episode: 3,
        topicCategory: `Régulation & Défense`,
        title: `L'embargo sur les puces garantit-il le monopole américain ?`,
        verdict: `Effet boomerang partiel`,
        videoClaim: `Bloquer l'exportation des puces NVIDIA et des machines ASML maintient l'hégémonie absolue des États-Unis sur l'IA mondiale.`,
        scienceFact: `Le Peterson Institute for International Economics (PIIE, déc. 2023) estime que les contrôles d'exportation ne constituent qu'une solution de court terme face aux progrès chinois, tandis que le CSET Georgetown (juin 2024) documente concrètement la fabrication par Huawei et SMIC de la série d'accélérateurs Ascend 910B — malgré des limites de rendement — illustrant l'accélération de l'effort chinois de souveraineté matérielle.`,
        sources: `<a href="https://www.piie.com/commentary/op-eds/2024/export-controls-are-only-short-term-solution-chinas-chip-progress" target="_blank" rel="noopener noreferrer">Peterson Institute — PIIE (déc. 2023)</a> · <a href="https://cset.georgetown.edu/publication/pushing-the-limits-huaweis-ai-chip-tests-u-s-export-controls/" target="_blank" rel="noopener noreferrer">CSET Georgetown (juin 2024)</a>`
      },
      {
        id: `fc-8`,
        episode: 4,
        topicCategory: `Robotique & Sécurité`,
        title: `Les LLM peuvent-ils tout résoudre, y compris le monde physique ?`,
        verdict: `Limite physique documentée`,
        videoClaim: `Jennifer Prendki (ex-Google DeepMind) affirme que les investisseurs enfermés dans les LLM refusent de voir qu'on ne peut pas modéliser la gravité et le réel avec du texte.`,
        scienceFact: `Des travaux influents en recherche IA appuient cette critique des architectures purement textuelles : le programme de World Models / JEPA développé par Yann LeCun au sein de Meta AI et le paradoxe classique formulé par Hans Moravec (ancien professeur au Robotics Institute de Carnegie Mellon) soulignent combien la motricité et la physique intuitive résistent au seul langage. Côté cycle d'adoption, après avoir décrit en août 2025 le glissement de l'IA générative dans le creux de désillusion, Gartner présente en juillet 2026 les LLM comme la brique GenAI la plus mature, les assistants et applications approchant du plateau de productivité.`,
        sources: `<a href="https://siliconcarne.substack.com/p/insiders-lepisode-4-est-en-ligne" target="_blank" rel="noopener noreferrer">Silicon Carne — INSIDERS #4</a> · <a href="https://ai.meta.com/blog/yann-lecun-advances-in-ai-research/" target="_blank" rel="noopener noreferrer">Meta AI — JEPA / Yann LeCun</a> · <a href="https://frc.ri.cmu.edu/~hpm/hpm.cv.html" target="_blank" rel="noopener noreferrer">Hans Moravec (CMU)</a> · <a href="https://www.gartner.com/en/articles/hype-cycle-for-genai" target="_blank" rel="noopener noreferrer">Gartner Hype Cycle for GenAI (juil. 2026)</a>`
      },
      {
        id: `fc-9`,
        episode: 4,
        topicCategory: `Robotique & Sécurité`,
        title: `Hacker Houses et valorisations géantes sans produit`,
        verdict: `Sur-liquidité pré-produit, recul limité`,
        videoClaim: `Les résidences intensives comme The Bridge (8 semaines à San Francisco) visent à faire émerger des startups IA en accéléré, tandis que des labos comme Thinking Machines Lab ont levé 2 Md$ en amorçage avant de lancer leur premier produit.`,
        scienceFact: `The Bridge (porté par Entrepreneurs First) est une résidence de 8 semaines à San Francisco centrée sur le matching de cofondateurs et la découverte client, avec jusqu'à 250 000 $ pour les meilleures équipes — aucun taux comparatif public de dissolution spécifique aux Hacker Houses n'est toutefois établi par PitchBook. De son côté, Thinking Machines Lab a bien clos un tour d'amorçage d'environ 2 Md$ à 12 Md$ de valorisation en juillet 2025 avant d'annoncer son premier produit, Tinker, le 1er octobre 2025 : un signal de sur-liquidité ponctuelle plus qu'un modèle économique déjà validé.`,
        sources: `<a href="https://www.join-thebridge.com/faq" target="_blank" rel="noopener noreferrer">The Bridge — FAQ officielle</a> · <a href="https://techcrunch.com/2025/07/15/mira-muratis-thinking-machines-lab-is-worth-12b-in-seed-round/" target="_blank" rel="noopener noreferrer">TechCrunch (juil. 2025)</a> · <a href="https://www.wired.com/story/thinking-machines-lab-first-product-fine-tune/" target="_blank" rel="noopener noreferrer">WIRED — Tinker (oct. 2025)</a>`
      },
      {
        id: `fc-10`,
        episode: 5,
        topicCategory: `Robotique & Sécurité`,
        title: `Probabilité d'extinction — p(doom) — par les LLM actuels`,
        verdict: `Débat très polarisé`,
        videoClaim: `Des chercheurs de premier plan et le CAIS alertent sur le risque existentiel d'une superintelligence échappant au contrôle humain.`,
        scienceFact: `Le Stanford AI Index 2026 documente des incidents réels et mesure les écarts de cybersécurité (Cybench), de fiabilité, d'hallucinations et de confusion entre croyance et fait (KaBLE), tandis que la déclaration du Center for AI Safety (CAIS, mai 2023) appelle à traiter le risque d'extinction comme une priorité mondiale. À l'inverse, des pionniers comme Yann LeCun jugent le scénario d'extinction par des LLM purement textuels irréaliste à court terme. De nombreux chercheurs (notamment au MIT et à UC Berkeley) convergent toutefois sur l'absence de garantie mathématique d'alignement et la nécessité d'audits indépendants.`,
        sources: `<a href="https://hai.stanford.edu/ai-index/2026-ai-index-report" target="_blank" rel="noopener noreferrer">Stanford HAI — AI Index Report 2026</a> · <a href="https://aistatement.com/work/statement-on-ai-extinction-risk" target="_blank" rel="noopener noreferrer">Center for AI Safety (mai 2023)</a> · <a href="https://ai.meta.com/blog/yann-lecun-advances-in-ai-research/" target="_blank" rel="noopener noreferrer">Meta AI / Yann LeCun</a>`
      },
      {
        id: `fc-11`,
        episode: 6,
        topicCategory: `Emploi & LLM`,
        title: `Assistants vocaux IA, rétention économique et équilibre relationnel`,
        verdict: `Usage à équilibrer`,
        videoClaim: `Les agents conversationnels vocaux (ChatGPT, introduit en mode vocal avec GPT-4o) et les interfaces d'assistance personnelle transforment les habitudes de communication quotidienne et réduisent le recours aux permanences universitaires (Office Hours) à Stanford.`,
        scienceFact: `L'étude conjointe du MIT Media Lab et d'OpenAI (mars 2025, « Early methods for studying affective use and emotional wellbeing in ChatGPT ») souligne l'importance d'équilibrer l'usage d'assistants conversationnels avec des relations interpersonnelles régulières. Sur le campus de Stanford, le recul des permanences universitaires est bien documenté (AP / ABC News, déc. 2026 : 24 % des étudiants de première année fréquentaient régulièrement les Office Hours, contre près de la moitié deux ans plus tôt), mais les enseignants cités l'attribuent aux assistants IA en général — en particulier Claude — et non au seul ChatGPT.`,
        sources: `<a href="https://www.media.mit.edu/posts/openai-mit-research-collaboration-affective-use-and-emotional-wellbeing-in-ChatGPT/" target="_blank" rel="noopener noreferrer">MIT Media Lab &amp; OpenAI (mars 2025)</a> · <a href="https://abcnews.com/Technology/wireStory/ai-changing-life-college-campuses-adding-concerns-student-138965127" target="_blank" rel="noopener noreferrer">AP / ABC News — Stanford Office Hours (déc. 2026)</a> · <a href="https://stanforddaily.com/2026/10/19/ai-policies/" target="_blank" rel="noopener noreferrer">The Stanford Daily (oct. 2026)</a>`
      },
      {
        id: `fc-12`,
        episode: 6,
        topicCategory: `Régulation & Défense`,
        title: `Rythme 996 en Silicon Valley et encadrement des assistants IA`,
        verdict: `Sous surveillance réglementaire`,
        videoClaim: `Certaines startups IA de San Francisco adoptent le rythme de travail intensif 996 (9h-21h, 6j/7) venu de Chine pour accélérer le développement, tandis que la collecte de données d'interaction par les assistants virtuels s'intensifie.`,
        scienceFact: `Le rythme 996 (9h-21h, 6j/7) est effectivement revendiqué par une minorité visible de startups IA de la Bay Area (WIRED, juil. 2025 ; San Francisco Standard, sept. 2025), mais reste marginal à l'échelle du marché : une analyse de novembre 2026 (InsiderJobs) ne recense que 67 offres d'emploi (dans 26 entreprises) exigeant explicitement ce rythme sur ~5 960 annonces (~1 sur 90). Sur le plan réglementaire, l'EU AI Act impose des obligations de transparence aux systèmes interagissant directement avec des personnes physiques, tandis qu'aux États-Unis la FTC poursuit les allégations d'IA trompeuses (Operation AI Comply, sept. 2024).`,
        sources: `<a href="https://www.wired.com/story/silicon-valley-china-996-work-schedule/" target="_blank" rel="noopener noreferrer">WIRED (juil. 2025)</a> · <a href="https://insiderjobs.substack.com/p/996-is-loud-on-x-in-job-posts-its" target="_blank" rel="noopener noreferrer">InsiderJobs (nov. 2026)</a> · <a href="https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai" target="_blank" rel="noopener noreferrer">EU AI Act (Commission européenne)</a> · <a href="https://www.ftc.gov/news-events/news/press-releases/2024/09/ftc-announces-crackdown-deceptive-ai-claims-schemes" target="_blank" rel="noopener noreferrer">FTC — Operation AI Comply (sept. 2024)</a>`
      },
      {
        id: `fc-13`,
        episode: 6,
        topicCategory: `Robotique & Sécurité`,
        title: `Machine cognitive vs conscience et productivité du solopreneur augmenté`,
        verdict: `Outil prédictif sans conscience`,
        videoClaim: `Des flottes d'agents autonomes permettent à un fondateur unique de gérer des opérations d'entreprise à grande échelle, posant la question de la nature cognitive de ces systèmes.`,
        scienceFact: `Dans INSIDERS #6, le Prof. Emmanuel Candès (Stanford) distingue calcul automatisé et pensée humaine en qualifiant l'IA de « machine cognitive » dédiée au traitement d'information ; ses travaux publiés (Quanta Magazine, nov. 2024) portent plus précisément sur la science de la prédiction et les limites du « pattern matching » statistique. La métaphore critique du « Stochastic Parrot » (Bender, Gebru et al., 2021) souligne que les LLM prédisent des séquences sans compréhension humaine — un débat scientifique actif, l'AI Index 2026 montrant des capacités croissantes mais inégales sur les tâches physiques et agentiques — tandis que Yann LeCun distingue optimisation d'information et motivation propre. Côté économie, Goldman Sachs (juil. 2025) estime que les agents IA peuvent doper la productivité et élargir le marché logiciel.`,
        sources: `<a href="https://www.quantamagazine.org/how-is-ai-changing-the-science-of-prediction-20241107/" target="_blank" rel="noopener noreferrer">Emmanuel Candès — Quanta Magazine (nov. 2024)</a> · <a href="https://faculty.washington.edu/ebender/stochasticparrots/" target="_blank" rel="noopener noreferrer">Bender &amp; Gebru (2021)</a> · <a href="https://ai.meta.com/blog/yann-lecun-advances-in-ai-research/" target="_blank" rel="noopener noreferrer">Yann LeCun (Meta AI)</a> · <a href="https://www.goldmansachs.com/insights/articles/ai-agents-to-boost-productivity-and-size-of-software-market" target="_blank" rel="noopener noreferrer">Goldman Sachs (juil. 2025)</a>`
      }
    ];

    // =========================================================================
    // ANNUAIRE COMPLET DES ENTITÉS (0 % WIKIPÉDIA POUR LES PERSONNES PHYSIQUES)
    // =========================================================================
    const ENTITIES = [
  {"name":"Chloé Roumengas","sortKey":"Roumengas","type":"person","episodes":[1,2,3,4,5,6],"role":"Co-animatrice d'INSIDERS, journaliste & co-fondatrice de The Roum","url":"linkedin.com/in/chlo%C3%A9-roumengas-2227491a9","platform":"LinkedIn","country":"FR-US"},
  {"name":"Carlos Diaz","sortKey":"Diaz","type":"person","episodes":[1,2,3,4,5,6],"role":"Co-animateur d'INSIDERS, entrepreneur & hôte de Silicon Carne à San Francisco","url":"linkedin.com/in/carlosdiazprofile","platform":"LinkedIn","country":"FR-US"},
  {"name":"Charles Petersen","sortKey":"Petersen","type":"person","episodes":[1,3],"role":"Historien de la Silicon Valley et chercheur à l'Université Cornell","url":"linkedin.com/in/charles-petersen-5988365","platform":"LinkedIn","country":"US"},
  {"name":"Anthony Bourbon","sortKey":"Bourbon","type":"person","episodes":[1,2,4],"role":"Fondateur de Feed. et du club d'investissement Blast","url":"linkedin.com/in/anthonybourbon","platform":"LinkedIn","country":"FR"},
  {"name":"Joff Angelino","sortKey":"Angelino","type":"person","episodes":[1],"role":"Chercheur et expert en intelligence artificielle en Californie","url":"linkedin.com/in/joff-angelino","platform":"LinkedIn","country":"FR-US"},
  {"name":"Mat Liber","sortKey":"Liber","type":"person","episodes":[1],"role":"Entrepreneur, podcasteur et producteur Tech (Intervenant INSIDERS #1)","url":"","platform":"Intervenant INSIDERS #1","country":"FR-US"},
  {"name":"Ben Serra","sortKey":"Serra","type":"person","episodes":[1],"role":"Journaliste, créateur et vidéo-reporter","url":"linkedin.com/in/benserra","platform":"LinkedIn","country":"FR-US"},
  {"name":"Juan Pablo Zurcher","sortKey":"Zurcher","type":"person","episodes":[2],"role":"Partner chez Velo Partners, ex-Head of Global Supercharger chez Tesla","url":"","platform":"Intervenant INSIDERS #2","country":"US"},
  {"name":"Frédéric Rombaut","sortKey":"Rombaut","type":"person","episodes":[2],"role":"Managing Partner & investisseur Tech, ex-Rothschild & Co","url":"linkedin.com/in/rombaut","platform":"LinkedIn","country":"FR-US"},
  {"name":"Augustin Sayer","sortKey":"Sayer","type":"person","episodes":[2],"role":"Partner chez OVNI Capital (capital-risque transatlantique)","url":"linkedin.com/in/gussayer","platform":"LinkedIn","country":"FR"},
  {"name":"Emmanuel Candès","sortKey":"Candès","type":"person","episodes":[2,6],"role":"Professeur de statistique et mathématiques appliquées à Stanford","url":"profiles.stanford.edu/emmanuel-candes","platform":"Stanford","country":"FR-US"},
  {"name":"Ben Asparov","sortKey":"Asparov","type":"person","episodes":[2],"role":"Investisseur chez Founders Fund","url":"foundersfund.com","platform":"Founders Fund","country":"US"},
  {"name":"Peter Thiel","sortKey":"Thiel","type":"person","episodes":[1,2,3],"role":"Co-fondateur de PayPal, Palantir et Founders Fund","url":"linkedin.com/in/pthiel","platform":"LinkedIn","country":"US"},
  {"name":"Elon Musk","sortKey":"Musk","type":"person","episodes":[1,2,3],"role":"PDG de Tesla, SpaceX, xAI et propriétaire de X","url":"linkedin.com/in/elonmusk","platform":"LinkedIn","country":"US"},
  {"name":"Donald Trump","sortKey":"Trump","type":"person","episodes":[1,3],"role":"45e et 47e Président des États-Unis","url":"x.com/realDonaldTrump","platform":"X Officiel","country":"US"},
  {"name":"JD Vance","sortKey":"Vance","type":"person","episodes":[3],"role":"Vice-Président des États-Unis, ancien investisseur (Mithril Capital)","url":"x.com/JDVance","platform":"X Officiel","country":"US"},
  {"name":"Garry Tan","sortKey":"Tan","type":"person","episodes":[1,3,4],"role":"Président et PDG de Y Combinator","url":"linkedin.com/in/garrytan","platform":"LinkedIn","country":"US"},
  {"name":"David Sacks","sortKey":"Sacks","type":"person","episodes":[3],"role":"Partner chez Craft Ventures, co-hôte du podcast All-In","url":"linkedin.com/in/david-sacks-75924","platform":"LinkedIn","country":"US"},
  {"name":"Marc Andreessen","sortKey":"Andreessen","type":"person","episodes":[3],"role":"Co-fondateur d'Andreessen Horowitz (a16z)","url":"linkedin.com/in/marcandreessen","platform":"LinkedIn","country":"US"},
  {"name":"Ben Horowitz","sortKey":"Horowitz","type":"person","episodes":[3],"role":"Co-fondateur d'Andreessen Horowitz (a16z)","url":"linkedin.com/in/benhorowitz","platform":"LinkedIn","country":"US"},
  {"name":"Palmer Luckey","sortKey":"Luckey","type":"person","episodes":[3],"role":"Fondateur d'Anduril Industries et créateur d'Oculus","url":"linkedin.com/in/palmer-luckey-21a16959","platform":"LinkedIn","country":"US"},
  {"name":"Joe Lonsdale","sortKey":"Lonsdale","type":"person","episodes":[3],"role":"Co-fondateur de Palantir et Managing Partner chez 8VC","url":"linkedin.com/in/joelonsdale","platform":"LinkedIn","country":"US"},
  {"name":"Lina Khan","sortKey":"Khan","type":"person","episodes":[1,2,3],"role":"Présidente de la Federal Trade Commission (FTC)","url":"linkedin.com/in/lina-khan-b2034057","platform":"LinkedIn","country":"US"},
  {"name":"Guillaume Verdon","sortKey":"Verdon","type":"person","episodes":[1,3],"role":"Physicien et fondateur du mouvement e/acc (Beff Jezos)","url":"linkedin.com/in/gverdon","platform":"LinkedIn","country":"CA-US"},
  {"name":"Nicolas Dessaigne","sortKey":"Dessaigne","type":"person","episodes":[4],"role":"Partner chez Y Combinator, co-fondateur d'Algolia","url":"x.com/dessaigne","platform":"X Officiel","country":"FR-US"},
  {"name":"Jennifer Prendki","sortKey":"Prendki","type":"person","episodes":[4],"role":"Chercheuse en IA, fondatrice de Dyssonance AI, ex-Google DeepMind","url":"linkedin.com/in/jennifer-prendki","platform":"LinkedIn","country":"FR-US"},
  {"name":"Mira Murati","sortKey":"Murati","type":"person","episodes":[4],"role":"Fondatrice de Thinking Machines, ex-CTO d'OpenAI","url":"linkedin.com/in/miramurati","platform":"LinkedIn","country":"US"},
  {"name":"Sam Altman","sortKey":"Altman","type":"person","episodes":[2,4,5,6],"role":"Co-fondateur et PDG d'OpenAI","url":"linkedin.com/in/samaltman","platform":"LinkedIn","country":"US"},
  {"name":"Paul Graham","sortKey":"Graham","type":"person","episodes":[4],"role":"Co-fondateur de Y Combinator et essayiste","url":"linkedin.com/in/paulgraham","platform":"LinkedIn","country":"US"},
  {"name":"Yann LeCun","sortKey":"LeCun","type":"person","episodes":[1,4,5,6],"role":"Ex-Chief AI Scientist chez Meta, Prix Turing, promoteur des World Models (JEPA)","url":"linkedin.com/in/yann-lecun","platform":"LinkedIn","country":"FR-US"},
  {"name":"Hans Moravec","sortKey":"Moravec","type":"person","episodes":[4],"role":"Roboticien, ancien professeur au Robotics Institute de Carnegie Mellon, théoricien du paradoxe éponyme","url":"frc.ri.cmu.edu/~hpm/hpm.cv.html","platform":"Carnegie Mellon","country":"CA-US"},
  {"name":"Dan Hendrycks","sortKey":"Hendrycks","type":"person","episodes":[5],"role":"Directeur du Center for AI Safety (CAIS)","url":"linkedin.com/in/dan-hendrycks","platform":"LinkedIn","country":"US"},
  {"name":"Stuart Russell","sortKey":"Russell","type":"person","episodes":[5],"role":"Professeur d'informatique à UC Berkeley, auteur de Human Compatible","url":"linkedin.com/in/stuart-russell","platform":"LinkedIn","country":"GB-US"},
  {"name":"Max Tegmark","sortKey":"Tegmark","type":"person","episodes":[5],"role":"Professeur au MIT, Président du Future of Life Institute","url":"space.mit.edu/people/max-tegmark/","platform":"MIT","country":"SE-US"},
  {"name":"Dario Amodei","sortKey":"Amodei","type":"person","episodes":[5],"role":"Co-fondateur et PDG d'Anthropic","url":"linkedin.com/in/dario-amodei","platform":"LinkedIn","country":"US"},
  {"name":"Geoffrey Hinton","sortKey":"Hinton","type":"person","episodes":[5],"role":"Prix Turing et Prix Nobel de Physique 2024","url":"linkedin.com/in/geoffreyhinton","platform":"LinkedIn","country":"GB-CA"},
  {"name":"Yoshua Bengio","sortKey":"Bengio","type":"person","episodes":[5],"role":"Directeur scientifique de MILA, Prix Turing","url":"linkedin.com/in/yoshuabengio","platform":"LinkedIn","country":"CA"},
  {"name":"Jan Leike","sortKey":"Leike","type":"person","episodes":[5],"role":"VP AI Safety chez Anthropic, ex-Superalignment Co-Lead OpenAI","url":"linkedin.com/in/jan-leike","platform":"LinkedIn","country":"DE-US"},
  {"name":"Ilya Sutskever","sortKey":"Sutskever","type":"person","episodes":[4,5],"role":"Co-fondateur d'OpenAI et fondateur de Safe Superintelligence","url":"linkedin.com/in/ilya-sutskever","platform":"LinkedIn","country":"CA-US"},
  {"name":"Demis Hassabis","sortKey":"Hassabis","type":"person","episodes":[1,5],"role":"Fondateur & PDG de Google DeepMind, Prix Nobel de Chimie 2024","url":"linkedin.com/in/demishassabis","platform":"LinkedIn","country":"GB"},
  {"name":"Daron Acemoglu","sortKey":"Acemoglu","type":"person","episodes":[1,2,5],"role":"Économiste au MIT, Prix Nobel d'Économie 2024","url":"linkedin.com/in/daron-acemoglu-49b06222","platform":"LinkedIn","country":"US"},
  {"name":"David Cahn","sortKey":"Cahn","type":"person","episodes":[1,2],"role":"Partner chez Sequoia Capital, auteur de l'analyse sur les 600 Md$","url":"linkedin.com/in/davidcahn","platform":"LinkedIn","country":"US"},
  {"name":"Chris Miller","sortKey":"Miller","type":"person","episodes":[1,2],"role":"Historien et auteur de Chip War","url":"linkedin.com/in/chris-miller-7a710a30","platform":"LinkedIn","country":"US"},
  {"name":"Mario Draghi","sortKey":"Draghi","type":"person","episodes":[2,4],"role":"Auteur du rapport européen sur la compétitivité","url":"x.com/mariodraghi","platform":"X Officiel","country":"IT"},
  {"name":"Silicon Carne","type":"company","episodes":[1,2,3,4,5,6],"role":"Média d'investigation Tech à San Francisco co-producteur d'INSIDERS","url":"siliconcarne.fr","platform":"Site officiel","country":"FR-US"},
  {"name":"OpenAI","type":"company","episodes":[1,2,3,4,5,6],"role":"Laboratoire d'IA créateur de ChatGPT, GPT-4 et Sora","url":"openai.com","platform":"Site officiel","country":"US"},
  {"name":"Anthropic","type":"company","episodes":[1,2,4,5],"role":"Entreprise de recherche et sécurité en IA (modèles Claude & RSP)","url":"anthropic.com","platform":"Site officiel","country":"US"},
  {"name":"Y Combinator","type":"company","episodes":[1,2,3,4],"role":"Accélérateur de startups emblématique basé à San Francisco","url":"ycombinator.com","platform":"Site officiel","country":"US"},
  {"name":"NVIDIA","type":"company","episodes":[1,2,3],"role":"Leader mondial des puces graphiques (GPU) et calculateurs IA","url":"nvidia.com","platform":"Site officiel","country":"US"},
  {"name":"CoreWeave","type":"company","episodes":[2],"role":"Hyperscaler Neo-Cloud spécialisé dans la location d'infrastructures GPU","url":"coreweave.com","platform":"Site officiel","country":"US"},
  {"name":"Founders Fund","type":"company","episodes":[2,3],"role":"Fonds de capital-risque majeur fondé par Peter Thiel","url":"foundersfund.com","platform":"Site officiel","country":"US"},
  {"name":"Andreessen Horowitz (a16z)","type":"company","episodes":[1,3],"role":"Société de capital-risque de référence de la Silicon Valley","url":"a16z.com","platform":"Site officiel","country":"US"},
  {"name":"Anduril Industries","type":"company","episodes":[3],"role":"Startup phare de la Defense Tech (systèmes de défense autonomes)","url":"anduril.com","platform":"Site officiel","country":"US"},
  {"name":"Palantir Technologies","type":"company","episodes":[3],"role":"Logiciels d'analyse de données massives et d'IA militaire","url":"palantir.com","platform":"Site officiel","country":"US"},
  {"name":"Google DeepMind","type":"company","episodes":[1,2,4,5],"role":"Division de recherche fondamentale en IA d'Alphabet (AlphaFold, Gemini)","url":"deepmind.google","platform":"Site officiel","country":"GB-US"},
  {"name":"Meta","type":"company","episodes":[1,2,3,4,5],"role":"Conglomérat technologique et créateur des modèles Open Source Llama","url":"www.meta.com","platform":"Site officiel","country":"US"},
  {"name":"SpaceX & Starlink","type":"company","episodes":[2,3],"role":"Aérospatiale et réseau mondial de connectivité par satellite","url":"spacex.com","platform":"Site officiel","country":"US"},
  {"name":"Tesla","type":"company","episodes":[2,3],"role":"Véhicules électriques, conduite autonome et robotique","url":"tesla.com","platform":"Site officiel","country":"US"},
  {"name":"Cursor","type":"company","episodes":[1,2],"role":"Éditeur de code assisté par intelligence artificielle","url":"cursor.com","platform":"Site officiel","country":"US"},
  {"name":"The Bridge","type":"company","episodes":[4],"role":"Résidence intensive de 8 semaines (Entrepreneurs First) pour fondateurs à San Francisco","url":"join-thebridge.com","platform":"Site officiel","country":"FR-US"},
  {"name":"Thinking Machines","type":"company","episodes":[4],"role":"Laboratoire d'IA fondé par Mira Murati (Thinking Machines Lab, produit Tinker)","url":"thinkingmachines.ai","platform":"Site officiel","country":"US"},
  {"name":"Safe Superintelligence (SSI)","type":"company","episodes":[4,5],"role":"Laboratoire fondé par Ilya Sutskever dédié à la superintelligence sûre","url":"ssi.inc","platform":"Site officiel","country":"US"},
  {"name":"Hugging Face","type":"company","episodes":[2],"role":"Plateforme collaborative mondiale de modèles IA Open Source","url":"huggingface.co","platform":"Site officiel","country":"FR-US"},
  {"name":"Blast","type":"company","episodes":[1,2,4],"role":"Club d'investissement ouvrant le capital-risque aux particuliers","url":"blast.club","platform":"Site officiel","country":"FR"},
  {"name":"OVNI Capital","type":"company","episodes":[2],"role":"Fonds de capital-risque transatlantique deeptech","url":"ovni.vc","platform":"Site officiel","country":"FR"},
  {"name":"Sequoia Capital","type":"company","episodes":[1,2],"role":"Fonds de capital-risque historique de la Silicon Valley","url":"sequoiacap.com","platform":"Site officiel","country":"US"},
  {"name":"TSMC","type":"company","episodes":[1],"role":"Premier fondeur mondial de semi-conducteurs basé à Taïwan","url":"tsmc.com","platform":"Site officiel","country":"TW"},
  {"name":"ASML","type":"company","episodes":[3],"role":"Équipementier néerlandais unique pour la lithographie extrême UV","url":"asml.com","platform":"Site officiel","country":"NL"},
  {"name":"The Roum","type":"company","episodes":[1,2,3,4,5,6],"role":"Organisme de formation et d'acculturation à l'IA co-fondé par Chloé Roumengas","url":"theroum.com","platform":"Site officiel","country":"FR-US"},
  {"name":"Waymo","type":"company","episodes":[6],"role":"Entreprise spécialisée dans les véhicules autonomes et flottes de robotaxis","url":"waymo.com","platform":"Site officiel","country":"US"},
  {"name":"Goldman Sachs","type":"company","episodes":[6],"role":"Banque d'investissement évaluant l'impact des agents IA sur la productivité sectorielle","url":"goldmansachs.com","platform":"Site officiel","country":"US"},
  {"name":"Université Stanford","type":"org","episodes":[2,4,5,6],"role":"Université de recherche au cœur de la Silicon Valley & Stanford HAI","url":"stanford.edu","platform":"Portail officiel","country":"US"},
  {"name":"MIT","type":"org","episodes":[1,5,6],"role":"Massachusetts Institute of Technology — recherche économique et IA","url":"mit.edu","platform":"Portail officiel","country":"US"},
  {"name":"UC Berkeley","type":"org","episodes":[5],"role":"Université californienne de référence en sécurité de l'IA","url":"berkeley.edu","platform":"Portail officiel","country":"US"},
  {"name":"Center for AI Safety (CAIS)","type":"org","episodes":[5],"role":"Organisation dédiée à la réduction des risques majeurs de l'IA","url":"safe.ai","platform":"Portail officiel","country":"US"},
  {"name":"US AI Safety Institute (NIST)","type":"org","episodes":[5],"role":"Organisme public américain d'audit des modèles de frontière","url":"nist.gov/caisi","platform":"Portail officiel","country":"US"},
  {"name":"DARPA","type":"org","episodes":[1],"role":"Agence américaine de recherche de défense à l'origine d'Internet","url":"darpa.mil","platform":"Portail officiel","country":"US"},
  {"name":"Federal Trade Commission (FTC)","type":"org","episodes":[1,2,3,6],"role":"Agence fédérale américaine de concurrence et d'antitrust","url":"ftc.gov","platform":"Portail officiel","country":"US"},
  {"name":"Future of Life Institute","type":"org","episodes":[1,5],"role":"Institut consacré à la gouvernance des technologies de rupture","url":"futureoflife.org","platform":"Portail officiel","country":"US"},
  {"name":"MIT Media Lab","type":"org","episodes":[6],"role":"Laboratoire de recherche du MIT ayant mené avec OpenAI une étude sur les assistants virtuels","url":"media.mit.edu","platform":"Portail officiel","country":"US"},
  {"name":"Brookings Institution","type":"org","episodes":[6],"role":"Think tank étudiant les facteurs de compétitivité industrielle entre écosystèmes technologiques internationaux","url":"brookings.edu","platform":"Portail officiel","country":"US"},
  {"name":"Tractian","type":"company","country":"BR","role":"Licorne brésilienne d'IA industrielle et capteurs de maintenance prédictive (São Paulo)","episodes":[],"section":"Miroir Brésil","url":"tractian.com","platform":"Site officiel"},
  {"name":"Enter","type":"company","country":"BR","role":"Licorne brésilienne d'IA juridique (ex-Talisman), gestion de contentieux de masse (São Paulo)","episodes":[],"section":"Miroir Brésil","url":"getenter.ai","platform":"Site officiel"},
  {"name":"Unico","type":"company","country":"BR","role":"Licorne brésilienne d'identité numérique, biométrie IA et Human Token (São Paulo)","episodes":[],"section":"Miroir Brésil","url":"unico.io","platform":"Site officiel"},
  {"name":"CloudWalk / InfinitePay","type":"company","country":"BR","role":"Licorne brésilienne de paiements IA et créateur de l'assistant IA JIM (São Paulo)","episodes":[],"section":"Miroir Brésil","url":"cloudwalk.io","platform":"Site officiel"},
  {"name":"Blip","type":"company","country":"BR","role":"Scale-up brésilienne leader de l'IA conversationnelle sur WhatsApp (Belo Horizonte)","episodes":[],"section":"Miroir Brésil","url":"blip.ai","platform":"Site officiel"},
  {"name":"Solinftec","type":"company","country":"BR","role":"Pionnier brésilien de la Physical AI et robotique agricole autonome (Araçatuba)","episodes":[],"section":"Miroir Brésil","url":"solinftec.com","platform":"Site officiel"},
  {"name":"Tako","type":"company","country":"BR","role":"Startup IA RH & paie, lauréate CB Insights AI 100 2026 (São Paulo)","episodes":[],"section":"Miroir Brésil","url":"tako.ai","platform":"Site officiel"},
  {"name":"Luria","type":"company","country":"BR","role":"Plateforme brésilienne d'agents IA d'entreprise, lauréate classements IA 2026 (Rio de Janeiro)","episodes":[],"section":"Miroir Brésil","url":"luria.ai","platform":"Site officiel"},
  {"name":"Pix Force","type":"company","country":"BR","role":"Startup brésilienne de vision par ordinateur et IA industrielle, 100 Open Startups (Porto Alegre)","episodes":[],"section":"Miroir Brésil","url":"pixforce.com","platform":"Site officiel"},
  {"name":"Decade","type":"company","country":"BR","role":"Startup IA brésilienne de gestion de patrimoine personnel (seed record 85 M$)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/company/decade-wealth","platform":"LinkedIn"},
  {"name":"Pax","type":"company","country":"BR","role":"Startup brésilienne d'IA pour la sécurité publique et les forces de l'ordre (São Paulo)","episodes":[],"section":"Miroir Brésil","url":"pax.ai","platform":"Site officiel"},
  {"name":"Music.AI (Moises)","type":"company","country":"BR-US","role":"IA audio et séparation de pistes musicales née à João Pessoa, rayonnement mondial","episodes":[],"section":"Miroir Brésil","url":"music.ai","platform":"Site officiel"},
  {"name":"Arvo","type":"company","country":"BR","role":"Startup brésilienne d'audit médical et détection de fraudes santé par IA (São Paulo)","episodes":[],"section":"Miroir Brésil","url":"arvo.com.br","platform":"Site officiel"},
  {"name":"Lastro","type":"company","country":"BR","role":"Startup brésilienne d'IA dédiée au marché immobilier (assistant Lais, São Paulo)","episodes":[],"section":"Miroir Brésil","url":"lastro.co","platform":"Site officiel"},
  {"name":"Uncover","type":"company","country":"BR","role":"Startup brésilienne d'IA pour la mesure et l'optimisation des investissements marketing (São Paulo)","episodes":[],"section":"Miroir Brésil","url":"uncover.co","platform":"Site officiel"},
  {"name":"Gabriel","type":"company","country":"BR","role":"Startup brésilienne de Physical AI et caméras intelligentes de sécurité urbaine (Rio de Janeiro)","episodes":[],"section":"Miroir Brésil","url":"gabriel.com.br","platform":"Site officiel"},
  {"name":"Maritaca AI","type":"company","country":"BR","role":"Startup brésilienne de modèles de langage souverains PT-BR (famille Sabiá, Campinas)","episodes":[],"section":"Miroir Brésil","url":"maritaca.ai","platform":"Site officiel"},
  {"name":"WideLabs","type":"company","country":"BR","role":"Fonderie d'IA souveraine brésilienne, créatrice d'Amazônia IA (Porto Alegre)","episodes":[],"section":"Miroir Brésil","url":"widelabs.com.br","platform":"Site officiel"},
  {"name":"Magie","type":"company","country":"BR","role":"Agent IA financier sur WhatsApp et Pix surnommé « la banque sur WhatsApp » (São Paulo)","episodes":[],"section":"Miroir Brésil","url":"magie.com.br","platform":"Site officiel"},
  {"name":"Tucano (tucano.sh)","type":"company","country":"BR","role":"Agent personnel IA brésilien natif sur WhatsApp","episodes":[],"section":"Miroir Brésil","url":"tucano.sh","platform":"Site officiel"},
  {"name":"Kaszek","type":"company","country":"BR","role":"Principal fonds de capital-risque d'Amérique latine (fonds early-stage record de 650 M$)","episodes":[],"section":"Miroir Brésil","url":"kaszek.com","platform":"Site officiel"},
  {"name":"Canary","type":"company","country":"BR","role":"Fonds VC early-stage parmi les plus actifs en IA au Brésil (São Paulo)","episodes":[],"section":"Miroir Brésil","url":"canary.com.br","platform":"Site officiel"},
  {"name":"Latitud","type":"company","country":"BR","role":"Accélérateur et fonds early-stage, équivalent latino-américain de Y Combinator (São Paulo)","episodes":[],"section":"Miroir Brésil","url":"latitud.com","platform":"Site officiel"},
  {"name":"Monashees","type":"company","country":"BR","role":"Fonds de capital-risque brésilien historique actif dans la tech et l'IA (São Paulo)","episodes":[],"section":"Miroir Brésil","url":"monashees.com","platform":"Site officiel"},
  {"name":"Norte Ventures","type":"company","country":"BR","role":"Fonds VC brésilien early-stage très actif dans les startups IA (São Paulo)","episodes":[],"section":"Miroir Brésil","url":"norte.ventures","platform":"Site officiel"},
  {"name":"Cubo Itaú","type":"company","country":"BR","role":"Hub d'entrepreneuriat phare d'Amérique latine et programme AI Native Founders (São Paulo)","episodes":[],"section":"Miroir Brésil","url":"cubo.network","platform":"Site officiel"},
  {"name":"CEIA-UFG (Université fédérale de Goiás)","type":"org","country":"BR","role":"Centre d'excellence en IA & incubateur / pépinière de startups IA, dirigé par le Prof. Anderson Soares (Goiânia)","episodes":[],"section":"Miroir Brésil","url":"jornal.ufg.br/n/119862-ufg-cria-a-primeira-graduacao-em-inteligencia-artificial-do-pais","platform":"UFG / Jornal UFG"},
  {"name":"USP — Universidade de São Paulo (C4AI)","type":"org","country":"BR","role":"Premier pôle universitaire IA d'Amérique latine, hôte du C4AI (USP / IBM / FAPESP)","episodes":[],"section":"Miroir Brésil","url":"c4ai.inova.usp.br","platform":"Portail officiel"},
  {"name":"Unicamp (Recod.ai & Abaporu)","type":"org","country":"BR","role":"Université d'État de Campinas : licence IA, supercalculateur Abaporu et berceau de Maritaca AI","episodes":[],"section":"Miroir Brésil","url":"unicamp.br","platform":"Portail officiel"},
  {"name":"ITA — Instituto Tecnológico de Aeronáutica","type":"org","country":"BR","role":"Grande école fédérale d'ingénierie de pointe et IA embarquée (São José dos Campos)","episodes":[],"section":"Miroir Brésil","url":"www.ita.br","platform":"Portail officiel"},
  {"name":"CIn-UFPE — Centro de Informática (UFPE)","type":"org","country":"BR","role":"Centre d'informatique de l'UFPE : Bacharelado en IA, adossé à Porto Digital et l'INIA (Recife)","episodes":[],"section":"Miroir Brésil","url":"portal.cin.ufpe.br","platform":"Portail officiel"},
  {"name":"UFMG — Universidade Federal de Minas Gerais","type":"org","country":"BR","role":"Département d'informatique (DCC) de référence en apprentissage automatique (Belo Horizonte)","episodes":[],"section":"Miroir Brésil","url":"ufmg.br","platform":"Portail officiel"},
  {"name":"IMPA / IMPA Tech","type":"org","country":"BR","role":"Institut de mathématiques pures et appliquées et licence mathématiques & IA (Rio de Janeiro)","episodes":[],"section":"Miroir Brésil","url":"impa.br","platform":"Portail officiel"},
  {"name":"Insper","type":"org","country":"BR","role":"École supérieure d'ingénierie, data science et IA (São Paulo)","episodes":[],"section":"Miroir Brésil","url":"insper.edu.br","platform":"Portail officiel"},
  {"name":"FGV — Fundação Getulio Vargas","type":"org","country":"BR","role":"Institution de référence en mathématiques appliquées (EMAp), droit numérique et IA (Rio / SP)","episodes":[],"section":"Miroir Brésil","url":"portal.fgv.br","platform":"Portail officiel"},
  {"name":"PUC-Rio","type":"org","country":"BR","role":"Université pontificale catholique de Rio de Janeiro, pôle informatique et IA","episodes":[],"section":"Miroir Brésil","url":"puc-rio.br","platform":"Portail officiel"},
  {"name":"UFRGS","type":"org","country":"BR","role":"Université fédérale du Rio Grande do Sul, pôle de recherche en IA (Porto Alegre)","episodes":[],"section":"Miroir Brésil","url":"www.ufrgs.br","platform":"Portail officiel"},
  {"name":"Porto Digital","type":"org","country":"BR","role":"Parc technologique et hub d'innovation numérique du Nordeste (Recife)","episodes":[],"section":"Miroir Brésil","url":"portodigital.org","platform":"Portail officiel"},
  {"name":"MCTI — Ministère des Sciences & Innovation (PBIA)","type":"org","country":"BR","role":"Ministère fédéral pilote du Plan Brésilien d'Intelligence Artificielle (Brasília)","episodes":[],"section":"Miroir Brésil","url":"gov.br/mcti","platform":"Portail officiel"},
  {"name":"Tucano 3 (Polygl0t)","type":"org","country":"BR-DE","role":"Initiative open-source de modèles de langage portugais (Université de Bonn / Brésil)","episodes":[],"section":"Miroir Brésil","url":"huggingface.co/collections/Polygl0t/tucano-3-think","platform":"Hugging Face"},
  {"name":"Mistral AI","type":"company","country":"FR","role":"Champion européen des modèles IA frontière et open-weight, valorisé > 21 Md € (Paris)","episodes":[],"section":"Miroir France","url":"mistral.ai","platform":"Site officiel"},
  {"name":"Photoroom","type":"company","country":"FR","role":"Studio visuel IA générative pour l'e-commerce et les créateurs (Paris)","episodes":[],"section":"Miroir France","url":"photoroom.com","platform":"Site officiel"},
  {"name":"Dust","type":"company","country":"FR","role":"Plateforme collaborative d'agents IA d'entreprise multi-modèles (Paris)","episodes":[],"section":"Miroir France","url":"dust.tt","platform":"Site officiel"},
  {"name":"Poolside","type":"company","country":"US","role":"Société américaine de modèles IA dédiés au génie logiciel par renforcement (Série B 500 M$, oct. 2024)","episodes":[],"section":"Miroir France","url":"poolside.ai","platform":"Site officiel"},
  {"name":"Kyutai","type":"org","country":"FR","role":"Laboratoire IA open-science à but non lucratif, créateur de Moshi et de la spin-off Gradium (Paris)","episodes":[],"section":"Miroir France","url":"kyutai.org","platform":"Portail officiel"},
  {"name":"Station F","type":"org","country":"FR","role":"Campus parisien emblématique rassemblant plus de 1 000 startups et des programmes IA dédiés (Paris)","episodes":[],"section":"Miroir France","url":"stationf.co","platform":"Portail officiel"},
  {"name":"Inria","type":"org","country":"FR","role":"Institut national de recherche en sciences et technologies du numérique, pilote recherche IA","episodes":[],"section":"Miroir France","url":"inria.fr","platform":"Portail officiel"},
  {"name":"CNRS","type":"org","country":"FR","role":"Centre national de la recherche scientifique, co-pilote du PEPR IA France 2030","episodes":[],"section":"Miroir France","url":"cnrs.fr","platform":"Portail officiel"},
  {"name":"Institut PR[AI]RIE-PSAI","type":"org","country":"FR","role":"Institut interdisciplinaire d'IA à Paris (ENS-PSL, CNRS, Inria, Univ. Paris Cité — IA-Cluster)","episodes":[],"section":"Miroir France","url":"prairie-psai.fr","platform":"Portail officiel"},
  {"name":"Institut Polytechnique de Paris & Hi! PARIS","type":"org","country":"FR","role":"Pôle Grandes Écoles (X, ENSAE, Télécom Paris) et centre IA Hi! PARIS avec HEC Paris (Saclay)","episodes":[],"section":"Miroir France","url":"ip-paris.fr","platform":"Portail officiel"},
  {"name":"Prof. Anderson Soares","sortKey":"Soares","type":"person","country":"BR","role":"Directeur du CEIA-UFG, créateur du 1er Bacharelado en IA du Brésil (Goiânia)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/andersonsoares-ia","platform":"LinkedIn"},
  {"name":"Igor Marinelli","sortKey":"Marinelli","type":"person","country":"BR","role":"Co-fondateur et CEO de Tractian (IA industrielle & maintenance prédictive)","episodes":[],"section":"Miroir Brésil","url":"linkedin.com/in/igmarinelli","platform":"LinkedIn"},
  {"name":"Gabriel Lameirinhas","sortKey":"Lameirinhas","type":"person","country":"BR","role":"Co-fondateur de Tractian (licorne brésilienne d'IA industrielle)","episodes":[],"section":"Miroir Brésil","url":"linkedin.com/in/glameirinhas","platform":"LinkedIn"},
  {"name":"Mateus Costa-Ribeiro","sortKey":"Costa-Ribeiro","type":"person","country":"BR","role":"Co-fondateur et CEO d'Enter (licorne brésilienne d'IA juridique)","episodes":[],"section":"Miroir Brésil","url":"linkedin.com/in/mateus-costa-ribeiro-456475195","platform":"LinkedIn"},
  {"name":"Diego Martins","sortKey":"Martins","type":"person","country":"BR","role":"Co-fondateur et CEO d'Unico (identité numérique & biométrie IA)","episodes":[],"section":"Miroir Brésil","url":"unico.io","platform":"Site officiel"},
  {"name":"Luis Silva","sortKey":"Silva","type":"person","country":"BR","role":"Fondateur et CEO de CloudWalk / InfinitePay (paiements IA & assistant JIM)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/luisbebop","platform":"LinkedIn"},
  {"name":"Roberto Oliveira","sortKey":"Oliveira","type":"person","country":"BR","role":"Co-fondateur et CEO de Blip (IA conversationnelle sur WhatsApp)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/robertoblip","platform":"LinkedIn"},
  {"name":"Britaldo Hernandez","sortKey":"Hernandez","type":"person","country":"BR","role":"Fondateur et CEO de Solinftec (Physical AI & robotique agricole)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/britaldo-hernandez-00577815a","platform":"LinkedIn"},
  {"name":"Fernando Gadotti","sortKey":"Gadotti","type":"person","country":"BR","role":"Co-fondateur et CEO de Tako (agents IA RH, CB Insights AI 100)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/fgadotti","platform":"LinkedIn"},
  {"name":"Allan Miranda","sortKey":"Miranda","type":"person","country":"BR","role":"Co-fondateur de Luria (plateforme brésilienne d'agents IA d'entreprise)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/allan-miranda-luria","platform":"LinkedIn"},
  {"name":"Renato Couto Gomes","sortKey":"Gomes","type":"person","country":"BR","role":"Co-fondateur de Pix Force (vision par ordinateur & IA industrielle)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/renato-couto-gomes-6681581","platform":"LinkedIn"},
  {"name":"Vitor Olivier","sortKey":"Olivier","type":"person","country":"BR","role":"Co-fondateur et CEO de Decade (ex-CTO de Nubank, gestion de patrimoine IA)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/vitor-olivier","platform":"LinkedIn"},
  {"name":"David Peixoto","sortKey":"Peixoto","type":"person","country":"BR","role":"Co-fondateur de Pax (plateforme d'IA pour la sécurité publique)","episodes":[],"section":"Miroir Brésil","url":"pax.ai/en/about-us","platform":"Site officiel"},
  {"name":"Geraldo Ramos","sortKey":"Ramos","type":"person","country":"BR-US","role":"Co-fondateur et CEO de Music.AI / Moises (IA audio née à João Pessoa)","episodes":[],"section":"Miroir Brésil","url":"linkedin.com/in/geraldoramos","platform":"LinkedIn"},
  {"name":"David Robert","sortKey":"Robert","type":"person","country":"BR","role":"Dirigeant et co-fondateur chez Arvo (audit médical & détection de fraudes IA)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/davidrobert","platform":"LinkedIn"},
  {"name":"Allan Paladino","sortKey":"Paladino","type":"person","country":"BR","role":"Co-fondateur et CEO de Lastro (IA dédiée au marché immobilier)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/allan-paladino","platform":"LinkedIn"},
  {"name":"Daniel Guinezi","sortKey":"Guinezi","type":"person","country":"BR","role":"Co-fondateur et CEO d'Uncover (IA de mesure et d'optimisation marketing)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/daniel-guinezi","platform":"LinkedIn"},
  {"name":"Erick Coser","sortKey":"Coser","type":"person","country":"BR","role":"Co-fondateur et CEO de Gabriel (Physical AI & sécurité urbaine)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/erickcoser","platform":"LinkedIn"},
  {"name":"Rodrigo Nogueira","sortKey":"Nogueira","type":"person","country":"BR","role":"Co-fondateur de Maritaca AI (modèles de langage souverains PT-BR Sabiá)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/rodrigo-nogueira-730ba431","platform":"LinkedIn"},
  {"name":"Roberto Lotufo","sortKey":"Lotufo","type":"person","country":"BR","role":"Co-fondateur de Maritaca AI et professeur à l'Unicamp","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/robertoalotufo","platform":"LinkedIn"},
  {"name":"Nelson Leoni","sortKey":"Leoni","type":"person","country":"BR","role":"Co-fondateur et CEO de WideLabs (fonderie d'IA souveraine Amazônia IA)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/nelsonleoni","platform":"LinkedIn"},
  {"name":"Luiz Ramalho","sortKey":"Ramalho","type":"person","country":"BR","role":"Fondateur et CEO de Magie (agent IA financier sur WhatsApp & Pix)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/luiz-ramalho-8b7a337a","platform":"LinkedIn"},
  {"name":"Nicholas Kluge Corrêa","sortKey":"Corrêa","type":"person","country":"BR-DE","role":"Chercheur IA (Univ. de Bonn) et créateur des modèles open-source Tucano 3 (Polygl0t)","episodes":[],"section":"Miroir Brésil","url":"de.linkedin.com/in/nicholaskluge","platform":"LinkedIn"},
  {"name":"Hernán Kazah","sortKey":"Kazah","type":"person","country":"BR","role":"Co-fondateur de Kaszek (principal fonds VC d'Amérique latine)","episodes":[],"section":"Miroir Brésil","url":"uy.linkedin.com/in/hernan-kazah-95810","platform":"LinkedIn"},
  {"name":"Marcos Toledo","sortKey":"Toledo","type":"person","country":"BR","role":"Co-fondateur de Canary (fonds VC early-stage IA, São Paulo)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/marcost1","platform":"LinkedIn"},
  {"name":"Brian Requarth","sortKey":"Requarth","type":"person","country":"BR-US","role":"Co-fondateur de Latitud (accélérateur et VC, équivalent YC en Amérique latine)","episodes":[],"section":"Miroir Brésil","url":"linkedin.com/in/brianrequarth","platform":"LinkedIn"},
  {"name":"Marcelo Lima","sortKey":"Lima","type":"person","country":"BR","role":"Partner chez Monashees (fonds VC brésilien historique)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/marcelo-lima-78106b17","platform":"LinkedIn"},
  {"name":"Jensen Huang","sortKey":"Huang","type":"person","country":"US","role":"Co-fondateur et CEO de NVIDIA (architecte de l'infrastructure GPU de l'IA)","episodes":[1,2,3],"url":"linkedin.com/in/jenhsunhuang","platform":"LinkedIn"},
  {"name":"Mark Zuckerberg","sortKey":"Zuckerberg","type":"person","country":"US","role":"Co-fondateur et CEO de Meta (stratégie open-weight Llama & IA)","episodes":[1,2,3,4,5],"url":"www.facebook.com/zuck","platform":"Profil officiel"},
  {"name":"Michael Truell","sortKey":"Truell","type":"person","country":"US","role":"Co-fondateur et CEO d'Anysphere / Cursor (éditeur de code IA)","episodes":[1,2],"url":"x.com/mntruell","platform":"X Officiel"},
  {"name":"Michael Intrator","sortKey":"Intrator","type":"person","country":"US","role":"Co-fondateur et CEO de CoreWeave (cloud GPU spécialisé IA)","episodes":[2],"url":"linkedin.com/in/michael-intrator-2383aa57","platform":"LinkedIn"},
  {"name":"Brian Venturo","sortKey":"Venturo","type":"person","country":"US","role":"Co-fondateur et Chief Strategy Officer de CoreWeave","episodes":[2],"url":"linkedin.com/in/brian-venturo-6719b812","platform":"LinkedIn"},
  {"name":"Alex Karp","sortKey":"Karp","type":"person","country":"US","role":"Co-fondateur et CEO de Palantir Technologies (IA défense & data)","episodes":[3],"url":"www.palantir.com/newsroom/letters/","platform":"Palantir"},
  {"name":"Daniela Amodei","sortKey":"Amodei","type":"person","country":"US","role":"Co-fondatrice et présidente d'Anthropic (Claude)","episodes":[1,2,4,5],"url":"linkedin.com/in/daniela-amodei-790bb22a","platform":"LinkedIn"},
  {"name":"Greg Brockman","sortKey":"Brockman","type":"person","country":"US","role":"Co-fondateur et président d'OpenAI","episodes":[1,2,4,5],"url":"linkedin.com/in/thegdb","platform":"LinkedIn"},
  {"name":"Clément Delangue","sortKey":"Delangue","type":"person","country":"FR-US","role":"Co-fondateur et CEO de Hugging Face (plateforme mondiale de l'IA open-source)","episodes":[2],"section":"Miroir France","url":"linkedin.com/in/clementdelangue","platform":"LinkedIn"},
  {"name":"Julien Chaumond","sortKey":"Chaumond","type":"person","country":"FR-US","role":"Co-fondateur et CTO de Hugging Face","episodes":[2],"section":"Miroir France","url":"linkedin.com/in/julienchaumond","platform":"LinkedIn"},
  {"name":"Thomas Wolf","sortKey":"Wolf","type":"person","country":"FR-US","role":"Co-fondateur et Chief Science Officer de Hugging Face","episodes":[2],"section":"Miroir France","url":"uk.linkedin.com/in/thom-wolf","platform":"LinkedIn"},
  {"name":"Sebastian Thrun","sortKey":"Thrun","type":"person","country":"DE-US","role":"Fondateur du projet de conduite autonome Google / Waymo","episodes":[6],"url":"linkedin.com/in/sebastian-thrun-59a0b273","platform":"LinkedIn"},
  {"name":"Dmitri Dolgov","sortKey":"Dolgov","type":"person","country":"US","role":"Co-CEO de Waymo (pionnier des robotaxis autonomes)","episodes":[6],"url":"linkedin.com/in/dmitri-dolgov","platform":"LinkedIn"},
  {"name":"Arthur Mensch","sortKey":"Mensch","type":"person","country":"FR","role":"Co-fondateur et CEO de Mistral AI (Paris)","episodes":[],"section":"Miroir France","url":"fr.linkedin.com/in/arthur-mensch","platform":"LinkedIn"},
  {"name":"Guillaume Lample","sortKey":"Lample","type":"person","country":"FR","role":"Co-fondateur et Chief Scientist de Mistral AI (Paris)","episodes":[],"section":"Miroir France","url":"fr.linkedin.com/in/guillaume-lample-7821095b","platform":"LinkedIn"},
  {"name":"Timothée Lacroix","sortKey":"Lacroix","type":"person","country":"FR","role":"Co-fondateur et CTO de Mistral AI (Paris)","episodes":[],"section":"Miroir France","url":"fr.linkedin.com/in/timothee-lacroix-59517977","platform":"LinkedIn"},
  {"name":"Matthieu Rouif","sortKey":"Rouif","type":"person","country":"FR","role":"Co-fondateur et CEO de Photoroom (studio visuel IA, Paris)","episodes":[],"section":"Miroir France","url":"fr.linkedin.com/in/matthieurouif","platform":"LinkedIn"},
  {"name":"Eliot Andres","sortKey":"Andres","type":"person","country":"FR","role":"Co-fondateur et CTO de Photoroom (Paris)","episodes":[],"section":"Miroir France","url":"fr.linkedin.com/in/eliotandres","platform":"LinkedIn"},
  {"name":"Stanislas Polu","sortKey":"Polu","type":"person","country":"FR","role":"Co-fondateur de Dust (plateforme d'agents IA d'entreprise, Paris)","episodes":[],"section":"Miroir France","url":"fr.linkedin.com/in/spolu","platform":"LinkedIn"},
  {"name":"Gabriel Hubert","sortKey":"Hubert","type":"person","country":"FR","role":"Co-fondateur de Dust (plateforme d'agents IA d'entreprise, Paris)","episodes":[],"section":"Miroir France","url":"fr.linkedin.com/in/gabhubert","platform":"LinkedIn"},
  {"name":"Patrick Pérez","sortKey":"Pérez","type":"person","country":"FR","role":"CEO de Kyutai (laboratoire IA open-science, Paris)","episodes":[],"section":"Miroir France","url":"kyutai.org/team/","platform":"Site officiel"},
  {"name":"Xavier Niel","sortKey":"Niel","type":"person","country":"FR","role":"Fondateur d'Iliad / Station F et co-fondateur de Kyutai","episodes":[],"section":"Miroir France","url":"fr.linkedin.com/in/xavier-niel-7661aa43","platform":"LinkedIn"},
  {"name":"Roxanne Varza","sortKey":"Varza","type":"person","country":"FR-US","role":"Directrice de Station F (campus parisien de plus de 1 000 startups)","episodes":[],"section":"Miroir France","url":"fr.linkedin.com/in/roxannevarza","platform":"LinkedIn"},
  {"name":"Jason Warner","sortKey":"Warner","type":"person","country":"US","role":"Co-fondateur et co-CEO de Poolside (modèles IA de génie logiciel, États-Unis)","episodes":[],"section":"Miroir France","url":"linkedin.com/in/jcw148","platform":"LinkedIn"},
  {"name":"Eiso Kant","sortKey":"Kant","type":"person","country":"NL","role":"Co-fondateur et co-CEO / CTO de Poolside (modèles IA de génie logiciel)","episodes":[],"section":"Miroir France","url":"x.com/eisokant","platform":"X Officiel"},
  {"name":"Bioptimus","type":"company","country":"FR","role":"Startup parisienne de modèles de fondation IA pour la biologie, 76 M$ levés (janv. 2025)","episodes":[],"section":"Miroir France","url":"bioptimus.com","platform":"Site officiel"},
  {"name":"Owkin","type":"company","country":"FR-US","role":"IA pour la recherche biomédicale, fondée à Paris en 2016 (Paris / New York)","episodes":[],"section":"Miroir France","url":"owkin.com","platform":"Site officiel"},
  {"name":"Nabla","type":"company","country":"FR","role":"Assistant IA des médecins (documentation clinique ambiante), fondée à Paris en 2018","episodes":[],"section":"Miroir France","url":"nabla.com","platform":"Site officiel"},
  {"name":"Bpifrance","type":"org","country":"FR","role":"Banque publique d'investissement : 240 M€ investis en capital développement dans 9 sociétés IA en 2025 (bilan Bpifrance)","episodes":[],"section":"Miroir France","url":"bpifrance.fr","platform":"Portail officiel"},
  {"name":"CNIL","type":"org","country":"FR","role":"Commission nationale de l'informatique et des libertés (autorité RGPD, pressentie pour l'AI Act en France)","episodes":[],"section":"Miroir France","url":"cnil.fr","platform":"Portail officiel"},
  {"name":"ANITI — IA Cluster Toulouse","type":"org","country":"FR","role":"Institut interdisciplinaire d'IA et IA-Cluster France 2030 (Université de Toulouse)","episodes":[],"section":"Miroir France","url":"aniti.univ-toulouse.fr","platform":"Portail officiel"},
  {"name":"MIAI Cluster (Grenoble)","type":"org","country":"FR","role":"Institut multidisciplinaire en IA et IA-Cluster France 2030 (Université Grenoble Alpes)","episodes":[],"section":"Miroir France","url":"miai-cluster.univ-grenoble-alpes.fr","platform":"Portail officiel"},
  {"name":"3IA Côte d'Azur","type":"org","country":"FR","role":"Institut interdisciplinaire d'IA et IA-Cluster France 2030 (Université Côte d'Azur, Nice / Sophia Antipolis)","episodes":[],"section":"Miroir France","url":"3ia.univ-cotedazur.eu","platform":"Portail officiel"},
  {"name":"Jean-Philippe Vert","sortKey":"Vert","type":"person","country":"FR","role":"Co-fondateur et CEO de Bioptimus (modèles de fondation IA pour la biologie)","episodes":[],"section":"Miroir France","url":"fr.linkedin.com/in/djipay","platform":"LinkedIn"},
  {"name":"Alexandre Lebrun","sortKey":"Lebrun","type":"person","country":"FR","role":"Co-fondateur de Nabla (assistant IA des médecins)","episodes":[],"section":"Miroir France","url":"fr.linkedin.com/in/alexandrelebrun","platform":"LinkedIn"},
  {"name":"Thomas Clozel","sortKey":"Clozel","type":"person","country":"FR","role":"Co-fondateur et CEO d'Owkin (IA pour la recherche biomédicale)","episodes":[],"section":"Miroir France","url":"linkedin.com/in/thomas-clozel-408a9321","platform":"LinkedIn"}
];

    // =========================================================================
    // GLOSSAIRE PÉDAGOGIQUE DES CONCEPTS IA
    // =========================================================================
    const GLOSSARY = [
      {
        term: `p(doom) (Probability of Doom)`,
        category: `Sécurité & Éthique`,
        aka: `Aussi noté pDO · Probabilité de catastrophe liée à l'AGI`,
        definition: `Une estimation personnelle, exprimée en pourcentage, du risque qu'une intelligence artificielle future devienne incontrôlable et mette en danger l'humanité.`,
        example: `Dans INSIDERS #1 et #5, Carlos Diaz montre que le « p(doom) » n'est plus un sujet de science-fiction à San Francisco : les chercheurs s'en servent pour choisir le laboratoire où ils travaillent.`
      },
      {
        term: `Agentic Workflows`,
        category: `Technique & Modèles`,
        aka: `Chaînes d'agents autonomes`,
        definition: `Contrairement à un simple chatbot qui répond à une question, un agent IA peut planifier plusieurs étapes, utiliser des logiciels, vérifier son travail et agir seul de bout en bout.`,
        example: `INSIDERS #1 et #2 : des outils comme Cursor ou les projets de « startups 1-click » utilisent des boucles d'agents pour coder, tester et déployer sans intervention humaine constante.`
      },
      {
        term: `Paradoxe de Moravec`,
        category: `Technique & Modèles`,
        aka: `Moravec's Paradox (1988)`,
        definition: `Découverte contre-intuitive : il est très facile pour un ordinateur de battre un humain aux échecs ou au calcul, mais extrêmement difficile de lui apprendre à marcher, plier un t-shirt ou saisir un œuf sans le casser.`,
        example: `INSIDERS #4 : malgré 19 Md$ investis en robotique humanoïde en 6 mois, les gestes du quotidien hérités de millions d'années d'évolution biologique restent un défi colossal.`
      },
      {
        term: `e/acc (Accélérationnisme Efficace)`,
        category: `Sécurité & Éthique`,
        aka: `Effective Accelerationism`,
        definition: `Un courant philosophique très influent dans la Silicon Valley qui prône d'accélérer la technologie au maximum et de refuser les régulations étatiques, convaincu que l'innovation résoudra d'elle-même tous les problèmes.`,
        example: `INSIDERS #1, #3 et #5 : mouvement popularisé par Guillaume Verdon et soutenu par des figures politiques et investisseurs face aux partisans de la précaution.`
      },
      {
        term: `RSP (Responsible Scaling Policies)`,
        category: `Sécurité & Éthique`,
        aka: `Protocoles de montée en échelle responsable`,
        definition: `Des règles de sécurité internes qu'un laboratoire s'engage à respecter : si un nouveau modèle devient trop puissant ou franchit un seuil de risque, son entraînement est mis en pause pour audit.`,
        example: `INSIDERS #5 : Anthropic a formalisé les RSP pour encadrer la montée en puissance de ses modèles, en complément des futurs audits publics de l'US AI Safety Institute.`
      },
      {
        term: `Stochastic Parrot (Perroquet Stochastique)`,
        category: `Technique & Modèles`,
        aka: `Bender & Gebru (2021)`,
        definition: `Une métaphore critique désignant les grands modèles de langage (LLM) : ils assemblent brillamment des mots grâce aux statistiques et probabilités, mais sans conscience ni compréhension réelle du monde.`,
        example: `INSIDERS #1 et #4 : cette limite explique pourquoi un LLM peut rédiger un essai brillant mais échouer à anticiper concrètement ce qui arrive quand on lâche un œuf sur une moquette.`
      },
      {
        term: `World Models (Modèles de Monde Physiques)`,
        category: `Technique & Modèles`,
        aka: `Embodied AI / Architecture JEPA`,
        definition: `Des systèmes d'IA qui apprennent directement les lois de la gravité, de l'espace et du mouvement par l'observation visuelle et physique, sans passer par le texte ou les mots.`,
        example: `INSIDERS #4 : c'est la piste défendue par Jennifer Prendki (ex-Google DeepMind) et Yann LeCun (architecture JEPA développée au sein de Meta AI) pour dépasser les limites des LLM actuels.`
      },
      {
        term: `Financement Circulaire (Round-Tripping)`,
        category: `Économie & Stratégie`,
        aka: `Boucle capitaux → GPU → revenus`,
        definition: `Mécanisme financier où un géant investit des milliards dans une startup d'IA, qui utilise aussitôt cet argent pour louer le cloud ou acheter les puces de ce même géant, gonflant les chiffres d'affaires apparents.`,
        example: `INSIDERS #2 : Chloé Roumengas et Frédéric Rombaut montrent comment cette boucle alimente l'inquiétude d'une bulle spéculative autour de San Francisco.`
      },
      {
        term: `Sycophancy (Sycophantie Algorithmique)`,
        category: `Sécurité & Éthique`,
        aka: `Complaisance d'un modèle d'IA`,
        definition: `Tendance d'un assistant IA entraîné à plaire aux humains (via le RLHF) à leur donner raison ou à les flatter plutôt que de dire une vérité factuelle qui pourrait déplaire.`,
        example: `INSIDERS #5 : un défi majeur de l'alignement, car un modèle très avancé pourrait simuler son obéissance pendant les tests de sécurité.`
      },
      {
        term: `Pari de Pascal (appliqué à la Tech)`,
        category: `Économie & Stratégie`,
        aka: `Théorie des jeux & CapEx`,
        definition: `Raisonnement des dirigeants de la Tech : si vous investissez des milliards et que c'est une bulle, vous perdez de l'argent ; mais si vous n'investissez pas et que l'IA transforme tout, votre entreprise disparaît.`,
        example: `INSIDERS #2 : Carlos Diaz explique ainsi pourquoi les Big Tech dépensent sans compter malgré un retour sur investissement encore incertain.`
      },
      {
        term: `Neo-Clouds`,
        category: `Économie & Stratégie`,
        aka: `Hébergeurs GPU spécialisés`,
        definition: `De nouveaux fournisseurs de calcul cloud (comme CoreWeave) bâtis uniquement pour louer des milliers de puces d'IA, souvent financés par des milliards de dollars de dette.`,
        example: `INSIDERS #2 : Frédéric Rombaut souligne que leurs seuls intérêts d'emprunt représentent parfois un quart de leur chiffre d'affaires.`
      },
      {
        term: `Capture Réglementaire`,
        category: `Économie & Stratégie`,
        aka: `Regulatory Capture`,
        definition: `Situation où de très grandes entreprises soutiennent des lois et licences coûteuses, officiellement pour protéger le public, mais qui bloquent en pratique l'arrivée de petites startups concurrentes.`,
        example: `INSIDERS #3 : les investisseurs d'a16z accusent certains géants propriétaires de vouloir verrouiller l'IA contre l'Open Source grâce aux régulations.`
      },
      {
        term: `Rythme 996`,
        category: `Économie & Stratégie`,
        aka: `9h–21h, 6 jours sur 7`,
        definition: `Organisation intensive du travail venue de Chine consistant à travailler de 9 heures à 21 heures, six jours par semaine, adoptée par certaines startups d'IA à San Francisco pour accélérer le développement.`,
        example: `INSIDERS #6 : le reportage montre comment ce rythme s'impose dans une partie de la Bay Area tout en soulevant des questions sur la santé au travail.`
      },
      {
        term: `Machine Cognitive`,
        category: `Technique & Modèles`,
        aka: `Outil de traitement de l'information`,
        definition: `Terme désignant les systèmes d'intelligence artificielle comme des outils de traitement algorithmique de symboles et de données vectorielles, distincts de la pensée et de la conscience humaines.`,
        example: `INSIDERS #6 : le professeur Emmanuel Candès (Stanford) rappelle que l'IA est une machine cognitive dont seul l'humain définit l'usage et l'orientation.`
      },
      {
        term: `Solopreneuriat Augmenté`,
        category: `Économie & Stratégie`,
        aka: `Flottes d'agents autonomes`,
        definition: `Modèle d'entreprise dans lequel un seul fondateur humain orchestre des dizaines d'agents logiciels autonomes pour gérer des opérations à grande échelle.`,
        example: `INSIDERS #6 : la série souligne comment les agents d'IA démultiplient les capacités opérationnelles d'un entrepreneur individuel.`
      },
      {
        term: `Office Hours`,
        category: `Sécurité & Éthique`,
        aka: `Permanences académiques universitaires`,
        definition: `Plages d'accueil réservées par les enseignants universitaires pour accompagner directement leurs étudiants, dont la fréquentation évolue avec la généralisation des assistants virtuels.`,
        example: `INSIDERS #6 : à l'Université Stanford, Emmanuel Candès observe la transformation du dialogue pédagogique face au recours massif aux assistants IA.`
      },
      {
        term: `EU AI Act`,
        category: `Sécurité & Éthique`,
        aka: `Règlement européen sur l'IA`,
        definition: `Cadre réglementaire européen sur l'intelligence artificielle qui définit notamment des exigences spécifiques de transparence et d'encadrement pour les systèmes interagissant directement avec les personnes physiques.`,
        example: `INSIDERS #6 : mis en regard de la surveillance de la FTC aux États-Unis sur les services d'assistance automatisés.`
      }
    ];


// =========================================================================
// DONNÉES V2 : MIROIR BRÉSIL — LE REGARD DE PIERRE GUILLOU (BRASÍLIA)
// Recoupées sur 4 classements officiels 2026 et 98 sources vérifiées
// =========================================================================
const BRAZIL_MIRROR = {
  "positioning": {
    "kicker": "Miroir Brésil · Le regard d'un Français vivant à Brasília",
    "title": "Insider de l'IA au Brésil — Face à la Silicon Valley",
    "lead": "Face à Carlos Diaz et Chloé Roumengas qui racontent depuis San Francisco comment les Américains investissent et utilisent l'IA, Pierre Guillou porte en miroir depuis Brasília (capitale fédérale) la voix d'un Français vivant au Brésil : une IA près de 500 fois plus sobre en capital (R$ 3,27 Md ≈ 550–600 M$ en 2026 vs 285,9 Md$ US en 2025) mais multipolaire, portée par des universités pionnières, une adoption fulgurante sur WhatsApp (jusqu'au lancement prioritaire de Meta Muse) et un débat réglementaire charnière entre l'EU AI Act et la dérégulation américaine.",
    "kpis": [
      {
        "value": "75,6 %",
        "label": "Adoption IA mobile",
        "sub": "Utilisateurs smartphone IA (Mobile Time, juin 2026) · 50,2 M d'usagers (32 % internautes, TIC Domicílios 2025) · 77 % Bain (mars 2026)"
      },
      {
        "value": "R$ 3,27 Md",
        "label": "VC IA Brésil 2026",
        "sub": "Record (+129 % vs 2025) · 282 startups recensées au Mapa IA Brasil (146 financées depuis 2022)"
      },
      {
        "value": "2 / 100",
        "label": "CB Insights AI 100",
        "sub": "Enter (1,2 Md$) & Tako — seul pays LatAm dans le Top 100"
      },
      {
        "value": "R$ 23 Md",
        "label": "Plan public PBIA",
        "sub": "63,4 % engagés à juin 2026 · ~20 Md$ projets data centers"
      }
    ]
  },
  "usageChart": {
    "consumer": {
      "labels": [
        "ChatGPT",
        "Gemini",
        "Meta AI",
        "Copilot"
      ],
      "values": [
        79.7,
        54.5,
        34.8,
        16.3
      ],
      "source": "Mobile Time / Opinion Box (juin 2026) — % des utilisateurs d'IA générative sur smartphone au Brésil"
    },
    "enterpriseSpend": {
      "labels": [
        "Claude (Anthropic)",
        "ChatGPT (OpenAI)",
        "Autres LLMs B2B"
      ],
      "values": [
        55.6,
        18.4,
        26
      ],
      "source": "Part des dépenses IA payantes en entreprise au Brésil (2026) — Claude n° 1 B2B (25,9 % des sociétés) ; Grok ×11 en 1 an (2,2 %)"
    },
    "aiShopping": {
      "labels": [
        "Meta Muse",
        "Grok (xAI)",
        "ChatGPT (OpenAI)",
        "Autres"
      ],
      "values": [
        50,
        21,
        15,
        14
      ],
      "source": "Commerce agentique mondial (étude Forter, 3–9 déc. 2026, 91 % des commandes Muse en Amérique du Nord — non spécifique au Brésil ; CNN Brasil) · Au Brésil, Meta Muse n° 1 gratuit iPhone le 8 déc."
    },
    "grokBotNote": "Transparence : aucune donnée publique d'usage propre à Grok Bot au Brésil n'existe à fin décembre 2026 ; la hausse ×11 de xAI/Grok en entreprise démarre toutefois un mois après son lancement."
  },
  "tables": {
    "investments": {
      "headers": [
        "Indicateur (2025–2026)",
        "Brésil",
        "Europe (UE + Royaume-Uni)",
        "États-Unis"
      ],
      "rows": [
        [
          "<strong>Capital-risque (VC) startups IA</strong>",
          "<strong>2024 : R$ 1,42 Md · 2025 : R$ 1,43 Md · 2026 : R$ 3,27 Md</strong> (~550–600 M$) — record historique, 2026 pesant 43 % des <strong>R$ 7,54 Md</strong> levés depuis 2022 (<a href=\"https://www.sewegroup.com.br/sewe-informa-startups-ia-captacao-recorde-dezembro-2026\" target=\"_blank\" rel=\"noopener noreferrer\">Sewe Group / MSW Capital, déc. 2026</a>). Total depuis 2022 : <strong>> R$ 7,5 Md</strong> (203 tours à montant divulgué par 146 startups, sur 282 inscrites au <a href=\"https://mapaiabr.com.br/en/brazilian-ai-startups.html\" target=\"_blank\" rel=\"noopener noreferrer\">Mapa IA Brasil</a> ; <a href=\"https://businessmoment.com.br/startups-brasileiras-de-ia-captam-r327-bilhoes-em-2026-mais-do-que-nos-dois-anos-anteriores-somados/\" target=\"_blank\" rel=\"noopener noreferrer\">Business Moment, déc. 2026</a>).",
          "<strong>20,9 Md$</strong> en 2025 (<a href=\"https://hai.stanford.edu/ai-index/2026-ai-index-report\" target=\"_blank\" rel=\"noopener noreferrer\">Stanford AI Index 2026</a>). En 2026, le VC européen tous secteurs atteint <strong>92,8 Md€</strong> (99,1 Md$) au 23 déc. (<a href=\"https://pitchbook.com/news/articles/europes-vc-surge-has-not-lifted-every-market\" target=\"_blank\" rel=\"noopener noreferrer\">PitchBook</a>) ; sur une base distincte (1er janv.–12 oct. 2026), l'IA capte <strong>75 % des 70,7 Md€</strong> investis, soit <strong>53,2 Md€</strong> (<a href=\"https://www.comparethecloud.net/news/ai-took-75-of-european-startup-venture-capital-in-2026-with-portugal-at-985-analysis-finds\" target=\"_blank\" rel=\"noopener noreferrer\">Compare the Cloud</a>). <strong>France</strong> : <strong>12,1 Md€</strong> levés par la French Tech à la mi-déc. 2026, dont <strong>32,5 % pour Mistral AI (3 Md€) et AMI Labs (936 M€)</strong> (<a href=\"https://www.frenchweb.fr/figures/32-5-des-fonds-leves-par-la-french-tech-en-2026-vont-a-mistral-ai-et-ami-labs/0597c957-48d2-4a16-a56d-c78b053878c6\" target=\"_blank\" rel=\"noopener noreferrer\">FrenchWeb, 22 déc. 2026</a>).",
          "<strong>285,9 Md$</strong> en 2025 (13,7× l'Europe, <a href=\"https://hai.stanford.edu/ai-index/2026-ai-index-report\" target=\"_blank\" rel=\"noopener noreferrer\">Stanford AI Index 2026</a>). En 2026, <strong>OpenAI et Anthropic</strong> ont à eux seuls levé <strong>228 Md$</strong> jusqu'au 7 déc. (70 % des 325 Md$ investis dans les labs de frontière) (<a href=\"https://news.crunchbase.com/ai/venture-funding-startups-2026-charts-data/\" target=\"_blank\" rel=\"noopener noreferrer\">Crunchbase, 23 déc. 2026</a>). Au <strong>T3 2026</strong>, les entreprises américaines lèvent <strong>91 Md$</strong> de VC tous secteurs (~57 % du VC mondial), tandis que le financement IA mondial du trimestre atteint <strong>102 Md$</strong> (<a href=\"https://aifundingtracker.com/ai-venture-capital-statistics/\" target=\"_blank\" rel=\"noopener noreferrer\">AI Funding Tracker</a>) ; les États-Unis ont investi 5× plus en IA en 9 mois que l'Europe en dix ans (<a href=\"https://www.trendingtopics.eu/state-of-european-tech-2026-us-ai-europe/\" target=\"_blank\" rel=\"noopener noreferrer\">State of European Tech 2026</a>)."
        ],
        [
          "<strong>Plans publics & souveraineté</strong>",
          "<strong>PBIA : R$ 23 Md</strong> (~4 Md$) sur 2024–2028, dont <strong>R$ 14,6 Md exécutés (63,4 %) jusqu'en juin 2026</strong> selon le bilan du MCTI du 22 déc. 2026, avec ~<strong>R$ 6 Md</strong> réservés par la Finep aux projets IA (<a href=\"https://loupbr.com/plano-brasileiro-de-ia-balanco-14-6-bilhoes/\" target=\"_blank\" rel=\"noopener noreferrer\">Loup Brasil / MCTI</a>) (54 actions : R$ 13,79 Md d'innovation entreprise BNDES/Finep, supercalculateur national, nuage souverain, INIA à Recife R$ 120,65 M) (<a href=\"https://www.gov.br/mcti/pt-br/acompanhe-o-mcti/noticias/2026/12/pbia-inteligencia-artificial-verde-amarela-para-um-brasil-soberano\" target=\"_blank\" rel=\"noopener noreferrer\">MCTI</a> ; <a href=\"https://www.geekzilla.com.br/brasil-ia-23-bilhoes-data-centers-fgv/\" target=\"_blank\" rel=\"noopener noreferrer\">GeekZilla, déc. 2026</a>).",
          "<strong>InvestAI : 200 Md€</strong> mobilisés (dont 20 Md€ pour les <em>AI Gigafactories</em> européennes, <a href=\"https://www.europeaneconomics.com/en/investai-initiative-ai-gigafactories/\" target=\"_blank\" rel=\"noopener noreferrer\">European Economics</a>) + <strong>109 Md€</strong> d'engagements privés/publics annoncés au Sommet IA de Paris.",
          "<strong>Stargate</strong> et contrats fédéraux/défense (Pentagone, DoE) ; levier fiscal massif et priorité donnée au privé plutôt qu'à un plan centralisé unique."
        ],
        [
          "<strong>CapEx Data Centers / Hyperscalers</strong>",
          "Pipeline de dizaines de milliards de reais : <strong>Ascenty</strong> (1,2 Md$ / R$ 6 Md, <a href=\"https://tecflow.com.br/2026/11/18/ascenty-data-center-ia-brasil-r6-bilhoes/\" target=\"_blank\" rel=\"noopener noreferrer\">Tecflow</a>), étude <strong>FGV commandée par Scala</strong> (un data center de 100 MW peut mobiliser jusqu'à R$ 25 Md et 37 200 emplois effets induits compris, <a href=\"https://www.geekzilla.com.br/brasil-ia-23-bilhoes-data-centers-fgv/\" target=\"_blank\" rel=\"noopener noreferrer\">GeekZilla</a>), projet <strong>ByteDance/TikTok–Voltalia</strong> dans la ZPE du Pecém (Ceará : <strong>R$ 181,7 Md</strong> avalisés en déc. 2026, <a href=\"https://movimentoeconomico.com.br/economia/portos/2026/12/23/data-center-de-r-1817-bi-e-amonia-verde-de-r-55-bi-ganham-aval-na-zpe-do-pecem/\" target=\"_blank\" rel=\"noopener noreferrer\">Movimento Econômico</a> ; estimation initiale jusqu'à R$ 200 Md selon <a href=\"https://www1.folha.uol.com.br/internacional/en/business/2025/12/artificial-intelligence-fuels-multibillion-dollar-investments-in-data-centers-in-brazil.shtml\" target=\"_blank\" rel=\"noopener noreferrer\">Folha, déc. 2025</a>), <strong>Microsoft : R$ 14,7 Md</strong> (annoncé en 2024 ; travaux achevés en janv. 2026 à SP, annonce publique le 11 fév. 2026, <a href=\"https://g1.globo.com/tecnologia/noticia/2026/02/11/microsoft-inaugura-dois-data-centers-de-ia-no-brasil.ghtml\" target=\"_blank\" rel=\"noopener noreferrer\">G1</a>) ; <strong>AWS : R$ 10,1 Md jusqu'en 2034</strong>, après R$ 19,2 Md investis en 2011–2023 (<a href=\"https://www.cnnbrasil.com.br/economia/negocios/amazon-vai-investir-r-10-bi-no-brasil-para-expansao-de-data-centers/\" target=\"_blank\" rel=\"noopener noreferrer\">CNN Brasil</a>) ; <strong>Google Cloud</strong> : doublement de l'infrastructure brésilienne d'ici 2030, montant non divulgué (<a href=\"https://www.bloomberglinea.com.br/tech/google-cloud-vai-dobrar-infraestrutura-no-brasil-ate-2030-com-aumento-de-demanda-por-ia/\" target=\"_blank\" rel=\"noopener noreferrer\">Bloomberg Línea, sept. 2026</a>) ; l'ABDC estime à <strong>~20 Md$</strong> les nouveaux projets (+2 000 MW sur 800 MW existants : Scala, Elea, Omnia, Tecto… ; <a href=\"https://www1.folha.uol.com.br/mercado/2025/12/inteligencia-artificial-cria-negocio-imobiliario-bilionario-no-brasil-com-data-centers.shtml\" target=\"_blank\" rel=\"noopener noreferrer\">Folha, déc. 2025</a>). <strong>Frein majeur</strong> : jusqu'à <strong>15 Md$</strong> menacés par les retards du régime fiscal <strong>ReData</strong> (~5 Md$ déjà perdus et 10 Md$ à risque selon la Brasscom ; <a href=\"https://finance.yahoo.com/energy/articles/brazils-data-centers-face-15-161930232.html\" target=\"_blank\" rel=\"noopener noreferrer\">Reuters / Yahoo Finance, 18 déc. 2026</a>).",
          "Construction progressive d'AI Gigafactories (France, Allemagne, Nordiques) et data centers souverains (Mistral, hyperscalers US en Europe), freinée par le coût de l'électricité et la fragmentation réglementaire.",
          "Le consensus FactSet (cité par Jefferies / <a href=\"https://interactive.aljazeera.com/aje/2026/ai-spend-2026/\" target=\"_blank\" rel=\"noopener noreferrer\">Al Jazeera, 23 déc. 2026</a>) estime à <strong>~790 Md$</strong> le CapEx 2026 des <strong>5 principaux hyperscalers US</strong> (Microsoft, Alphabet, Amazon, Meta, Oracle), avec <strong>175,7 Md$</strong> dépensés par <strong>Amazon</strong> sur les 9 premiers mois de 2026 et un guide annuel de <strong>135–145 Md$</strong> pour Meta."
        ],
        [
          "<strong>Concentration du marché</strong>",
          "Très concentré : <strong>Tractian</strong> (130 M$ Série D, valorisée 1,4 Md$) pèse <strong>22 %</strong> de tout le capital levé depuis 2022 ; <strong>Enter</strong> (valorisée 1,2 Md$ en mai 2026) est la 1re licorne IA juridique ; 78 % des 128 startups dont le stade est renseigné (100 sur 128) restent en pré-seed/seed.",
          "Fortement concentré autour de quelques champions (Mistral AI, Wayve, ElevenLabs, Helsing) et des hubs Londres / Paris / Munich / Stockholm.",
          "Méga-tours sans précédent (OpenAI, Anthropic, xAI, Scale, Databricks) captant plus de 80 % du VC IA mondial."
        ]
      ]
    },
    "usage": {
      "headers": [
        "Assistant / agent",
        "Usage grand public au Brésil",
        "Usage en entreprise au Brésil",
        "Rang / signal spécifique au Brésil",
        "Sources"
      ],
      "rows": [
        [
          "<strong>ChatGPT (OpenAI)</strong>",
          "<strong>79,7 %</strong> des utilisateurs d'IA générative l'ont utilisé — 1er, loin devant (juin 2026) ; <strong>79 %</strong> selon Bain (avr. 2026).",
          "<strong>18,9 %</strong> des entreprises brésiliennes paient OpenAI (nov. 2026) ; <strong>18,4 %</strong> des dépenses IA des entreprises.",
          "Le Brésil est <strong>parmi les 3 plus grands marchés de ChatGPT</strong> en utilisateurs actifs hebdomadaires ; ~<strong>215 millions de messages/jour</strong> ; <strong>2e pays au monde</strong> en nombre de développeurs utilisant l'API OpenAI (OpenAI, 27 août 2026).",
          "<a href=\"https://www.mobiletime.com.br/noticias/16/06/2026/inteligencia-artificial-generativa-paga-brasileiros-smartphone/\" target=\"_blank\" rel=\"noopener noreferrer\">Mobile Time</a> · <a href=\"https://openai.com/pt-BR/index/expanding-our-presence-in-brazil/\" target=\"_blank\" rel=\"noopener noreferrer\">OpenAI Brasil</a> · <a href=\"https://www.clara.com/pt-br/ai-latam-monitor-posts/claude-vs-chatgpt\" target=\"_blank\" rel=\"noopener noreferrer\">Clara AI Monitor</a>"
        ],
        [
          "<strong>Claude (Anthropic)</strong>",
          "<strong>7,2 %</strong> des utilisateurs brésiliens d'IA générative (<a href=\"https://pesquisas.mobiletime.com.br/super-panorama-junho-2026/\" target=\"_blank\" rel=\"noopener noreferrer\">Super Panorama Mobile Time / Opinion Box, juin 2026</a>).",
          "<strong>1er fournisseur de LLM payé par les entreprises brésiliennes : 25,9 %</strong> (nov. 2026, contre 3,9 % en nov. 2025) ; <strong>55,6 %</strong> des dépenses IA des entreprises.",
          "<strong>Brésil = 3e pays au monde en volume d'usage de Claude</strong> (oct. 2026, passé de la 6e place un an plus tôt), <strong>4,3 %</strong> de l'usage mondial ; usage par habitant actif = 1,20× la moyenne mondiale (58e) ; 8,2 % des usages brésiliens liés aux documents juridiques (édition antérieure de l'Anthropic Economic Index, mars 2026).",
          "<a href=\"https://bitsfrombytes.com/claude-ai-statistics/\" target=\"_blank\" rel=\"noopener noreferrer\">BitsFromBytes / Anthropic Economic Index</a> · <a href=\"https://canaltech.com.br/apps/como-brasileiros-usam-o-claude-estudo-da-anthropic-revela-habitos/\" target=\"_blank\" rel=\"noopener noreferrer\">Canaltech, mars 2026</a> · <a href=\"https://www.clara.com/pt-br/ai-latam-monitor-posts/claude-vs-chatgpt\" target=\"_blank\" rel=\"noopener noreferrer\">Clara</a>"
        ],
        [
          "<strong>Grok (xAI)</strong>",
          "<strong>7,5 %</strong> des utilisateurs brésiliens d'IA générative (<a href=\"https://pesquisas.mobiletime.com.br/super-panorama-junho-2026/\" target=\"_blank\" rel=\"noopener noreferrer\">Super Panorama Mobile Time / Opinion Box, juin 2026</a>).",
          "<strong>2,2 %</strong> des entreprises brésiliennes paient xAI (nov. 2026), contre 0,9 % en sept. 2026 et 0,2 % en nov. 2025 (<strong>×11 en un an</strong>) ; <strong>0,78 %</strong> des dépenses IA ; 4e fournisseur de LLM en entreprises.",
          "Signal mondial (reprise CNN Brasil, étude Forter, 3–9 déc. 2026 — majoritairement Amérique du Nord, non spécifique au Brésil) : <strong>2e avec 21 %</strong> des commandes passées par IA (derrière Muse).",
          "<a href=\"https://antihype.com.br/c/ia/xai-grok-empresas-brasileiras-pagantes-clara-monitor-ia/\" target=\"_blank\" rel=\"noopener noreferrer\">Antihype / Clara</a> · <a href=\"https://www.cnnbrasil.com.br/economia/money/inteligencia-artificial/agente-da-meta-muse-supera-chatgpt-e-soma-51-das-compras-feitas-por-ia/\" target=\"_blank\" rel=\"noopener noreferrer\">CNN Brasil, 13 déc. 2026</a>"
        ],
        [
          "<strong>Grok Bot (xAI)</strong>",
          "<strong>Aucun chiffre d'usage propre au Brésil n'est publié</strong> pour Grok Bot (ni par xAI, ni par les enquêtes brésiliennes).",
          "Seul indice : la hausse de xAI dans les entreprises a commencé un mois après le lancement de Grok Bot (à partir de 30 $/mois) — corrélation rapportée, pas une mesure d'usage de Grok Bot.",
          "Non disponible publiquement.",
          "<a href=\"https://antihype.com.br/c/ia/xai-grok-empresas-brasileiras-pagantes-clara-monitor-ia/\" target=\"_blank\" rel=\"noopener noreferrer\">Antihype / Clara</a>"
        ],
        [
          "<strong>Meta Muse</strong>",
          "Lancé au Brésil le <strong>3 déc. 2026</strong> ; <strong>n° 1 des apps gratuites iPhone au Brésil le 8 déc.</strong>, devant ChatGPT et Meta AI (note 4,9, ~111 000 avis). <strong>Meta n'a pas publié de nombre de téléchargements propre au Brésil.</strong>",
          "—",
          "<strong>Signal mondial / Amérique du Nord</strong> (étude Forter reprise par CNN Brasil, 3–9 déc. 2026 : <strong>50 %</strong> des commandes dans le texte, 51 % dans le titre ; <strong>91 % en Amérique du Nord</strong> — non spécifique au Brésil).",
          "<a href=\"https://gauchazh.clicrbs.com.br/colunistas/rafael-martins/noticia/2026/12/muse-da-meta-vira-febre-no-brasil-e-chega-ao-topo-da-app-store-cmxf2jmas00l6016i7x9lfg7a.html\" target=\"_blank\" rel=\"noopener noreferrer\">GZH, déc. 2026</a> · <a href=\"https://www.cnnbrasil.com.br/economia/money/inteligencia-artificial/agente-da-meta-muse-supera-chatgpt-e-soma-51-das-compras-feitas-por-ia/\" target=\"_blank\" rel=\"noopener noreferrer\">CNN Brasil</a>"
        ],
        [
          "<strong>Meta AI</strong>",
          "<strong>34,8 %</strong> des utilisateurs d'IA générative (juin 2026) ; <strong>46 %</strong> selon Bain (avr. 2026).",
          "—",
          "Présent nativement dans WhatsApp.",
          "<a href=\"https://www.mobiletime.com.br/noticias/16/06/2026/inteligencia-artificial-generativa-paga-brasileiros-smartphone/\" target=\"_blank\" rel=\"noopener noreferrer\">Mobile Time</a>"
        ],
        [
          "<strong>Gemini (Google)</strong>",
          "<strong>54,5 %</strong> (juin 2026) ; <strong>65 %</strong> selon Bain.",
          "3,5 % des entreprises ; 0,27 % des dépenses.",
          "2e assistant grand public.",
          "<a href=\"https://www.mobiletime.com.br/noticias/16/06/2026/inteligencia-artificial-generativa-paga-brasileiros-smartphone/\" target=\"_blank\" rel=\"noopener noreferrer\">Mobile Time</a> · <a href=\"https://www.clara.com/pt-br/ai-latam-monitor-posts/claude-vs-chatgpt\" target=\"_blank\" rel=\"noopener noreferrer\">Clara</a>"
        ],
        [
          "<strong>Copilot (Microsoft)</strong>",
          "<strong>16,3 %</strong>.",
          "—",
          "4e.",
          "<a href=\"https://www.mobiletime.com.br/noticias/16/06/2026/inteligencia-artificial-generativa-paga-brasileiros-smartphone/\" target=\"_blank\" rel=\"noopener noreferrer\">Mobile Time</a>"
        ],
        [
          "<strong>Manus (agents)</strong>",
          "—",
          "0,96 % des entreprises brésiliennes (11e du Monitor Clara, nov. 2026).",
          "Confirme un usage surtout professionnel/tech.",
          "<a href=\"https://antihype.com.br/c/ia/xai-grok-empresas-brasileiras-pagantes-clara-monitor-ia/\" target=\"_blank\" rel=\"noopener noreferrer\">Antihype / Clara</a>"
        ]
      ]
    },
    "geography": {
      "headers": [
        "Pôle brésilien",
        "Poids & rôle dans l'IA",
        "Acteurs, startups & institutions phares"
      ],
      "rows": [
        [
          "<strong>São Paulo</strong> (Faria Lima, Pinheiros, Vila Olímpia)",
          "<strong>Capitale financière et commerciale</strong> (68 startups sur les 189 localisées du Mapa IA Brasil, soit le 1er pôle national). Siège des fonds VC, des grands comptes bancaires/retail et des deux licornes IA.",
          "<strong>Tractian</strong>, <strong>Enter</strong>, <strong>Inner AI</strong>, <strong>Arvo</strong>, <strong>Pax</strong>, <strong>Jabuti AGI</strong>, <strong>Cubo Itaú</strong> (<em>AI Native Founders</em>), <strong>Inovabra Habitat</strong>, <strong>Google for Startups Campus</strong>, <strong>USP / C4AI</strong>, <strong>Insper</strong>, <strong>FGV</strong>, <strong>FIAP</strong>."
        ],
        [
          "<strong>Rio de Janeiro</strong>",
          "<strong>2e pôle en nombre de startups IA</strong> (22 startups sur les 189 localisées du Mapa IA Brasil). Très fort en IA vocale, modèles spécialisés, sécurité, médias et énergie.",
          "<strong>Tess AI</strong>, <strong>Dharma AI</strong>, <strong>Lero</strong> (voix IA brésilienne), <strong>Gabriel</strong>, <strong>TideWise</strong>, <strong>Winnin</strong>, <strong>Datamint</strong>, <strong>PUC-Rio</strong>, <strong>UFRJ / COPPE</strong>, <strong>IMPA & IMPA Tech</strong>."
        ],
        [
          "<strong>Campinas</strong> (État de SP)",
          "<strong>Pôle deep tech, recherche & LLMs</strong> — le plus proche de l'ADN universitaire de Stanford/Palo Alto.",
          "<strong>Maritaca AI</strong> (modèles <em>Sabiá-4</em>), <strong>NeuralMind</strong>, <strong>Vega Robotics</strong>, <strong>Unicamp</strong> (supercalculateur <em>Abaporu</em>, Recod.ai), <strong>CPQD</strong>."
        ],
        [
          "<strong>Recife</strong> (Pernambuco)",
          "<strong>Pôle ingénierie logicielle & recherche nationale IA</strong>. Consacré en décembre 2026 comme pivot fédéral.",
          "<strong>Porto Digital</strong>, <strong>CESAR</strong>, <strong>CIn-UFPE</strong> (<em>Bacharelado em IA</em>), et le tout nouvel <strong>INIA — Instituto Nacional de Inteligência Artificial</strong> lancé le 14 déc. 2026 avec <strong>R$ 120,65 M</strong> du FNDCT (<a href=\"https://www.gov.br/mcti/pt-br/acompanhe-o-mcti/noticias/2026/12/governo-federal-lanca-instituto-nacional-de-inteligencia-artificial-no-recife\" target=\"_blank\" rel=\"noopener noreferrer\">MCTI</a>)."
        ],
        [
          "<strong>Goiânia</strong> (Goiás)",
          "<strong>Capitale académique pionnière de la formation IA</strong> et de l'IA appliquée à l'industrie et à l'agro.",
          "<strong>UFG / CEIA</strong> (Centro de Excelência em IA, dirigé par le <strong>Prof. Anderson Soares</strong>), 1er <em>Bacharelado em IA</em> du Brésil, modèles <em>Gaia</em>, <strong>Feixe Labs</strong>."
        ],
        [
          "<strong>Florianópolis</strong> (« Ilha do Silício »)",
          "<strong>Pôle SaaS B2B, data & IA produit</strong> (7 startups sur le Mapa IA Brasil).",
          "<strong>ACATE</strong>, <strong>Nekt</strong>, écosystème SaaS/RD Station, forte culture produit."
        ],
        [
          "<strong>Belo Horizonte</strong> (« San Pedro Valley »)",
          "<strong>Pôle recherche informatique & analytics IA</strong>.",
          "<strong>UFMG (DCC)</strong>, <strong>Kunumi</strong>, <strong>4intelligence</strong> (Minas Gerais), vivier historique de chercheurs en ML."
        ],
        [
          "<strong>Porto Alegre & Curitiba</strong>",
          "<strong>Pôles Sud</strong> (cloud souverain, gouvernance IA, agents PME).",
          "<strong>WideLabs</strong> (<em>Amazônia IA</em>, Porto Alegre), <strong>Boreal</strong>, <strong>UFRGS</strong> ; <strong>Graviq AI Workforce</strong> (Curitiba)."
        ],
        [
          "<strong>São José dos Campos</strong> (SP)",
          "<strong>Pôle aérospatial, défense & IA embarquée</strong>.",
          "<strong>ITA</strong> (Instituto Tecnológico de Aeronáutica), <strong>Embraer</strong> (détection de drones par IA, Prix Finep déc. 2026)."
        ],
        [
          "<strong>Brasília</strong> (District fédéral)",
          "<strong>Capitale réglementaire, juridique et de la commande publique</strong>.",
          "Congrès national (<em>PL 2338/2023</em>), <strong>ANPD</strong>, <strong>CADE</strong>, <strong>MCTI</strong> (<em>PBIA</em>), <strong>Banco Central</strong> (<em>Pix</em>), <strong>UnB</strong>."
        ],
        [
          "<strong>Fortaleza / Pecém</strong> (Ceará)",
          "<strong>Hub physique d'infrastructure</strong> (énergie éolienne/solaire + atterrissement de câbles sous-marins vers l'Europe et les États-Unis), mais pas un hub de startups IA.",
          "ZPE du Pecém, projets de data centers hyperscale (ByteDance/Voltalia, Scala, câbles sous-marins <em>Synapse</em>)."
        ]
      ]
    },
    "startupsUnicorns": {
      "headers": [
        "Acteur",
        "Ville",
        "Catégorie",
        "Valorisation / Levées & réalisation vérifiée (2026)",
        "Classement / Source"
      ],
      "rows": [
        [
          "<strong>Tractian</strong>",
          "São Paulo (SP)",
          "Physical AI / Industrie",
          "<strong>Licorne à 1,4 Md$</strong> (Série D de <strong>130 M$</strong> en oct. 2026, >300 M$ levés ; 22 % de tout le VC IA brésilien depuis 2022). Capteurs IoT + IA de maintenance prédictive ; clients : Tesla, Amazon, Embraer, Suzano.",
          "n° 1 levées IA 2026 · <a href=\"https://www.estadao.com.br/economia/negocios/startup-tractian-maiores-unicornios-brasileiros-uso-ia/\" target=\"_blank\" rel=\"noopener noreferrer\">Estadão</a>"
        ],
        [
          "<strong>Enter</strong> (ex-Talisman)",
          "São Paulo (SP)",
          "LegalTech IA",
          "<strong>1re licorne IA juridique d'Amérique latine (1,2 Md$)</strong> — Série B de <strong>R$ 500 M (~100 M$)</strong> en mai 2026 (Founders Fund, Sequoia). Automatise le contentieux de masse (×10 par équipe) ; clients : Nubank, Mercado Livre, Latam, Bradesco.",
          "<strong>CB Insights AI 100 2026</strong> · <a href=\"https://www.estadao.com.br/economia/negocios/startup-enter-primeiro-unicornio-ia-3-anos-desafia-oab-conheca/\" target=\"_blank\" rel=\"noopener noreferrer\">Estadão</a>"
        ],
        [
          "<strong>Unico</strong>",
          "São Paulo (SP)",
          "Biométrie & Identité IA",
          "<strong>Licorne brésilienne</strong> de vérification d'identité par vision par ordinateur. A lancé en oct. 2026 son <strong>Human Token</strong> (brevet US, déployé au Brésil, Mexique, Chine, Nigéria, Philippines et Indonésie) ; a réduit ses effectifs de <strong>25 %</strong> tout en multipliant par <strong>4</strong> la productivité de son ingénierie grâce à l'IA.",
          "<a href=\"https://www.bloomberglinea.com.br/startups/unico-transforma-selfie-em-identidade-global-aumenta-produtividade-com-ia-e-reduz-time/\" target=\"_blank\" rel=\"noopener noreferrer\">Bloomberg Línea, oct. 2026</a>"
        ],
        [
          "<strong>CloudWalk / InfinitePay</strong>",
          "São Paulo (SP)",
          "FinTech & Agents IA",
          "<strong>Licorne brésilienne</strong> : son assistant IA <strong>JIM</strong> (Pix vocal, facturation, création de site par chat) équipe <strong>6,3 millions d'entrepreneurs</strong>. CA de <strong>R$ 5,44 Md en 2025</strong> avec seulement <strong>720 salariés</strong>.",
          "<a href=\"https://www.letsmoney.com.br/noticias/infinitepay-jim-ia-criacao-sites-chat/\" target=\"_blank\" rel=\"noopener noreferrer\">Let's Money, sept. 2026</a>"
        ],
        [
          "<strong>Blip</strong>",
          "Belo Horizonte (MG)",
          "IA conversationnelle",
          "Leader brésilien des agents IA sur <strong>WhatsApp</strong> (soutenu par Warburg Pincus & SoftBank). Fait passer la résolution automatique du service client de 20 % à <strong>80–90 %</strong> chez ses grands comptes.",
          "<a href=\"https://canaltech.com.br/inteligencia-artificial/ia-ja-resolve-ate-90-dos-atendimentos-ao-consumidor-afirma-blip/\" target=\"_blank\" rel=\"noopener noreferrer\">Canaltech, juin 2026</a>"
        ],
        [
          "<strong>Solinftec</strong>",
          "Araçatuba (SP)",
          "Physical AI / Agro",
          "Leader brésilien de l'IA agricole et des robots autonomes <strong>Solix</strong> (vision par ordinateur, jusqu'à 50 h / 500 ha, >90 % d'herbicides en moins sur certaines opérations ; objectif CA > R$ 500 M).",
          "<a href=\"https://clickpetroleoegas.com.br/solinftec-leva-robos-com-ia-capazes-de-operar-por-ate-50-horas-e-cobrir-500-hectares-ao-campo-e-mira-faturamento-acima-de-r-500-milhoes-asaf04/\" target=\"_blank\" rel=\"noopener noreferrer\">CPG</a>"
        ]
      ]
    },
    "startupsRankings": {
      "headers": [
        "Acteur",
        "Ville",
        "Catégorie",
        "Levée / Distinction vérifiée (2026)",
        "Classement / Source"
      ],
      "rows": [
        [
          "<strong>Tako</strong>",
          "São Paulo (SP)",
          "RH & Paie IA",
          "Automatisation IA de la paie et du recrutement ; croissance <strong>×7</strong> et expansion vers les États-Unis. <strong>Seule autre startup brésilienne (avec Enter) dans le Top 100 mondial CB Insights AI 100 2026.</strong>",
          "<strong>CB Insights AI 100 2026</strong> · <a href=\"https://www.bloomberglinea.com.br/startups/startup-de-rh-tako-inicia-expansao-global-com-ia-para-recrutamento-e-mira-os-eua/\" target=\"_blank\" rel=\"noopener noreferrer\">Bloomberg Línea</a>"
        ],
        [
          "<strong>Luria</strong>",
          "Rio de Janeiro (RJ)",
          "IA opérationnelle B2B",
          "<strong>N° 1 du Ranking 100 Open Startups 2026 (catégorie IA)</strong> sur 46 startups classées (contrats validés avec des grands groupes) ; sélectionnée Google for Startups Accelerator 2026.",
          "<strong>100 Open Startups 2026 (#1 IA)</strong> · <a href=\"https://itforum.com.br/noticias/ia-aplicada-operacao-domina-100-open-startups-2026/\" target=\"_blank\" rel=\"noopener noreferrer\">IT Forum</a>"
        ],
        [
          "<strong>Pix Force</strong>",
          "Porto Alegre (RS)",
          "Vision par ordinateur",
          "<strong>N° 2 du Ranking 100 Open Startups 2026 (catégorie IA)</strong> : vision par ordinateur industrielle, sécurité au travail et inspection pour l'industrie lourde et l'énergie.",
          "<strong>100 Open Startups 2026 (#2 IA)</strong> · <a href=\"https://itforum.com.br/noticias/ia-aplicada-operacao-domina-100-open-startups-2026/\" target=\"_blank\" rel=\"noopener noreferrer\">IT Forum</a>"
        ],
        [
          "<strong>Decade</strong>",
          "Brésil",
          "Finance IA",
          "Gestion de patrimoine par IA ; <strong>Seed de 85 M$</strong> en août 2026 (plus grosse levée initiale d'Amérique latine).",
          "Top 4 levées IA 2026 · <a href=\"https://www.ianobrasil.com.br/investimentos/\" target=\"_blank\" rel=\"noopener noreferrer\">IA no Brasil</a>"
        ],
        [
          "<strong>Pax</strong>",
          "São Paulo (SP)",
          "Sécurité IA",
          "Plateforme IA croisant caméras et bases publiques pour enquêtes ; <strong>Seed de 40 M$</strong>.",
          "Top 8 levées IA 2026 · <a href=\"https://www.ianobrasil.com.br/investimentos/\" target=\"_blank\" rel=\"noopener noreferrer\">IA no Brasil</a>"
        ],
        [
          "<strong>Music.AI (Moises)</strong>",
          "João Pessoa (PB) / US",
          "IA Audio & Musique",
          "Fondée par des Brésiliens ; plateforme IA de séparation audio et mastering (<strong>Série A de 40 M$</strong>, >50 M d'utilisateurs mondiaux).",
          "<a href=\"https://mapaiabr.com.br/en/brazilian-ai-startups.html\" target=\"_blank\" rel=\"noopener noreferrer\">Mapa IA Brasil</a>"
        ],
        [
          "<strong>Arvo</strong>",
          "São Paulo (SP)",
          "Santé IA",
          "Audit IA des factures hospitalières et détection de fraudes pour mutuelles (<strong>Série A de R$ 106 M</strong>).",
          "<a href=\"https://mapaiabr.com.br/en/brazilian-ai-startups.html\" target=\"_blank\" rel=\"noopener noreferrer\">Mapa IA Brasil</a>"
        ],
        [
          "<strong>Lastro</strong>",
          "São Paulo (SP)",
          "Immobilier IA",
          "Assistant IA sur WhatsApp pour qualification immobilière (<strong>Série A de R$ 85 M</strong>).",
          "<a href=\"https://mapaiabr.com.br/en/brazilian-ai-startups.html\" target=\"_blank\" rel=\"noopener noreferrer\">Mapa IA Brasil</a>"
        ],
        [
          "<strong>Uncover</strong>",
          "São Paulo (SP)",
          "Marketing IA",
          "Modélisation prédictive (<em>Marketing Mix Modeling</em>) par IA (<strong>Série A de 16 M$ / R$ 80 M</strong>).",
          "<a href=\"https://mapaiabr.com.br/en/brazilian-ai-startups.html\" target=\"_blank\" rel=\"noopener noreferrer\">Mapa IA Brasil</a>"
        ],
        [
          "<strong>Gabriel</strong>",
          "Rio de Janeiro (RJ)",
          "Physical AI / Sécurité",
          "Réseau de caméras intelligentes relié à la police : expansion annoncée de <strong>5 à 40 villes</strong> (août 2026) et <strong>615 suspects inculpés à Rio sur 6 ans</strong> (chiffre annoncé par l'entreprise en oct. 2026, sans confirmation publiée par la police).",
          "<a href=\"https://oglobo.globo.com/blogs/capital/post/2026/08/cameras-da-gabriel-preparam-uma-ofensiva-geografica-de-5-para-40-cidades.ghtml\" target=\"_blank\" rel=\"noopener noreferrer\">O Globo (août 2026)</a> · <a href=\"https://diariodorio.com/seguranca/2026/10/01/cameras-da-gabriel-ajudam-no-indiciamento-de-615-suspeitos-no-rio-de-janeiro.html\" target=\"_blank\" rel=\"noopener noreferrer\">Diário do Rio (oct. 2026)</a>"
        ]
      ]
    },
    "startupsLlms": {
      "headers": [
        "Acteur",
        "Ville",
        "Catégorie",
        "Réalisation vérifiée (2026)",
        "Source / Lien"
      ],
      "rows": [
        [
          "<strong>Maritaca AI</strong>",
          "Campinas (SP)",
          "LLM souverain",
          "Référence des LLMs brésiliens : <strong>Sabiá-4</strong> et <strong>Sabiá-4 Thinking</strong> (juin 2026), <strong>inférence 100 % au Brésil (<code>br-sp</code>)</strong> et <em>Data Ocean</em> connecté à l'IBGE, au Banco Central et au TSE.",
          "<a href=\"https://www.maritaca.ai/en/\" target=\"_blank\" rel=\"noopener noreferrer\">maritaca.ai</a> · <a href=\"https://canaltech.com.br/inteligencia-artificial/ia-brasileira-lanca-modelo-poderoso-para-bater-de-frente-com-chatgpt-e-gemini/\" target=\"_blank\" rel=\"noopener noreferrer\">Canaltech</a>"
        ],
        [
          "<strong>WideLabs</strong>",
          "Porto Alegre (RS)",
          "LLM & Cloud souverain",
          "Famille <strong>Amazônia IA</strong> et cloud GPU souverain ; croissance <strong>×7 à ×10 en 2026</strong>, Série A de <strong>50 M$</strong> structurée pour scaler auprès des grandes entreprises et utilities.",
          "<a href=\"https://startups.com.br/negocios/inteligencia-artificial/com-rodada-engatilhada-widelabs-mira-clientes-privados-para-escalar-em-2027/\" target=\"_blank\" rel=\"noopener noreferrer\">Startups.com.br</a>"
        ],
        [
          "<strong>Tucano 3 (<em>Polygl0t</em>)</strong>",
          "Brésil / Univ. de Bonn (Nicholas Kluge Corrêa)",
          "LLM open-source",
          "Famille <strong>Apache 2.0</strong> de <strong>12 LLMs natifs en portugais</strong> (0.5B à 35B-A3B, variantes <em>Base, Instruct, Think</em> lancées le 16 déc. 2026 sur <em>GigaVerbo-v3</em>) : <strong>−17,5 % de tokens</strong> par rapport à Qwen 3 sur du texte portugais (et ~−4,5 % face à Qwen 3.5).",
          "<a href=\"https://hf.co/blog/Polygl0t/tucano3\" target=\"_blank\" rel=\"noopener noreferrer\">Hugging Face Blog</a> · <a href=\"https://nkluge-correa.github.io/publication/2026-12-16-tucano-trem3ndous-even-better-open-source-llms-for-portuguese\" target=\"_blank\" rel=\"noopener noreferrer\">Tucano 3</a>"
        ],
        [
          "<strong>CEIA-UFG (Projet Gaia)</strong>",
          "Goiânia (GO)",
          "Labo IA & LLM",
          "Centre académique de pointe <strong>et incubateur / rampe de lancement de startups &amp; spin-offs IA</strong> dirigé par le <strong>Prof. Anderson Soares</strong> : modèles souverains <strong>Gaia</strong>, <strong>&gt; 100 projets IA</strong> avec l'industrie et 1re licence en IA du Brésil.",
          "<a href=\"https://jornal.ufg.br/n/119862-ufg-cria-a-primeira-graduacao-em-inteligencia-artificial-do-pais\" target=\"_blank\" rel=\"noopener noreferrer\">Jornal UFG</a>"
        ],
        [
          "<strong>Magie</strong>",
          "São Paulo (SP)",
          "Agent financier WhatsApp",
          "Agent financier personnel IA sur WhatsApp (Pix, gestion bancaire) : <strong>>1 M d'utilisateurs</strong> (août 2026, objectif 10 M), partenariat <strong>Banco BV</strong>, 5 M$ levés en janv. 2026.",
          "<a href=\"https://www.letsmoney.com.br/noticias/magie-1-milhao-usuarios-projeta-10-milhoes/\" target=\"_blank\" rel=\"noopener noreferrer\">Let's Money</a>"
        ],
        [
          "<strong>Tucano (<code>tucano.sh</code>)</strong>",
          "Brésil",
          "Agent personnel open-source",
          "<strong>Équipe d'agents personnels IA open-source de type Grok Bot</strong> (Mac/Linux/Windows ou cloud au Brésil, connecté à WhatsApp, multi-modèles) : <strong>★ 608 GitHub</strong> (v0.9.1, 26 déc. 2026).",
          "<a href=\"https://tucano.sh/\" target=\"_blank\" rel=\"noopener noreferrer\">tucano.sh</a> · <a href=\"https://github.com/eduwxyz/tucano/releases\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub</a>"
        ]
      ]
    },
    "startupsImpact": {
      "headers": [
        "Acteur",
        "Ce qu'il fait",
        "Impact concret sur l'IA au Brésil",
        "Source"
      ],
      "rows": [
        [
          "<strong>Tractian</strong>",
          "Capteurs + IA industrielle.",
          "<strong>1,4 Md$</strong> (22 % de tout le VC IA brésilien depuis 2022) : prouve que le Brésil <strong>exporte de la Physical AI de rang mondial</strong> (Tesla, Amazon, Embraer) sur sa propre infra GPU.",
          "<a href=\"https://www.estadao.com.br/economia/negocios/startup-tractian-maiores-unicornios-brasileiros-uso-ia/\" target=\"_blank\" rel=\"noopener noreferrer\">Estadão</a>"
        ],
        [
          "<strong>Enter</strong>",
          "IA juridique (contentieux de masse).",
          "<strong>1,2 Md$</strong> en 3 ans, <strong>CB Insights AI 100 2026</strong> : son CEO illustre un gain d'échelle de l'ordre de <strong>×10</strong> (de 10 à 100 dossiers), au point d'ouvrir un contentieux avec l'Ordre des avocats (<strong>OAB</strong>).",
          "<a href=\"https://www.poder360.com.br/poder-justica/unicornio-brasileiro-usa-ia-para-lidar-com-avalanche-de-acoes-na-justica/\" target=\"_blank\" rel=\"noopener noreferrer\">Poder360</a>"
        ],
        [
          "<strong>CloudWalk / InfinitePay</strong>",
          "Assistant IA <strong>JIM</strong>.",
          "Équipe <strong>6,3 millions d'entrepreneurs</strong> (Pix vocal, création de site par chat) et génère <strong>R$ 5,44 Md de CA avec 720 salariés</strong>, vitrine de l'effet de levier agentique.",
          "<a href=\"https://www.letsmoney.com.br/noticias/infinitepay-jim-ia-criacao-sites-chat/\" target=\"_blank\" rel=\"noopener noreferrer\">Let's Money</a>"
        ],
        [
          "<strong>Unico</strong>",
          "Biométrie IA & <em>Human Token</em>.",
          "Transforme la vérification faciale brésilienne en infrastructure d'identité mondiale tout en réorganisant ses opérations (−25 % d'effectifs) grâce à ses gains de productivité IA.",
          "<a href=\"https://www.bloomberglinea.com.br/startups/unico-transforma-selfie-em-identidade-global-aumenta-produtividade-com-ia-e-reduz-time/\" target=\"_blank\" rel=\"noopener noreferrer\">Bloomberg Línea</a>"
        ],
        [
          "<strong>Blip</strong>",
          "Plateforme conversationnelle WhatsApp.",
          "Fait passer la résolution automatique du service client de 20 % à <strong>80–90 %</strong> sur le canal dominant du pays.",
          "<a href=\"https://canaltech.com.br/inteligencia-artificial/ia-ja-resolve-ate-90-dos-atendimentos-ao-consumidor-afirma-blip/\" target=\"_blank\" rel=\"noopener noreferrer\">Canaltech</a>"
        ],
        [
          "<strong>Maritaca AI, WideLabs & Tucano 3</strong>",
          "LLMs brésiliens (Sabiá-4, Amazônia IA, Tucano 3).",
          "Bâtissent la <strong>souveraineté linguistique et l'inférence 100 % Brésil</strong> (<code>br-sp</code>), <strong>−17,5 % de tokens</strong> face à Qwen 3 en portugais en open-source Apache 2.0.",
          "<a href=\"https://www.maritaca.ai/en/blog/inferencia-no-brasil/\" target=\"_blank\" rel=\"noopener noreferrer\">Maritaca</a> · <a href=\"https://nkluge-correa.github.io/publication/2026-12-16-tucano-trem3ndous-even-better-open-source-llms-for-portuguese\" target=\"_blank\" rel=\"noopener noreferrer\">Tucano 3</a>"
        ],
        [
          "<strong>Tako, Luria & Pix Force</strong>",
          "Lauréats CB Insights AI 100 & 100 Open Startups 2026.",
          "Montrent la maturité B2B : IA RH exportée vers les US (<strong>Tako</strong>, ×7) et contrats industriels/opérationnels validés au Brésil (<strong>Luria</strong> #1, <strong>Pix Force</strong> #2).",
          "<a href=\"https://iamonitornews.com.br/noticia/startups-brasileiras-de-ia-entre-as-100-mais-promissoras-do-mundo\" target=\"_blank\" rel=\"noopener noreferrer\">IA MonitorNews</a> · <a href=\"https://itforum.com.br/noticias/ia-aplicada-operacao-domina-100-open-startups-2026/\" target=\"_blank\" rel=\"noopener noreferrer\">IT Forum</a>"
        ],
        [
          "<strong>Solinftec & Gabriel</strong>",
          "Physical AI (champs & villes).",
          "Robots agricoles autonomes <strong>Solix</strong> (500 ha, >90 % d'herbicides en moins) et caméras IA de <strong>Gabriel</strong> (5 → 40 villes ; 615 suspects inculpés à Rio sur 6 ans selon l'entreprise).",
          "<a href=\"https://clickpetroleoegas.com.br/solinftec-leva-robos-com-ia-capazes-de-operar-por-ate-50-horas-e-cobrir-500-hectares-ao-campo-e-mira-faturamento-acima-de-r-500-milhoes-asaf04/\" target=\"_blank\" rel=\"noopener noreferrer\">CPG</a> · <a href=\"https://oglobo.globo.com/blogs/capital/post/2026/08/cameras-da-gabriel-preparam-uma-ofensiva-geografica-de-5-para-40-cidades.ghtml\" target=\"_blank\" rel=\"noopener noreferrer\">O Globo</a> · <a href=\"https://diariodorio.com/seguranca/2026/10/01/cameras-da-gabriel-ajudam-no-indiciamento-de-615-suspeitos-no-rio-de-janeiro.html\" target=\"_blank\" rel=\"noopener noreferrer\">Diário do Rio</a>"
        ],
        [
          "<strong>Magie & Tucano (<code>tucano.sh</code>)</strong>",
          "Agents personnels IA sur WhatsApp.",
          "<strong>Magie</strong> démocratise le Pix par IA (>1 M d'utilisateurs) ; <strong>Tucano</strong> prouve qu'un projet open-source brésilien d'agents autonomes fédère une communauté active (<strong>★ 608 GitHub</strong>, v0.9.1).",
          "<a href=\"https://www.letsmoney.com.br/noticias/magie-1-milhao-usuarios-projeta-10-milhoes/\" target=\"_blank\" rel=\"noopener noreferrer\">Let's Money</a> · <a href=\"https://tucano.sh/\" target=\"_blank\" rel=\"noopener noreferrer\">tucano.sh</a>"
        ]
      ]
    },
    "legislation": {
      "headers": [
        "Dimension",
        "Brésil (*Marco Legal* — PL 2338/2023)",
        "Europe (*EU AI Act* — Règlement 2024/1689)",
        "États-Unis (dérégulation fédérale + États)"
      ],
      "rows": [
        [
          "<strong>Statut (fin déc. 2026)</strong>",
          "Approuvé au Sénat le 10 déc. 2024 en vote symbolique avec <strong>4 votes contraires enregistrés</strong> (<a href=\"https://www12.senado.leg.br/noticias/materias/2024/12/10/senado-aprova-regulamentacao-da-inteligencia-artificial-texto-vai-a-camara\" target=\"_blank\" rel=\"noopener noreferrer\">Agência Senado</a>) ; <strong>urgence votée à la Chambre par 298 voix contre 154</strong> en déc. 2026, vote final reporté à <strong>février 2027</strong> (<a href=\"https://www.camara.leg.br/proposicoesWeb/fichadetramitacao/?idProposicao=2665839\" target=\"_blank\" rel=\"noopener noreferrer\">Câmara dos Deputados</a> ; <a href=\"https://cientistasdigitais.com/inteligencia-artificial/pl-2338-camara-marco-legal-ia/\" target=\"_blank\" rel=\"noopener noreferrer\">Cientistas Digitais</a>).",
          "<strong>En vigueur</strong>, entrée en application progressive de 2024 à 2026–2027 (<a href=\"https://tomoriq.com/en/generative-ai-regulation-eu-us-japan/\" target=\"_blank\" rel=\"noopener noreferrer\">TOMORIQ, déc. 2026</a>).",
          "<strong>Aucune loi fédérale globale sur l'IA</strong>. Un décret exécutif de déc. 2025 charge le gouvernement fédéral de contester les lois d'États (Californie, Colorado) jugées trop restrictives (<a href=\"https://tomoriq.com/en/generative-ai-regulation-eu-us-japan/\" target=\"_blank\" rel=\"noopener noreferrer\">TOMORIQ</a>)."
        ],
        [
          "<strong>Philosophie</strong>",
          "<strong>Hybride</strong> : s'inspire de l'approche par risques de l'EU AI Act (risque excessif / haut risque), mais tente de préserver l'innovation via des <em>sandboxes</em> et une gouvernance coordonnée autour de l'<strong>ANPD</strong> (Système SIA).",
          "<strong>Régulation ex-ante contraignante</strong> fondée sur les droits fondamentaux, interdictions strictes et conformité lourde avant mise sur le marché.",
          "<strong>Innovation d'abord, contentieux ex-post</strong> : responsabilité traitée par les tribunaux, la FTC et le droit d'auteur, plus des lois sectorielles d'États."
        ],
        [
          "<strong>Action concrète aujourd'hui</strong>",
          "Sans attendre le vote final, l'<strong>ANPD</strong> pilote déjà un <em>Sandbox IA</em> (rapport publié le 23 déc. 2026) et protège les mineurs ; le <strong>CADE</strong> a ordonné par mesure préventive (confirmée par le Tribunal) de rétablir l'accès des agents IA rivaux sur WhatsApp et ouvert un processus administratif le 11 déc. 2026 (procédure en cours, contestée par Meta).",
          "Mise en conformité des modèles généraux (GPAI) et déploiement de l'AI Office européen.",
          "Course à la dérégulation pour garder l'avance technologique face à la Chine, doublée de contrôles d'exportation de puces IA."
        ]
      ]
    },
    "summary": {
      "headers": [
        "Épisode",
        "Thème central dans la Silicon Valley",
        "Miroir Brésil (fin 2026) — Convergence ou écart majeur"
      ],
      "rows": [
        [
          "<strong>INSIDERS #1</strong>",
          "San Francisco, origines militaires, agents autonomes, emplois juniors et débat p(doom)",
          "<strong>Grand écart d'usage vs d'échelle</strong> : un archipel multipolaire (SP, Rio, Campinas, Recife, Goiânia…) loin du capital de SF (R$ 3,27 Md vs 285,9 Md$ US), mais l'un des pays les plus rapides sur l'adoption quotidienne (ChatGPT n° 1, Nubank + Pix, WhatsApp, lancement prioritaire de <strong>Meta Muse</strong>)."
        ],
        [
          "<strong>INSIDERS #2</strong>",
          "Bulle GPU, financement circulaire, Neo-Clouds, crise du compute à Stanford et capitalisme US",
          "<strong>Même soif de calcul, autre équation</strong> : face aux 790 Md$ de CapEx des 5 hyperscalers US en 2026, le Brésil ne finance pas de modèles géants mais attire des data centers en énergie renouvelable (Pecém/Fortaleza, SP), tout en risquant 15 Md$ de projets à cause des retards fiscaux du <strong>ReData</strong>."
        ],
        [
          "<strong>INSIDERS #3</strong>",
          "Basculement politique de la Tech, PayPal Mafia, Defense Tech, antitrust FTC et embargos puces",
          "<strong>Souveraineté prise en étau vue depuis Brasília</strong> : pas de clan techno-conservateur au pouvoir, mais un bras de fer concret avec les Big Tech (<strong>CADE contre Meta</strong> qui maintient les agents IA tiers sur WhatsApp au Brésil, Starlink en Amazonie) et un numéro d'équilibriste entre Washington et Pékin sur les puces."
        ],
        [
          "<strong>INSIDERS #4</strong>",
          "Y Combinator, Hacker Houses, robotique humanoïde, World Models et valorisations géantes",
          "<strong>Coworkings corporate et robotique aux champs</strong> : Cubo Itaú (<em>AI Native Founders</em>) et Latitud remplacent les Hacker Houses et YC (47 startups brésiliennes à YC) ; la <em>Physical AI</em> est déjà rentable dans l'industrie (<strong>Tractian</strong>, 1,4 Md$) et l'agro (tracteurs autonomes, drones) plutôt qu'en humanoïdes."
        ],
        [
          "<strong>INSIDERS #5</strong>",
          "Alignement profond, sycophantie, < 2 % du compute pour la sûreté, audits publics et long-termisme",
          "<strong>Gouvernance juridique concrète plutôt que p(doom)</strong> : vu de Brasília, le débat porte sur les fraudes, la protection des mineurs, le <em>Sandbox</em> de l'<strong>ANPD</strong> et le <strong>PL 2338/2023</strong> (comparé en direct à l'EU AI Act et à la dérégulation américaine)."
        ],
        [
          "<strong>INSIDERS #6</strong>",
          "Assistants vocaux, rythme 996, universités (Stanford), solopreneuriat augmenté et neutralité tech",
          "<strong>Terrain idéal pour les agents vocaux WhatsApp, contre-pied sur le travail et universités pionnières</strong> : lancement de <strong>Meta Muse</strong> en voix portugaise (déc. 2026), essor de <strong>Zapia</strong> et <strong>Magie</strong>, universités en pointe (<strong>UFG/CEIA du Prof. Anderson Soares</strong>, USP, Unicamp, CIn-UFPE), et fin de la semaine 6×1 à l'opposé du 996 californien."
        ]
      ]
    }
  },
  "scopeNote": "Périmètre vérifié (4 classements officiels 2026 : CB Insights AI 100, Ranking 100 Open Startups catégorie IA, Mapa IA Brasil / MSW Capital, IA no Brasil). Zapia (>8 M d'utilisateurs, 19,3 M$ levés, saisine du CADE contre Meta) est un acteur régional uruguayen très actif au Brésil — cité dans les usages WhatsApp (INSIDERS #1 & #3) mais séparé des startups 100 % brésiliennes.",
  "episodes": [
    {
      "id": 1,
      "title": "On a enquêté au cœur de la Silicon Valley !",
      "theses": [
        {
          "num": 1,
          "title": "San Francisco, épicentre mondial irremplaçable",
          "svHtml": "San Francisco concentre une densité sans équivalent mondial de capitaux, de chercheurs et de fondateurs.",
          "statusKey": "different",
          "statusLabel": "Différent",
          "brHtml": "Le Brésil fonctionne en <strong>réseau multipolaire</strong> : São Paulo concentre le capital et les sièges (68 startups sur les 189 localisées du <a href=\"https://mapaiabr.com.br/en/brazilian-ai-startups.html\" target=\"_blank\" rel=\"noopener noreferrer\">Mapa IA Brasil</a>, 282 au total), Rio de Janeiro suit avec 22 startups, Campinas porte la recherche LLM (<em>Maritaca AI</em>), Recife inaugure l'<strong>INIA</strong> (R$ 120,65 M) avec Porto Digital, et Goiânia forme des promotions entières de bacheliers en IA au CEIA-UFG. Sur le plan financier, l'écart reste abyssal : les <strong>R$ 3,27 milliards</strong> (~550–600 M$) levés en 2026 par les startups IA brésiliennes représentent un record national, mais moins d'1 % du VC IA américain. Pourtant, côté usages, le pays figure parmi les marchés les plus réactifs du monde (<a href=\"https://www.portalaquivale.com.br/chatgpt-termina-2026-no-topo-dos-aplicativos-mais-baixados-no-brasil\" target=\"_blank\" rel=\"noopener noreferrer\">ChatGPT n° 1 des téléchargements en 2026</a>)."
        },
        {
          "num": 2,
          "title": "L'État américain a bâti la Silicon Valley",
          "svHtml": "La Silicon Valley est née des commandes militaires américaines (DARPA, NASA).",
          "statusKey": "exists",
          "statusLabel": "Existe aussi, par des canaux civils",
          "brHtml": "Au Brésil, l'État a structuré l'écosystème numérique non par le Pentagone mais par des infrastructures publiques civiles (<strong>Pix</strong> du Banco Central, Open Finance) et les banques publiques (<strong>BNDES</strong>, <strong>Finep</strong>), qui financent aujourd'hui les <strong>R$ 23 milliards du PBIA</strong> et le nouvel <strong>INIA</strong> à Recife."
        },
        {
          "num": 3,
          "title": "Passage aux agents autonomes (*Agentic Workflows*)",
          "svHtml": "L'IA quitte le simple chatbot pour devenir des agents qui exécutent des tâches complètes.",
          "statusKey": "different",
          "statusLabel": "En avance sur l'usage grand public et WhatsApp",
          "brHtml": "Le Brésil est un laboratoire mondial des agents du quotidien. En décembre 2026, <strong>Nubank</strong> a ouvert l'accès des comptes aux agents IA (ChatGPT, Claude) pour préparer des paiements <strong>Pix</strong> (<a href=\"https://tecnoblog.net/noticias/nubank-libera-chatgpt-claude-e-outros-agentes-de-ia-direto-na-conta/\" target=\"_blank\" rel=\"noopener noreferrer\">Tecnoblog</a>). Sur <strong>WhatsApp</strong> — véritable système d'exploitation du pays —, le Brésil a été choisi parmi les tout premiers marchés mondiaux pour le lancement de <strong>Meta Muse</strong> le 3 décembre 2026 (<a href=\"https://about.fb.com/br/news/2026/12/muse-o-agente-pessoal-de-ia-da-meta-chega-ao-brasil/\" target=\"_blank\" rel=\"noopener noreferrer\">Meta Brasil</a>), aux côtés d'agents indépendants comme <strong>Zapia</strong> (14,3 M$ levés en 2025–2026), <strong>Magie</strong> (agent financier Pix sur WhatsApp) et <strong>WhatsApp Business AI</strong> pour les PME."
        },
        {
          "num": 4,
          "title": "Menace sur le travail intellectuel junior",
          "svHtml": "L'automatisation fragilise les postes juniors en droit, conseil et code.",
          "statusKey": "different",
          "statusLabel": "Vrai, mais doublé d'une opportunité d'arbitrage",
          "brHtml": "Le phénomène frappe déjà le droit de masse — où la licorne pauliste <strong>Enter</strong> (valorisée 1,2 Md$) automatise des centaines de milliers de dossiers contentieux, provoquant un bras de fer avec l'OAB (<a href=\"https://www.estadao.com.br/economia/negocios/startup-enter-primeiro-unicornio-ia-3-anos-desafia-oab-conheca/\" target=\"_blank\" rel=\"noopener noreferrer\">Estadão</a>). En parallèle, les ingénieurs brésiliens maîtrisant les agents IA bénéficient d'une forte demande en télétravail payé en dollars par des entreprises nord-américaines sur le même fuseau horaire (<a href=\"https://tecflow.com.br/2026/07/06/vagas-home-office-internacional-tecnologia-trabalho-remoto-empresas-estrangeiras/\" target=\"_blank\" rel=\"noopener noreferrer\">Tecflow</a>)."
        },
        {
          "num": 5,
          "title": "Fracture p(doom) entre « Doomers » et « e/acc »",
          "svHtml": "Guerre idéologique entre catastrophistes (<em>Doomers</em>) et accélérationnistes (<em>e/acc</em>).",
          "statusKey": "different",
          "statusLabel": "Quasi inexistant",
          "brHtml": "Le débat brésilien est résolument pragmatique : comment réduire le « custo Brasil », automatiser le service client sur WhatsApp, former des ingénieurs et éviter les fraudes Pix, plutôt que de débattre d'une extinction existentielle."
        }
      ],
      "business": [
        "Agents IA verticaux branchés sur <strong>WhatsApp + Pix</strong> (commerce, santé, immobilier comme <strong>Lastro</strong>, finance comme <strong>Magie</strong>).",
        "Conformité et automatisation de la complexité fiscale et juridique brésilienne (<strong>Enter</strong>, <strong>NeuralMind</strong>)."
      ],
      "bonusTitle": "Bonus législation (regard d'un Français au Brésil — INSIDERS #1)",
      "bonusItems": [
        "Alors que INSIDERS #1 n'aborde pas le droit, le terrain brésilien rappelle déjà une différence majeure : la vitesse d'adoption des agents financiers sur Pix et WhatsApp force la <strong>Banque centrale</strong>, l'<strong>ANPD</strong> et le <strong>CADE</strong> à encadrer les usages en temps réel, là où l'Europe a d'abord verrouillé le cadre ex-ante (<em>EU AI Act</em>) et où les États-Unis laissent les acteurs déployer sans loi fédérale."
      ]
    },
    {
      "id": 2,
      "title": "La bulle de l'IA va-t-elle exploser ?",
      "theses": [
        {
          "num": 1,
          "title": "Une « bulle d'infrastructure nécessaire »",
          "svHtml": "Des centaines de milliards investis en GPU et data centers, dont l'infrastructure survivra même en cas de correction.",
          "statusKey": "different",
          "statusLabel": "Autre moteur, atout énergétique majeur",
          "brHtml": "Un consensus FactSet (Jefferies / Al Jazeera, déc. 2026) estime à ~790 Md$ le CapEx 2026 des 5 principaux hyperscalers US. Le Brésil joue une carte complémentaire : une matrice électrique très majoritairement renouvelable (hydraulique, éolien, solaire) qui attire des méga-projets de data centers — <strong>Ascenty</strong> (1,2 Md$), une étude <strong>FGV commandée par Scala</strong> (jusqu'à R$ 25 Md et 37 200 emplois mobilisables pour 100 MW), et le complexe hyperscale de la <strong>ZPE du Pecém</strong> près de Fortaleza (câbles sous-marins vers l'Europe et les États-Unis + projet ByteDance/Voltalia de <strong>R$ 181,7 Md</strong> avalisé en décembre 2026, <a href=\"https://movimentoeconomico.com.br/economia/portos/2026/12/23/data-center-de-r-1817-bi-e-amonia-verde-de-r-55-bi-ganham-aval-na-zpe-do-pecem/\" target=\"_blank\" rel=\"noopener noreferrer\">Movimento Econômico</a>)."
        },
        {
          "num": 2,
          "title": "Le piège du financement circulaire et des Neo-Clouds",
          "svHtml": "Les hyperscalers investissent dans les labs IA qui leur rachètent du cloud GPU.",
          "statusKey": "different",
          "statusLabel": "Subi plutôt que pratiqué",
          "brHtml": "Les startups IA brésiliennes ne bénéficient pas de crédits GPU circulaires à milliards : elles paient leurs jetons et GPU en dollars alors que leurs clients paient en reais. D'où la montée d'offres d'inférence locale souveraine comme <strong>Maritaca AI (<code>br-sp</code>)</strong> et <strong>WideLabs</strong>, ainsi que de couches d'optimisation de coûts (ex. <strong>ASALYS</strong>)."
        },
        {
          "num": 3,
          "title": "Découplage entre revenus actuels et CapEx",
          "svHtml": "Des valorisations géantes déconnectées de la rentabilité immédiate.",
          "statusKey": "different",
          "statusLabel": "Discipline financière beaucoup plus stricte",
          "brHtml": "Avec des taux d'intérêt élevés et des fonds VC locaux prudents (Kaszek, Monashees, Canary), les startups IA brésiliennes doivent prouver un ROI rapide. Les deux plus grosses valorisations du pays — <strong>Tractian</strong> (1,4 Md$, maintenance industrielle) et <strong>Enter</strong> (1,2 Md$, contentieux) — vendent des économies mesurables dès le premier trimestre."
        },
        {
          "num": 4,
          "title": "Crise du Compute universitaire à Stanford",
          "svHtml": "Même Stanford peine à rivaliser en GPU avec les laboratoires privés.",
          "statusKey": "exists",
          "statusLabel": "Même contrainte, compensée par l'investissement public",
          "brHtml": "Les universités brésiliennes sont encore plus contraintes en calcul, mais réagissent : l'<strong>Unicamp</strong> a inauguré le supercalculateur IA <strong>Abaporu</strong> fin 2025, et le <strong>PBIA</strong> prévoit un supercalculateur national (toutefois reporté vers 2028 selon la ministre du MCTI, <a href=\"https://c-level.folha.uol.com.br/infraestrutura/2026/12/inauguracao-de-supercomputador-pelo-governo-pode-ficar-para-2028-diz-ministra.shtml\" target=\"_blank\" rel=\"noopener noreferrer\">Folha, 21 déc. 2026</a>)."
        },
        {
          "num": 5,
          "title": "Le Pari de Pascal et l'écart culturel US-Europe",
          "svHtml": "L'Amérique mise tout sur l'IA par peur de rater la révolution, tandis que l'Europe hésite.",
          "statusKey": "different",
          "statusLabel": "Entre les deux",
          "brHtml": "Le secteur privé brésilien adopte l'IA à vitesse américaine (notamment les banques, l'agro et le retail), mais l'investissement public et la fiscalité avancent à vitesse lente : <strong>Reuters (18 déc. 2026, citant la Brasscom)</strong> alerte que les retards autour du régime fiscal <strong>ReData</strong> mettent en péril jusqu'à <strong>15 milliards de dollars</strong> d'investissements data centers au Brésil (~5 Md$ déjà perdus et 10 Md$ encore à risque)."
        }
      ],
      "business": [
        "Data centers IA alimentés en énergie verte (Nordeste et Sudeste) dès que le cadre fiscal ReData sera stabilisé.",
        "Modèles souverains et <em>SLMs</em> peu coûteux en portugais (<strong>Maritaca AI</strong>, <strong>WideLabs</strong>, <strong>Tucano 3</strong>)."
      ],
      "bonusTitle": "Bonus législation (regard d'un Français au Brésil — INSIDERS #2)",
      "bonusItems": [
        "Vu de Brasília, la bataille de l'infrastructure IA est avant tout <strong>fiscale et douanière</strong> : sans régime d'exonération pérenne sur l'importation de GPU (ReData), le Brésil perd son avantage électrique face au Chili, à l'Europe (InvestAI) et aux États-Unis."
      ]
    },
    {
      "id": 3,
      "title": "Trump, Musk, Thiel… la Tech prend le pouvoir ?",
      "theses": [
        {
          "num": 1,
          "title": "Basculement vers le techno-conservatisme",
          "svHtml": "Rapprochement historique entre les dirigeants de la Tech californienne et la Maison-Blanche.",
          "statusKey": "different",
          "statusLabel": "Configuration politique inverse",
          "brHtml": "À Brasília, l'exécutif, le pouvoir judiciaire (STF) et les régulateurs (<strong>ANPD</strong>, <strong>CADE</strong>) entretiennent un rapport souvent tendu avec les Big Tech américaines (X, Meta), sur fond de défense de la souveraineté numérique et de régulation des plateformes."
        },
        {
          "num": 2,
          "title": "La PayPal Mafia au cœur du pouvoir exécutif",
          "svHtml": "Un réseau soudé d'anciens de PayPal occupe les postes clés autour du pouvoir américain.",
          "statusKey": "different",
          "statusLabel": "Pas de « Mafia Tech » au gouvernement",
          "brHtml": "Les fondateurs brésiliens (Nubank, iFood, Loft, Tractian) influencent le débat économique via des associations professionnelles, mais restent loin des leviers exécutifs de Brasília."
        },
        {
          "num": 3,
          "title": "Réinvention du complexe militaro-industriel (*Defense Tech*)",
          "svHtml": "Anduril et Palantir redessinent la défense américaine par l'IA.",
          "statusKey": "different",
          "statusLabel": "Souvent civil ou dual, autour d'Embraer et de l'ITA",
          "brHtml": "Pas d'équivalent d'Anduril à plusieurs milliards, mais une montée ciblée autour de la surveillance territoriale, de l'Amazonie et des drones : <strong>Embraer</strong> a remporté le Prix Finep d'Innovation en décembre 2026 pour un système national de détection de drones (<a href=\"https://noticias.r7.com/prisma/luiz-fara-monteiro/embraer-vence-premio-finep-de-inovacao-com-projeto-de-tecnologia-nacional-para-deteccao-de-drones-21122026/\" target=\"_blank\" rel=\"noopener noreferrer\">R7</a>), tandis que <strong>Starlink</strong> a dû signer un accord inédit avec le Ministère public fédéral pour bloquer l'usage illégal de ses antennes par les orpailleurs en Amazonie (<a href=\"https://g1.globo.com/am/amazonas/noticia/2025/06/28/mpf-firma-acordo-inedito-com-starlink-para-impedir-uso-da-internet-por-garimpeiros-ilegais-na-amazonia.ghtml\" target=\"_blank\" rel=\"noopener noreferrer\">G1</a>)."
        },
        {
          "num": 4,
          "title": "Révolte contre l'antitrust et défense de l'Open Source",
          "svHtml": "Les géants tech américains attaquent la FTC pour libérer les fusions et l'IA.",
          "statusKey": "different",
          "statusLabel": "L'antitrust brésilien protège activement l'écosystème IA",
          "brHtml": "Exemple spectaculaire en décembre 2026 : quand <strong>Meta</strong> a interdit aux agents personnels IA rivaux (comme <strong>Instinct</strong> ou <strong>Twin</strong>) d'utiliser l'API WhatsApp Business dans le monde pour favoriser son propre agent <strong>Muse</strong>, le <strong>CADE</strong> a ordonné par mesure préventive (confirmée par le Tribunal) de rétablir l'accès et ouvert le 11 déc. 2026 un <strong>processus administratif</strong> contre Meta (procédure en cours, contestée par Meta) (<a href=\"https://www.gov.br/cade/pt-br/assuntos/noticias/cade-instaura-processo-administrativo-contra-a-meta-por-restricoes-a-oferta-de-servicos-de-inteligencia-artificial-no-whatsapp\" target=\"_blank\" rel=\"noopener noreferrer\">CADE</a> ; <a href=\"https://www.uol.com.br/tilt/noticias/redacao/2026/12/11/whatsapp-restringe-agentes-de-ia-de-terceiros-enquanto-meta-expande-o-muse.ghtm\" target=\"_blank\" rel=\"noopener noreferrer\">UOL Tilt, 11 déc. 2026</a>)."
        },
        {
          "num": 5,
          "title": "L'e/acc comme doctrine d'action politique (et guerre des puces)",
          "svHtml": "Embargos sur les semi-conducteurs pour maintenir l'hégémonie américaine face à la Chine.",
          "statusKey": "different",
          "statusLabel": "Pris en étau entre Washington et Pékin",
          "brHtml": "Les restrictions américaines sur les exportations de puces IA menacent directement les projets de data centers au Brésil (notamment celui de ByteDance/TikTok au Ceará, <a href=\"https://www.cnnbrasil.com.br/economia/money/inteligencia-artificial/como-o-brasil-pode-ser-afetado-pela-proibicao-de-exportacoes-de-chips-de-ia-pelos-eua/\" target=\"_blank\" rel=\"noopener noreferrer\">CNN Brasil, 22 déc. 2026</a>). En parallèle, Brasília cherche à rejoindre des initiatives internationales sur l'IA avec la Chine sans rompre avec Washington (<a href=\"https://www.cnnbrasil.com.br/economia/brasil-corre-para-aprovar-regras-de-ia-e-entrar-em-organizacao-da-china-sem-romper-com-os-eua-entenda-o-que-esta-em-jogo/\" target=\"_blank\" rel=\"noopener noreferrer\">CNN Brasil, 19 déc. 2026</a>)."
        }
      ],
      "business": [],
      "bonusTitle": "Enjeux loi, gouvernance & éthique (INSIDERS #3)",
      "bonusItems": [
        "C'est ici que le <strong>regard d'un Français vivant à Brasília</strong> prend tout son sens : le Brésil partage avec l'Europe la volonté d'utiliser le droit de la concurrence (CADE ≈ Commission européenne) pour empêcher un monopole d'accès aux agents IA sur WhatsApp, mais sans disposer de la taille de marché de l'UE ni de l'industrie de semi-conducteurs américaine."
      ]
    },
    {
      "id": 4,
      "title": "La Silicon Valley, la fabrique des géants de demain !",
      "theses": [
        {
          "num": 1,
          "title": "Y Combinator comme matrice de l'IA mondiale",
          "svHtml": "YC standardise la création de startups IA à vitesse industrielle.",
          "statusKey": "different",
          "statusLabel": "Latitud en relais local + 47 startups à YC",
          "brHtml": "L'équivalent régional le plus crédible est <strong>Latitud</strong> (São Paulo, 158 startups en portefeuille ayant levé 1 Md$ au total tous investisseurs confondus), complété par <strong>Cubo Itaú</strong> (programme <em>AI Native Founders</em>, 21→30 startups fin 2026), <strong>ACE Startups</strong>, <strong>BNDES Garagem</strong> et <strong>Google for Startups Campus</strong>. En parallèle, <strong>47 startups brésiliennes</strong> ont intégré Y Combinator (<a href=\"https://www.roundfunded.com/en/yc-startups/country/brazil\" target=\"_blank\" rel=\"noopener noreferrer\">Round Funded</a>) : la passerelle existe, mais reste sélective."
        },
        {
          "num": 2,
          "title": "La culture d'immersion des Hacker Houses",
          "svHtml": "Jeunes fondateurs vivant et codant ensemble 7j/7.",
          "statusKey": "different",
          "statusLabel": "Culture de hubs corporate plutôt que Hacker Houses",
          "brHtml": "Les lieux phares (<strong>Cubo Itaú</strong>, <strong>Inovabra Habitat</strong>, <strong>Porto Digital</strong>, <strong>ACATE</strong>) sont ouverts, professionnels et orientés business B2B avec les grandes entreprises, loin de l'ascétisme des Hacker Houses californiennes."
        },
        {
          "num": 3,
          "title": "Robotique humanoïde vs Paradoxe de Moravec",
          "svHtml": "Course aux robots humanoïdes domestiques et industriels (Figure, Optimus).",
          "statusKey": "different",
          "statusLabel": "La Physical AI est déjà rentable dans l'agro et l'industrie",
          "brHtml": "Le Brésil ne court pas après les humanoïdes de salon, mais déploie de la <strong>Physical AI</strong> sur ses points forts économiques : <strong>Tractian</strong> (1,4 Md$, capteurs et IA industrielle), <strong>Vega Robotics</strong> (vision usine à Campinas), <strong>Speedbird</strong> (drones de livraison), <strong>Automni</strong> (robots d'entrepôt), <strong>TideWise</strong> (navires autonomes à Rio), et surtout l'<strong>agro-industrie</strong> — tracteurs 100 % autonomes dans la canne à sucre (<a href=\"https://valorinternational.globo.com/agribusiness/news/2026/03/31/fully-autonomous-tractors-debut-in-brazils-sugarcane-industry.ghtml\" target=\"_blank\" rel=\"noopener noreferrer\">Valor International, mars 2026</a>), robots dans le coton et pesée 3D du bétail (<strong>Olho do Dono</strong>)."
        },
        {
          "num": 4,
          "title": "L'impasse du tout-langage et les World Models",
          "svHtml": "Les chercheurs estiment que les LLM seuls ne suffiront pas et investissent dans les <em>World Models</em>.",
          "statusKey": "different",
          "statusLabel": "Spécialisation verticale plutôt que course aux World Models",
          "brHtml": "Les chercheurs brésiliens se concentrent sur des modèles adaptés aux données locales (portugais, droit, agro, santé, voix) — comme <strong>Maritaca AI</strong> (<em>Sabiá-4 Thinking</em> + <em>Data Ocean</em>), <strong>NeoSpace</strong> (<em>Large Data Models</em> bancaires) et <strong>Lero</strong> (voix IA brésilienne)."
        },
        {
          "num": 5,
          "title": "Enfermement financier dans les LLM",
          "svHtml": "Des dizaines de milliards bloqués dans des modèles de frontière difficiles à rentabiliser.",
          "statusKey": "different",
          "statusLabel": "Pragmatisme applicatif",
          "brHtml": "Faute de milliards à brûler, 94 % du capital IA brésilien va à des entreprises <strong>AI-native applicatives</strong> (<a href=\"https://corporisbrasil.com.br/empresas-de-ia-nativas-levam-94-do-capital-no-brasil/\" target=\"_blank\" rel=\"noopener noreferrer\">Corporis Brasil</a>) qui résolvent des problèmes concrets (audit santé avec <strong>Arvo</strong>, juridique avec <strong>Enter</strong>, marketing avec <strong>Uncover</strong>, sécurité avec <strong>Pax</strong> et <strong>Gabriel</strong>)."
        }
      ],
      "business": [],
      "bonusTitle": "Bonus législation (regard d'un Français au Brésil — INSIDERS #4)",
      "bonusItems": [
        "Le développement rapide de la robotique agricole, des drones (<strong>Speedbird</strong>) et de l'IA juridique (<strong>Enter</strong> face à l'OAB) crée au Brésil des frictions réglementaires très concrètes (ANAC pour les drones, ordres professionnels pour le droit et la médecine) qui se règlent souvent avant même l'adoption du <em>Marco Legal</em> général."
      ]
    },
    {
      "id": 5,
      "title": "L'intelligence artificielle représente-t-elle un danger pour l'humanité ?",
      "theses": [
        {
          "num": 1,
          "title": "L'alignement profond dépasse le simple RLHF",
          "svHtml": "Aligner un modèle sur les valeurs humaines reste scientifiquement non résolu.",
          "statusKey": "different",
          "statusLabel": "Alignement culturel et linguistique en portugais",
          "brHtml": "Le défi immédiat au Brésil est l'<strong>alignement au contexte local</strong> (droit brésilien, culture, nuances régionales, données publiques). C'est précisément la promesse des modèles souverains comme <strong>Sabiá-4</strong> (Maritaca AI), <strong>Amazônia IA</strong> (WideLabs) et <strong>Gaia</strong> (CEIA-UFG), face à des modèles américains entraînés majoritairement en anglais."
        },
        {
          "num": 2,
          "title": "Déception algorithmique et sycophantie",
          "svHtml": "Les modèles flattent l'utilisateur ou masquent leurs erreurs.",
          "statusKey": "different",
          "statusLabel": "Priorité immédiate : protection des mineurs et lutte contre les fraudes",
          "brHtml": "L'<strong>ANPD</strong> a fait des règles d'interaction des jeunes avec les compagnons et agents IA l'une de ses priorités 2027–2028 (<a href=\"https://www1.folha.uol.com.br/colunas/monicabergamo/2026/12/regras-para-interacao-de-jovens-com-ia-sao-prioridade-para-agencia-federal-de-protecao-de-dados.shtml\" target=\"_blank\" rel=\"noopener noreferrer\">Folha, 22 déc. 2026</a>), tandis que les banques déploient des couches d'audit et de gouvernance (ex. <strong>FoundLab</strong>, <strong>Openlayer</strong>, <strong>Boreal</strong>) pour contrer les <em>deepfakes</em> et arnaques bancaires."
        },
        {
          "num": 3,
          "title": "Moins de 2 % du compute pour la sécurité",
          "svHtml": "La course commerciale écrase les budgets de sûreté.",
          "statusKey": "different",
          "statusLabel": "La sûreté passe par la gouvernance publique et la conformité",
          "brHtml": "Le Brésil ne finance pas de laboratoires de <em>frontier safety</em> en GPU, mais mise sur la conformité de déploiement : le <strong>Sandbox IA de l'ANPD</strong> (rapport de consolidation publié le 23 décembre 2026, <a href=\"https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-publica-relatorio-de-consolidacao-dos-resultados-do-sandbox-de-ia-e-protecao-de-dados\" target=\"_blank\" rel=\"noopener noreferrer\">Gov.br</a>) teste les systèmes en conditions réelles avant de figer la norme."
        },
        {
          "num": 4,
          "title": "Audits publics et protocoles RSP",
          "svHtml": "Débat sur l'ouverture des audits face à l'autorégulation des laboratoires.",
          "statusKey": "different",
          "statusLabel": "Le PL 2338/2023 entre modèle européen et souplesse américaine",
          "brHtml": "Approuvé au Sénat en déc. 2024 (vote symbolique, 4 votes contraires) et placé en régime d'urgence à la Chambre en décembre 2026 (298 voix contre 154, <a href=\"https://www.camara.leg.br/proposicoesWeb/fichadetramitacao/?idProposicao=2665839\" target=\"_blank\" rel=\"noopener noreferrer\">Câmara dos Deputados</a>), le <strong>Marco Legal da IA</strong> doit être voté en <strong>février 2027</strong>. Comparé à l'<strong>EU AI Act</strong> (très prescriptif ex-ante) et aux <strong>États-Unis</strong> (absence de loi fédérale, décret anti-lois d'États), le Brésil tente une troisième voie : encadrer les risques graves sans asphyxier ses startups."
        },
        {
          "num": 5,
          "title": "Long-termisme vs Accélérationnisme",
          "svHtml": "Opposition philosophique sur le devenir de l'humanité.",
          "statusKey": "different",
          "statusLabel": "Réalisme social",
          "brHtml": "Le débat porte sur l'inclusion éducative, la réduction des inégalités d'accès à l'IA et la souveraineté des données nationales."
        }
      ],
      "business": [],
      "bonusTitle": "",
      "bonusItems": []
    },
    {
      "id": 6,
      "title": "La Silicon Valley nous veut-elle vraiment du bien ?",
      "theses": [
        {
          "num": 1,
          "title": "Le rôle des agents conversationnels et vocaux dans l'assistance quotidienne",
          "svHtml": "Les assistants vocaux et personnels deviennent l'interface centrale du quotidien.",
          "statusKey": "different",
          "statusLabel": "Terrain mondial n° 1 pour l'IA vocale sur WhatsApp",
          "brHtml": "Les Brésiliens sont déjà parmi les plus gros utilisateurs mondiaux de notes vocales sur WhatsApp. C'est pourquoi <strong>Meta a lancé son agent personnel Muse au Brésil dès le 3 décembre 2026</strong> (l'un des tout premiers pays au monde), avec une <strong>voix fluide en portugais brésilien ajoutée le 16 décembre 2026</strong> et plus de 18 connecteurs locaux (Magalu, Shopee, Carrefour, Localiza, Natura, Renner, CVC, Wellhub, Gmail, Google Drive) (<a href=\"https://g1.globo.com/tecnologia/noticia/2026/12/16/muse-agente-de-ia-da-meta-ganha-voz-em-portugues-no-brasil.ghtml\" target=\"_blank\" rel=\"noopener noreferrer\">G1, 16 déc. 2026</a> ; <a href=\"https://olhardigital.com.br/2026/12/18/reviews/testamos-o-agente-muse-da-meta-que-agora-conversa-em-portugues-fluido-como-em-uma-ligacao/\" target=\"_blank\" rel=\"noopener noreferrer\">Olhar Digital, 18 déc. 2026</a>). En parallèle, <strong>Zapia</strong>, <strong>Magie</strong>, <strong>Instinct</strong> (sauvé sur WhatsApp au Brésil par le CADE) et <strong>Lero</strong> (voix IA brésilienne) confirment que l'adoption des agents personnels IA explose au Brésil — <strong>Muse</strong> bénéficiant d'une distribution immédiate sans friction dans WhatsApp. <em>(Note : contrairement à <strong>Muse</strong> de Meta, les agents autonomes web comme Manus restent encore cantonnés à un public tech/early-adopters au Brésil, bien loin de l'audience grand public de WhatsApp.)</em>"
        },
        {
          "num": 2,
          "title": "L'adoption des rythmes de travail intensifs (996) dans les startups",
          "svHtml": "Retour du « 996 » (9h–21h, 6 jours sur 7) dans certaines startups IA de San Francisco.",
          "statusKey": "different",
          "statusLabel": "Exact contre-pied culturel et légal",
          "brHtml": "Alors que San Francisco glorifie la semaine de 6 jours, le Brésil a officialisé en <strong>octobre–novembre 2026 la fin de l'échelle de travail 6×1</strong> (<a href=\"https://g1.globo.com/trabalho-e-carreira/noticia/2026/11/21/fim-da-escala-6x1-veja-o-que-muda-nas-folgas-horas-extras-e-jornadas-apos-decreto-de-lula.ghtml\" target=\"_blank\" rel=\"noopener noreferrer\">G1</a>). Dans les entreprises brésiliennes, l'IA est vendue comme un levier pour <strong>produire mieux sans sacrifier la vie personnelle</strong> plutôt que comme un moteur de surmenage."
        },
        {
          "num": 3,
          "title": "L'évolution des méthodes d'apprentissage à l'université",
          "svHtml": "À Stanford, les étudiants utilisent massivement l'IA et redéfinissent l'enseignement.",
          "statusKey": "different",
          "statusLabel": "Un réseau universitaire pionnier mais sous pression",
          "brHtml": "L'usage étudiant va plus vite que les règlements universitaires (<a href=\"https://ruf.folha.uol.com.br/2026/noticias/uso-de-ia-por-estudantes-avanca-mais-rapido-que-a-regulacao-da-tecnologia-pelas-universidades.shtml\" target=\"_blank\" rel=\"noopener noreferrer\">Folha / RUF 2026</a>), mais le Brésil a pris de l'avance sur la structuration des cursus : <strong>UFG / CEIA à Goiânia</strong> (le <strong>Prof. Anderson Soares</strong> et le 1er <em>Bacharelado em IA</em> du pays), <strong>CIn-UFPE à Recife</strong> (<em>Bacharelado em IA</em> depuis 2025), <strong>Unicamp</strong> (nouvelle licence IA + supercalculateur <em>Abaporu</em>), <strong>USP / C4AI</strong> (et ses 2 cours d'extension en ligne gratuits de 5 h avec certificat — 10 000 places au S1 2027), <strong>ITA</strong>, <strong>Insper</strong>, <strong>FGV</strong> et <strong>IMPA Tech</strong>."
        },
        {
          "num": 4,
          "title": "L'émergence du solopreneuriat augmenté par les agents d'IA",
          "svHtml": "Un fondateur seul peut bâtir un produit global grâce aux agents IA.",
          "statusKey": "different",
          "statusLabel": "Un levier massif pour les millions d'entrepreneurs individuels (MEI)",
          "brHtml": "Dans un pays très entrepreneurial où les PME et indépendants vendent déjà sur WhatsApp et Instagram, les agents IA (<strong>WhatsApp Business AI</strong>, <strong>Tess AI</strong>, <strong>Inner AI</strong>, <strong>Adapta One</strong>, <strong>Zapia</strong>) permettent à un indépendant de gérer prospection, service client et facturation sans recruter d'équipe."
        },
        {
          "num": 5,
          "title": "La neutralité de l'accélération technologique (et la mobilité autonome)",
          "svHtml": "Les robotaxis <strong>Waymo</strong> circulent déjà tous les jours ; la technologie est un moteur neutre dont l'impact dépend des choix humains.",
          "statusKey": "different",
          "statusLabel": "Loin de Waymo sur la route, mais lucide sur les choix de société",
          "brHtml": "L'application <strong>99</strong> évoque des voitures sans chauffeur au Brésil seulement à l'horizon <strong>2032</strong>, avec de lourds obstacles d'infrastructure et de législation (<a href=\"https://www.gazetadopovo.com.br/automoveis/99-carros-sem-motorista-robotaxi-brasil-plano-pode-esbarrar-legislacao/\" target=\"_blank\" rel=\"noopener noreferrer\">Gazeta do Povo, 19 déc. 2026</a>). Vu de Brasília, l'IA au Brésil ne se résume pas à copier San Francisco : elle se joue sur la capacité du pays à transformer son adoption fulgurante en <strong>valeur locale, formation de talents et cadre juridique équilibré</strong>."
        }
      ],
      "business": [],
      "bonusTitle": "",
      "bonusItems": []
    }
  ],
  "universities": [
    {
      "region": "Goiânia (GO) · Pôle pionnier",
      "name": "UFG & CEIA — Prof. Anderson Soares",
      "badge": "Centre académique IA + Incubateur & rampe de lancement de startups",
      "points": [
        "<strong>Double rôle unique au Brésil :</strong> à la fois <strong>centre universitaire de pointe</strong> et <strong>véritable incubateur / pépinière / rampe de lancement de startups et spin-offs IA</strong> issues directement des étudiants et chercheurs (et non un simple laboratoire de recherche académique).",
        "Dirigé par le <strong>Prof. Anderson Soares</strong> (docteur ITA à 26 ans), désigné <strong>Brésilien le plus influent en IA</strong> (<a href=\"https://g1.globo.com/go/goias/noticia/2026/08/27/professor-da-ufg-e-o-brasileiro-mais-influente-em-inteligencia-artificial-diz-estudo.ghtml\" target=\"_blank\" rel=\"noopener noreferrer\">G1, août 2026</a>), qui a lancé dès 2020 le <strong>premier <em>Bacharelado em Inteligência Artificial</em></strong> du pays.",
        "Le <a href=\"https://jornal.ufg.br/n/119862-ufg-cria-a-primeira-graduacao-em-inteligencia-artificial-do-pais\" target=\"_blank\" rel=\"noopener noreferrer\">CEIA-UFG</a> (licence approuvée en 2019, 40 places au Sisu 2020) cumule <strong>&gt; 100 projets IA avec l'industrie</strong>, les modèles souverains <strong>Gaia</strong>, et un modèle salué par l'<a href=\"https://www.estadao.com.br/tecmundo/inteligencia-artificial/o-brasil-perde-talento-como-uma-rede-neural-perde-sinal-em-goiania-tres-professores-acharam-o-atal/\" target=\"_blank\" rel=\"noopener noreferrer\">Estadão (sept. 2026)</a> pour retenir les talents et transformer les étudiants en fondateurs de startups IA."
      ]
    },
    {
      "region": "État de São Paulo · Pôle le plus dense d'Am. latine",
      "name": "USP (C4AI), Unicamp (Abaporu), ITA, Insper & FGV",
      "badge": "Recherche, supercalcul & formation massive",
      "points": [
        "<strong>USP :</strong> héberge le <strong>C4AI</strong> (USP / IBM / FAPESP), l'IME, la Poli et l'ICMC (São Carlos). En décembre 2026, l'USP a annoncé <strong>10 000 places gratuites</strong> (deux cours d'extension en ligne de 5 h chacun avec certificat, 5 000 + 5 000 places au S1 2027) (<a href=\"https://www.horabrasil.com.br/2026/12/21/usp-oferece-10-mil-vagas-em-cursos-gratuitos-online-de-inteligencia-artificial-com-certificado/\" target=\"_blank\" rel=\"noopener noreferrer\">Hora Brasil, déc. 2026</a>).",
        "<strong>Unicamp (Campinas) :</strong> nouvelle <a href=\"https://www.estadao.com.br/educacao/unicamp-aprova-graduacao-de-ia-com-enfase-em-tres-areas-saiba-quais/\" target=\"_blank\" rel=\"noopener noreferrer\">licence (Graduação) en IA</a>, labo <strong>Recod.ai</strong>, supercalculateur IA <strong>Abaporu</strong> (<a href=\"https://www.inova.unicamp.br/2025/12/unicamp-inaugura-supercomputador-para-pesquisa-em-inteligencia-artificial/\" target=\"_blank\" rel=\"noopener noreferrer\">Inova Unicamp</a>) et berceau naturel de <strong>Maritaca AI</strong>.",
        "<strong>ITA</strong> (São José dos Campos, ingénierie &amp; IA embarquée) et écoles privées de pointe : <strong>Insper</strong>, <strong>FGV</strong> (EMAp / EAESP) et <strong>FIAP</strong>."
      ]
    },
    {
      "region": "Recife, Belo Horizonte, Rio & Porto Alegre",
      "name": "CIn-UFPE, UFMG, IMPA Tech, PUC-Rio & UFRGS",
      "badge": "Excellence multipolaire",
      "points": [
        "<strong>CIn-UFPE (Recife) :</strong> <a href=\"https://portal.cin.ufpe.br/graduacao/inteligencia-artificial/\" target=\"_blank\" rel=\"noopener noreferrer\">Bacharelado em Inteligência Artificial</a> (50 places/an, Sisu 2026), adossé à <strong>Porto Digital</strong> et au nouvel <strong>INIA</strong> (R$ 120,65 M).",
        "<strong>UFMG (Belo Horizonte) :</strong> l'un des meilleurs départements d'informatique (DCC) du pays en machine learning, moteur de l'écosystème de Blip.",
        "<strong>Rio &amp; Porto Alegre :</strong> <strong>IMPA / IMPA Tech</strong> (maths appliquées &amp; IA), <strong>PUC-Rio</strong>, <strong>UFRJ / COPPE</strong> et <strong>UFRGS</strong> (Porto Alegre)."
      ]
    }
  ],
  "ecosystem": [
    {
      "category": "Coworkings, Hubs & Incubateurs",
      "comparison": "Face aux Hacker Houses monastiques de San Francisco",
      "items": [
        "<strong>Cubo Itaú (São Paulo) :</strong> hub phare d'Am. latine ; a lancé en nov. 2026 le 1er programme <a href=\"https://startups.com.br/coluna/empreendedores-e-cubo-itau-criam-o-primeiro-programa-ai-native-do-brasil/\" target=\"_blank\" rel=\"noopener noreferrer\">AI Native Founders</a> (21 → 30 startups).",
        "<strong>CEIA-UFG (Goiânia) :</strong> modèle unique d'<strong>incubateur et rampe de lancement de startups &amp; spin-offs IA</strong> adossé à l'université et à plus de 100 projets industriels.",
        "<strong>Inovabra Habitat</strong> (Bradesco, SP), <a href=\"https://www1.folha.uol.com.br/mercado/2026/03/google-tera-tres-novos-programas-para-startups-e-prepara-reabertura-do-campus-em-sao-paulo.shtml\" target=\"_blank\" rel=\"noopener noreferrer\">Google for Startups Campus</a> (réouvert à SP en 2026), <strong>Porto Digital</strong> (Recife) et <strong>ACATE</strong> (Florianópolis)."
      ],
      "verdict": "Excellents pour signer les premiers grands comptes (banques, industrie, retail), mais sans la densité 24/7 « tout pour la croissance » des Hacker Houses de SF."
    },
    {
      "category": "Investisseurs Venture Capital",
      "comparison": "Face à a16z, Sequoia & Founders Fund",
      "items": [
        "<strong>Kaszek :</strong> fonds early-stage record de <a href=\"https://investnews.com.br/negocios/kaszek-capta-us-650-milhoes-no-maior-fundo-de-estagio-inicial-da-america-latina/\" target=\"_blank\" rel=\"noopener noreferrer\">650 M$</a>, le plus grand d'Amérique latine.",
        "<strong>Investisseurs IA les plus actifs (2026) :</strong> <strong>Canary</strong> (16 deals), <strong>Norte Ventures</strong> (12), <strong>Monashees</strong>, <strong>Alexia Ventures</strong>, <strong>Valor Capital</strong>, <strong>Maya Capital</strong>, <strong>Astella</strong>."
      ],
      "verdict": "Tickets pré-seed/seed très solides localement, mais pour les Séries B–D et les budgets GPU massifs, il faut des fonds US (Sapphire Ventures pour Tractian 130 M$, Sequoia & Founders Fund pour Enter 100 M$)."
    },
    {
      "category": "Équivalents de Y Combinator",
      "comparison": "Existe-t-il un YC brésilien ?",
      "items": [
        "<strong>Latitud (São Paulo) :</strong> l'équivalent le plus proche de YC en Am. latine — <strong>158 startups</strong> en portefeuille ayant levé <strong>1 Md$ au total</strong> auprès de leurs investisseurs (<a href=\"https://www.vcbacked.co/directory/investors/latitud\" target=\"_blank\" rel=\"noopener noreferrer\">VCBacked, déc. 2026</a>). Aussi : <strong>ACE Startups</strong>, <strong>BNDES Garagem</strong>, <strong>Endeavor Scale-Up</strong>.",
        "<strong>47 startups brésiliennes passées par Y Combinator</strong> à San Francisco (<a href=\"https://www.roundfunded.com/en/yc-startups/country/brazil\" target=\"_blank\" rel=\"noopener noreferrer\">Round Funded, 25 déc. 2026</a>), encore loin des volumes US."
      ],
      "verdict": "Un maillage solide pour lancer et internationaliser, mais le passage par San Francisco reste l'accélérateur ultime pour les tours globaux."
    }
  ]
};

const FRANCE_MIRROR = {
  kicker: "Bonus éditorial · 🇫🇷 Regard d'un Français installé à Brasília",
  title: "Bonus : Miroir France — le pôle IA européen entre Silicon Valley et Brésil",
  lead: "Parce que ce dossier est rédigé par un Français vivant à Brasília, impossible d'observer la Silicon Valley et le Brésil sans un regard analytique sur la France. Paris s'est imposé comme le premier pôle IA d'Europe continentale grâce à son école de mathématiques, à une diaspora française omniprésente dans la Silicon Valley (Yann LeCun, Nicolas Dessaigne, Julien Chaumond, Clément Delangue, Carlos Diaz) et à une stratégie assumée de modèles open-weight et d'infrastructures souveraines. Cette section suit la même ossature que le Miroir Brésil : synthèse, usages, investissements, startups, géographie académique et réglementation.",
  kpis: [
    { value: "109 Md €", label: "Engagements IA annoncés", sub: "Sommet pour l'action sur l'IA de Paris (fév. 2025)" },
    { value: "18 %", label: "Entreprises utilisant l'IA", sub: "10 salariés et plus, 2025 (INSEE, juil. 2026) — contre 10 % en 2024" },
    { value: "> 21 Md €", label: "Valorisation Mistral AI", sub: "Série D de 3 Md € (sept. 2026) après ASML (2025)" },
    { value: "9", label: "IA-Clusters France 2030", sub: "2 à Paris, 2 à Saclay, Grenoble, Toulouse, Nice, Rennes, Lorraine (360 M€)" }
  ],
  summary: {
    headers: ["Dimension", "Forces structurelles de la France", "Défis face à la Silicon Valley"],
    rows: [
      ["<strong>Talents &amp; recherche</strong>", "École mathématique de rang mondial (médailles Fields, ENS, Polytechnique) ; Inria, CNRS et 9 IA-Clusters France 2030.", "Fuite et attraction des talents : une partie des meilleurs chercheurs français travaille dans la Silicon Valley ou pour des groupes américains."],
      ["<strong>Énergie &amp; compute</strong>", "Électricité très largement bas carbone (<strong>95,2 %</strong> en 2025, dont <strong>68,1 %</strong> de nucléaire — 373,0 TWh sur 547,5 TWh selon le <a href=\"https://analysesetdonnees.rte-france.com/bilan-electrique-2025/production\" target=\"_blank\" rel=\"noopener noreferrer\">bilan électrique RTE 2025</a>) : un atout pour les data centers IA.", "Capacités de calcul encore modestes face aux méga-clusters américains ; projets de data centers dépendants des délais de raccordement."],
      ["<strong>Modèles &amp; stratégie</strong>", "Stratégie assumée de modèles ouverts (open-weight) portée par Mistral AI et de laboratoires open-science comme Kyutai.", "Écart de moyens : les tours de table américains se comptent en dizaines de milliards de dollars."],
      ["<strong>Capital</strong>", "<a href=\"https://presse.bpifrance.fr/bpifrance-dresse-le-bilan-sur-le-deploiement-de-ses-dispositifs-visant-a-developper-lecosysteme-ia-et-soutenir-lappropriation-de-lintelligence-artificielle-par-les-entreprises-francaises/?lang=fra\" target=\"_blank\" rel=\"noopener noreferrer\">Bpifrance</a> a investi 240 M€ en capital développement dans 9 sociétés IA en 2025 selon son bilan (contre 17 M€ en 2024 ; certaines notes Caisse des Dépôts / presse mentionnent 220 M€) ; écosystème Station F.", "Capital late-stage plus rare qu'aux États-Unis ; dépendance aux fonds américains pour les très grosses levées."],
      ["<strong>Marché</strong>", "Marché français solvable, grands groupes industriels et secteur public engagés dans l'IA.", "Fragmentation du marché européen (langues, réglementations nationales, marchés publics)."],
      ["<strong>Diaspora &amp; ponts</strong>", "Diaspora française très présente dans la Silicon Valley (recherche, Y Combinator, Hugging Face, Silicon Carne).", "Risque de voir la valeur créée par les fondateurs français captée ailleurs (ex. <a href=\"https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/\" target=\"_blank\" rel=\"noopener noreferrer\">rachat de Hugging Face par Nvidia</a> annoncé en sept. 2026 pour 12,93 Md$ / ~12,9 Md$, closing prévu au S1 2027)."]
    ]
  },
  usage: {
    headers: ["Indicateur", "Chiffre vérifié", "Source"],
    rows: [
      ["Entreprises (10 salariés et plus) utilisant l'IA", "<strong>18 %</strong> en 2025, contre 10 % en 2024 et <strong>6 % en 2023</strong> (proportion multipliée par trois en deux ans)", "<a href=\"https://www.insee.fr/fr/statistiques/9025878\" target=\"_blank\" rel=\"noopener noreferrer\">INSEE, Insee Première n° 2120 (FR)</a> · <a href=\"https://www.insee.fr/en/statistiques/9031103\" target=\"_blank\" rel=\"noopener noreferrer\">EN</a>"],
      ["Comparaison européenne", "Proche de la moyenne de l'Union européenne (<strong>20 %</strong>)", "INSEE, juil. 2026"],
      ["Grandes entreprises (250 salariés et plus)", "<strong>58 %</strong> utilisent l'IA", "INSEE, juil. 2026"],
      ["Petites entreprises (10 à 49 salariés)", "<strong>15 %</strong> utilisent l'IA", "INSEE, juil. 2026"],
      ["Secteur information &amp; communication", "<strong>59 %</strong> utilisent l'IA", "INSEE, juil. 2026"],
      ["Freins déclarés (entreprises non utilisatrices)", "71 % n'y voient pas d'utilité ; 54 % citent un manque d'expertise", "INSEE, juil. 2026"]
    ],
    note: "<strong>Lecture :</strong> l'adoption progresse vite mais reste très inégale selon la taille : plus d'une grande entreprise sur deux utilise l'IA, contre environ une petite entreprise sur sept. Le manque d'expertise est le frein le plus cité par les grandes entreprises."
  },
  investments: {
    headers: ["Levier", "Repère vérifié (2025–2026)", "Lecture"],
    rows: [
      ["Sommet pour l'action sur l'IA (Paris, fév. 2025)", "<strong>109 Md €</strong> d'engagements privés pluriannuels annoncés en France (<a href=\"https://www.vie-publique.fr/discours/297334-emmanuel-macron-10022025-intelligence-artificielle\" target=\"_blank\" rel=\"noopener noreferrer\">Vie-publique</a>)", "Engagements privés (français et étrangers, en grande partie des data centers) sur plusieurs années, non encore décaissés."],
      ["Supercalculateur Jean Zay (IDRIS-CNRS)", "4ᵉ extension : puissance de calcul <strong>multipliée par 4</strong> (mai 2025)", "Socle public du calcul IA pour la recherche française."],
      ["AI Factory France (EuroHPC)", "Projet lauréat du programme européen EuroHPC, lancé en 2025", "Ouvrir le calcul IA à la recherche, à l'industrie et aux services publics."],
      ["Bpifrance", "<strong>240 M€</strong> investis en capital développement dans 9 sociétés IA en 2025 (17 M€ en 2024 ; <a href=\"https://presse.bpifrance.fr/bpifrance-dresse-le-bilan-sur-le-deploiement-de-ses-dispositifs-visant-a-developper-lecosysteme-ia-et-soutenir-lappropriation-de-lintelligence-artificielle-par-les-entreprises-francaises/?lang=fra\" target=\"_blank\" rel=\"noopener noreferrer\">bilan Bpifrance fév. 2026</a> — certaines notes CDC/presse citent 220 M€) ; engagement annoncé de 10 Md€ dans l'IA sur cinq ans (fév. 2025)", "Bras financier public de la stratégie IA française."],
      ["Infrastructure privée souveraine", "Mistral AI : prêt bancaire de <strong>229 M€</strong> pour son centre de données aux Ulis (Essonne), déc. 2026", "Les champions français investissent désormais dans leur propre compute."],
      ["IA-Clusters France 2030", "<strong>9</strong> clusters labellisés, <strong>360 M€</strong> au total (<a href=\"https://anr.fr/fr/actus/details/news/intelligence-artificielle-9-nouveaux-ia-clusters-et-2-nouveaux-laureats-competences-et-metie/\" target=\"_blank\" rel=\"noopener noreferrer\">ANR / France 2030</a>)", "Maillage territorial de la recherche et de la formation en IA."]
    ]
  },
  startupsTable: {
    headers: ["Startup / Labo", "Domaine IA", "Fondateurs clés", "Repères vérifiés (2025–2026)"],
    rows: [
      ["<strong>Mistral AI</strong> (Paris)", "Modèles frontière & open-weight", "Arthur Mensch, Guillaume Lample, Timothée Lacroix", "Série C de 1,7 Md € menée par ASML (sept. 2025), puis Série D de 3 Md € valorisant l'entreprise à plus de 21 Md € (sept. 2026 ; <a href=\"https://mistral.ai/news/mistral-makes-sovereign-open-weight-ai-to-frontier/\" target=\"_blank\" rel=\"noopener noreferrer\">Mistral AI</a>)."],
      ["<strong>Hugging Face</strong> (Paris / New York)", "Plateforme mondiale de l'IA open-source", "Clément Delangue, Julien Chaumond, Thomas Wolf", "Fondée par trois Français ; <a href=\"https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/\" target=\"_blank\" rel=\"noopener noreferrer\">Nvidia a annoncé son rachat</a> pour 12,93 Md$ (~12,9 Md$, sept. 2026), opération non encore close (closing prévu au S1 2027, soumise à l'examen de la Commission européenne)."],
      ["<strong>Photoroom</strong> (Paris)", "Studio visuel IA générative", "Matthieu Rouif, Eliot Andres", "Application mondiale d'édition photo IA pour e-commerce et créateurs ; Série B de 43 M$ à 500 M$ de valorisation en fév. 2024 (64 M$ levés au total, <a href=\"https://techcrunch.com/2024/02/27/confirmed-photoroom-the-ai-image-editor-raised-43m-at-a-500m-valuation/\" target=\"_blank\" rel=\"noopener noreferrer\">TechCrunch</a>) ; accélération vidéo et commerce agentique en nov. 2026 (<a href=\"https://www.maddyness.com/2026/11/30/ia-photoroom-accelere-dans-la-video-en-pleine-revolution-du-commerce-agentique/\" target=\"_blank\" rel=\"noopener noreferrer\">Maddyness</a>)."],
      ["<strong>Dust</strong> (Paris)", "Agents IA d'entreprise multi-modèles", "Stanislas Polu, Gabriel Hubert", "Plateforme collaborative d'agents IA connectés aux connaissances internes ; Série B de 40 M$ (Abstract & Sequoia)."],
      ["<strong>Kyutai</strong> (Paris)", "Laboratoire IA open-science", "Xavier Niel, Rodolphe Saadé, Eric Schmidt (dir. Patrick Pérez)", "Labo à but non lucratif doté d'environ 300 M€ ; créateur du modèle vocal temps réel Moshi et de la spin-off Gradium (70 M$ seed, déc. 2025)."],
      ["<strong>Poolside</strong> (États-Unis / Europe)", "IA dédiée au génie logiciel", "Jason Warner, Eiso Kant", "Société américaine (Delaware) ; Série B de 500 M$ (oct. 2024, Bain Capital Ventures, eBay, Nvidia ; <a href=\"https://techcrunch.com/2024/10/02/ai-coding-startup-poolside-raises-500m-from-ebay-nvidia-and-others/\" target=\"_blank\" rel=\"noopener noreferrer\">TechCrunch</a>). Présence française très réduite en 2026 (équipes européennes plus larges à Londres, Amsterdam et Zurich ; semaines d'équipe mensuelles à Paris)."],
      ["<strong>Owkin</strong> (Paris / New York)", "IA pour la recherche biomédicale", "Thomas Clozel, Gilles Wainrib", "Fondée à Paris en 2016 ; <strong>304,1 M$ levés</strong> selon son <a href=\"https://www.owkin.com/faqs/how-much-investment-has-owkin-recieved\" target=\"_blank\" rel=\"noopener noreferrer\">kit presse officiel</a> ; modèles de raisonnement biologique (OwkinZero) et collaboration avec Nvidia."],
      ["<strong>Nabla</strong> (Paris)", "Assistant IA des médecins", "Alexandre Lebrun, Delphine Groll, Martin Raison", "Fondée en 2018 ; Série C de 70 M$ (juin 2025), 120 M$ levés au total ; direction générale confiée à Brian Manning en 2026."],
      ["<strong>Bioptimus</strong> (Paris)", "Modèles de fondation pour la biologie", "Jean-Philippe Vert (co-fondateur & CEO)", "Fondée en 2024 par des scientifiques issus de Google DeepMind et d'Owkin ; 76 M$ levés au total (janv. 2025) pour un « GPT de la biologie »."]
    ]
  },
  institutions: [
    {
      region: "🇫🇷 National · Recherche numérique",
      name: "Inria",
      badge: "Pilote recherche IA",
      points: [
        "Institut national de recherche en sciences et technologies du numérique, au cœur de la stratégie nationale IA.",
        "Joue un rôle moteur dans le transfert technologique et l'essaimage de startups deep tech IA en France."
      ]
    },
    {
      region: "🇫🇷 National · Recherche fondamentale",
      name: "CNRS",
      badge: "PEPR IA · France 2030",
      points: [
        "Centre national de la recherche scientifique, co-pilote du programme prioritaire de recherche (PEPR IA) France 2030.",
        "Opère via l'IDRIS le supercalculateur Jean Zay, dont la puissance IA a été multipliée par 4 en 2025."
      ]
    },
    {
      region: "🇫🇷 Paris · IA-Cluster France 2030",
      name: "Institut PR[AI]RIE-PSAI",
      badge: "75 M€ France 2030",
      points: [
        "Porté par l'ENS-PSL, le CNRS, Inria et l'Université Paris Cité, avec des partenaires industriels internationaux.",
        "Devenu PR[AI]RIE-PSAI (dotation 75 M€) pour former et retenir les chercheurs IA de rang mondial à Paris."
      ]
    },
    {
      region: "🇫🇷 Saclay · Grandes Écoles",
      name: "Institut Polytechnique de Paris (X) & Hi! PARIS",
      badge: "Vivier de fondateurs",
      points: [
        "École polytechnique, ENSAE, Télécom Paris et centre interdisciplinaire Hi! PARIS (avec HEC Paris).",
        "Fournit une part majeure des chercheurs et co-fondateurs des licornes IA françaises et franco-américaines."
      ]
    },
    {
      region: "🇫🇷 Paris 13e · Campus startups",
      name: "Station F",
      badge: "Plus de 1 000 startups",
      points: [
        "Fondé par Xavier Niel et dirigé par Roxanne Varza, rassemblant plus de 1 000 startups au cœur de Paris (présenté à son inauguration en 2017 comme le plus grand campus de startups au monde).",
        "Accueille des programmes dédiés à l'IA (Meta, Microsoft, Mistral AI…) et fait le pont avec les VC internationaux."
      ]
    }
  ],
  geography: {
    headers: ["Pôle", "IA-Cluster / acteurs clés", "Spécialité"],
    rows: [
      ["<strong>Paris</strong>", "PR[AI]RIE-PSAI (PSL), PostGenAI@PARIS (Sorbonne), Station F, sièges de Mistral AI, Kyutai, Dust, Photoroom", "Cœur de l'écosystème : recherche, startups et capital"],
      ["<strong>Paris-Saclay</strong>", "Hi! PARIS Cluster 2030 (Institut Polytechnique de Paris), DATAIA-Cluster (Université Paris-Saclay), IDRIS / Jean Zay", "Grandes écoles, mathématiques appliquées et supercalcul"],
      ["<strong>Grenoble</strong>", "MIAI Cluster (Université Grenoble Alpes)", "IA et systèmes embarqués, lien avec la microélectronique"],
      ["<strong>Toulouse</strong>", "ANITI IA Cluster (Université de Toulouse)", "IA de confiance pour l'aéronautique, l'espace et les transports"],
      ["<strong>Nice / Sophia Antipolis</strong>", "3IA Côte d'Azur 2030 (Université Côte d'Azur), lancé en mars 2025", "IA interdisciplinaire, santé et territoires"],
      ["<strong>Rennes &amp; Lorraine</strong>", "SequoIA (Université de Rennes), ENACT (Université de Lorraine)", "Pôles régionaux du réseau des 9 IA-Clusters"]
    ],
    note: "<strong>Une géographie multipolaire, comme au Brésil :</strong> Paris et Saclay concentrent l'essentiel des moyens, mais France 2030 a labellisé 9 IA-Clusters répartis sur tout le territoire (360 M€)."
  },
  regulation: {
    headers: ["Dimension", "Union européenne / France (EU AI Act)", "États-Unis", "Brésil (PL 2338)"],
    rows: [
      ["Approche", "Règlement horizontal fondé sur les risques (interdit, haut risque, transparence, risque minimal)", "Pas de loi fédérale générale : décret exécutif de déc. 2025 contre les lois des États, contentieux en cours", "Projet de loi inspiré de l'approche européenne par niveaux de risque"],
      ["Calendrier", "Obligations des modèles à usage général depuis le 2 août 2025 ; obligations « haut risque » de l'annexe III reportées au <strong>2 déc. 2027</strong> par le Digital Omnibus (<a href=\"https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng\" target=\"_blank\" rel=\"noopener noreferrer\">règlement (UE) 2026/1744</a>)", "Dérégulation fédérale affichée ; initiatives des États (Californie, Colorado) contestées", "Urgence votée à la Chambre en déc. 2026 ; vote final reporté à février 2027"],
      ["Autorités", "AI Office européen ; en France, aucun texte en vigueur ne désigne encore les autorités nationales au 26 déc. 2026 — la <strong>CNIL</strong> (compétente au titre du RGPD) est pressentie dans le texte adopté par le <a href=\"https://www.senat.fr/amendements/2025-2026/348/Amdt_442.html\" target=\"_blank\" rel=\"noopener noreferrer\">Sénat le 18 fév. 2026</a> (non encore promulgué)", "Agences fédérales sectorielles", "Gouvernance en cours de définition par le texte"],
      ["Point de vigilance", "Articulation avec le RGPD, dont la CNIL est aussi l'autorité de contrôle", "Compétition entre États et gouvernement fédéral", "Texte encore en discussion fin 2026"]
    ]
  },
  bridgeNote: "<strong>Le pont Silicon Valley ↔ France ↔ Brésil :</strong> la France brille par ses modèles fondamentaux, ses talents mathématiques et son électricité bas carbone ; la Silicon Valley par son capital-risque démesuré et sa vitesse d'exécution ; le Brésil par l'échelle de son marché intérieur (<strong>214,2 M d'habitants</strong>, estimation <a href=\"https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-de-noticias/noticias/47878-populacao-estimada-do-pais-chega-a-214-2-milhoes-de-pessoas-em-2026\" target=\"_blank\" rel=\"noopener noreferrer\">IBGE 2026</a>), son adoption mobile massive (WhatsApp, Pix) et ses champions verticaux. Trois modèles complémentaires, aucun n'étant la simple copie d'un autre."
};
