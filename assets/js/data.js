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
  {"name":"3IA Côte d'Azur","type":"org","country":"FR","role":"Institut interdisciplinaire d'IA et IA-Cluster France 2030 (Université Côte d'Azur, Nice / Sophia Antipolis)","episodes":[],"section":"Miroir France","url":"3ia.univ-cotedazur.eu","platform":"Portail officiel"},
  {"name":"4intelligence","type":"company","country":"BR","role":"Startup brésilienne d'intelligence décisionnelle et d'analytics prédictifs par IA — co-fondée par Juan Jensen, Bruno Rezende, Rafael Mendonça, Thiago Curado et Bruno Lavieri","episodes":[],"section":"Miroir Brésil","url":"4intelligence.ai","platform":"Site officiel"},
  {"name":"8VC","type":"company","country":"US","role":"Fonds de capital-risque technologique (Defense Tech, IA) — co-fondé par Joe Lonsdale","episodes":[3],"url":"8vc.com","platform":"Site officiel"},
  {"name":"99","type":"company","country":"BR","role":"Application brésilienne de mobilité (filiale de DiDi) citée sur la feuille de route robotaxis 2032 — co-fondée par Paulo Veras, Renato Freitas et Ariel Lambrecht","episodes":[6],"section":"Miroir Brésil","url":"99app.com","platform":"Site officiel"},
  {"name":"André Abrami","sortKey":"Abrami","type":"person","country":"BR","role":"Co-fondateur et CEO d'Automni (robots mobiles autonomes, Brésil)","episodes":[],"section":"Miroir Brésil","url":"automni.com.br/sobre/","platform":"Automni","links":[{"label":"Automni","url":"https://automni.com.br/sobre/"}]},
  {"name":"ACATE","type":"org","country":"BR","role":"Association catarinese de technologie, moteur de l'écosystème SaaS et IA de Florianópolis","episodes":[],"section":"Miroir Brésil","url":"acate.com.br","platform":"Portail officiel"},
  {"name":"Daron Acemoglu","sortKey":"Acemoglu","type":"person","episodes":[1,2,5],"role":"Économiste au MIT, Prix Nobel d'Économie 2024","url":"x.com/DAcemogluMIT","platform":"X · Site personnel","country":"US","links":[{"label":"X","url":"https://x.com/DAcemogluMIT"},{"label":"Site personnel","url":"https://www.daronacemoglu.com/"}]},
  {"name":"Eric Acher","sortKey":"Acher","type":"person","country":"BR","role":"Co-fondateur et Managing Partner de Monashees (fonds VC brésilien)","episodes":[],"section":"Miroir Brésil","url":"monashees.com","platform":"Monashees","links":[{"label":"Monashees","url":"https://monashees.com"}]},
  {"name":"Adapta One","type":"company","country":"BR","role":"Plateforme brésilienne d'agrégation de modèles IA pour PME (>200 000 abonnés payants, São Paulo) — co-fondée par Max Peters et Patrick Peters","episodes":[6],"section":"Miroir Brésil","url":"adapta.org","platform":"Site officiel"},
  {"name":"Gustavo Ahrends","sortKey":"Ahrends","type":"person","country":"BR","role":"Co-fondateur et Partner de Norte Ventures (fonds VC brésilien)","episodes":[],"section":"Miroir Brésil","url":"norte.ventures","platform":"Norte Ventures","links":[{"label":"Norte Ventures","url":"https://norte.ventures"}]},
  {"name":"Alexia Ventures","type":"company","country":"BR","role":"Fonds VC brésilien dédié aux logiciels, données et IA (São Paulo) — co-fondé par Patrick Arippol et Ferdy Flesch","episodes":[],"section":"Miroir Brésil","url":"alexia.vc","platform":"Site officiel"},
  {"name":"Algolia","type":"company","country":"FR-US","role":"Plateforme de recherche et de découverte IA — co-fondée par Nicolas Dessaigne et Julien Lemoine","episodes":[4],"url":"algolia.com","platform":"Site officiel"},
  {"name":"Alibaba (Qwen)","type":"company","country":"CN","role":"Groupe technologique chinois créateur de la famille de modèles open-weight Qwen — co-fondé par Jack Ma et 17 associés (1999)","episodes":[],"section":"Miroir Brésil","url":"qwenlm.github.io","platform":"Qwen / Alibaba"},
  {"name":"Paul Allen","sortKey":"Allen","type":"person","country":"US","role":"Co-fondateur de Microsoft (1953–2018)","episodes":[2],"section":"Miroir Brésil","url":"x.com/PaulGAllen","platform":"X · Site personnel","links":[{"label":"X","url":"https://x.com/PaulGAllen"},{"label":"Site personnel","url":"https://www.paulallen.com/"}]},
  {"name":"Felipe Almeida","sortKey":"Almeida","type":"person","country":"BR","role":"Co-fondateur de NeoSpace et de Zup Innovation","episodes":[],"section":"Miroir Brésil","url":"neospace.ai","platform":"NeoSpace","links":[{"label":"NeoSpace","url":"https://neospace.ai"}]},
  {"name":"Alphabet / Google","type":"company","country":"US","role":"Maison-mère de Google, Google Cloud, DeepMind et Waymo (modèles Gemini) — co-fondée par Larry Page et Sergey Brin","episodes":[1,2,4,6],"section":"Miroir Brésil","url":"abc.xyz","platform":"Site officiel"},
  {"name":"Sam Altman","sortKey":"Altman","type":"person","episodes":[2,4,5,6],"role":"Co-fondateur et PDG d'OpenAI","url":"x.com/sama","platform":"X · Blog","country":"US","links":[{"label":"X","url":"https://x.com/sama"},{"label":"Blog","url":"https://blog.samaltman.com/"}]},
  {"name":"Amazon / AWS","type":"company","country":"US","role":"Géant du cloud et de l'e-commerce, investisseur majeur en data centers IA (R$ 10,1 Md au Brésil jusqu'en 2034) — fondé par Jeff Bezos","episodes":[2],"section":"Miroir Brésil","url":"aws.amazon.com","platform":"Site officiel"},
  {"name":"Daniela Amodei","sortKey":"Amodei","type":"person","country":"US","role":"Co-fondatrice et présidente d'Anthropic (Claude)","episodes":[1,2,4,5],"url":"x.com/DanielaAmodei","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/DanielaAmodei"},{"label":"LinkedIn","url":"https://linkedin.com/in/daniela-amodei-790bb22a"}]},
  {"name":"Dario Amodei","sortKey":"Amodei","type":"person","episodes":[5],"role":"Co-fondateur et PDG d'Anthropic","url":"x.com/DarioAmodei","platform":"X · Site personnel","country":"US","links":[{"label":"X","url":"https://x.com/DarioAmodei"},{"label":"Site personnel","url":"https://darioamodei.com/"}]},
  {"name":"Marc Andreessen","sortKey":"Andreessen","type":"person","episodes":[3],"role":"Co-fondateur d'Andreessen Horowitz (a16z)","url":"x.com/pmarca","platform":"X · Blog","country":"US","links":[{"label":"X","url":"https://x.com/pmarca"},{"label":"Blog","url":"https://pmarca.substack.com/"}]},
  {"name":"Andreessen Horowitz (a16z)","type":"company","episodes":[1,3],"role":"Société de capital-risque de référence de la Silicon Valley — co-fondée par Marc Andreessen et Ben Horowitz","url":"a16z.com","platform":"Site officiel","country":"US"},
  {"name":"Eliot Andres","sortKey":"Andres","type":"person","country":"FR","role":"Co-fondateur et CTO de Photoroom (Paris)","episodes":[],"section":"Miroir France","url":"x.com/EliotAndres","platform":"X · LinkedIn · Blog","links":[{"label":"X","url":"https://x.com/EliotAndres"},{"label":"LinkedIn","url":"https://fr.linkedin.com/in/eliotandres"},{"label":"Blog","url":"https://eliot.blog/"}]},
  {"name":"Javier Andrés","sortKey":"Andres","type":"person","country":"ES","role":"Co-fondateur de Luzia (assistant IA grand public né sur WhatsApp)","episodes":[1,6],"section":"Miroir Brésil","url":"luzia.com","platform":"Luzia","links":[{"label":"Luzia","url":"https://luzia.com"}]},
  {"name":"Anduril Industries","type":"company","episodes":[3],"role":"Startup phare de la Defense Tech (systèmes de défense autonomes) — co-fondée par Palmer Luckey, Trae Stephens, Brian Schimpf, Matt Grimm et Joseph Chen","url":"anduril.com","platform":"Site officiel","country":"US"},
  {"name":"Joff Angelino","sortKey":"Angelino","type":"person","episodes":[1],"role":"Chercheur et expert en intelligence artificielle en Californie","url":"","platform":"","country":"FR-US"},
  {"name":"ANITI — IA Cluster Toulouse","type":"org","country":"FR","role":"Institut interdisciplinaire d'IA et IA-Cluster France 2030 (Université de Toulouse)","episodes":[],"section":"Miroir France","url":"aniti.univ-toulouse.fr","platform":"Portail officiel"},
  {"name":"ANPD","type":"org","country":"BR","role":"Autorité nationale brésilienne de protection des données (sandbox IA et gouvernance LGPD)","episodes":[5],"section":"Miroir Brésil","url":"gov.br/anpd","platform":"Portail officiel"},
  {"name":"Anthropic","type":"company","episodes":[1,2,4,5],"role":"Entreprise de recherche et sécurité en IA (modèles Claude & RSP) — co-fondée par Dario Amodei et Daniela Amodei","url":"anthropic.com","platform":"Site officiel","country":"US"},
  {"name":"Apple","type":"company","country":"US","role":"Géant californien du matériel et des logiciels (iPhone, Apple Silicon) — co-fondé par Steve Jobs, Steve Wozniak et Ronald Wayne","episodes":[4],"url":"apple.com","platform":"Site officiel"},
  {"name":"Patrick Arippol","sortKey":"Arippol","type":"person","country":"BR","role":"Co-fondateur et Managing Partner d'Alexia Ventures (São Paulo)","episodes":[],"section":"Miroir Brésil","url":"x.com/parippol","platform":"X","links":[{"label":"X","url":"https://x.com/parippol"}]},
  {"name":"Arvo","type":"company","country":"BR","role":"Startup brésilienne d'audit médical et détection de fraudes santé par IA (São Paulo) — co-fondée par David Robert","episodes":[],"section":"Miroir Brésil","url":"arvo.com.br","platform":"Site officiel"},
  {"name":"ASALYS","type":"company","country":"BR","role":"Technologie brésilienne d'optimisation et de réduction des coûts d'appels aux modèles IA (couche FinOps locale)","episodes":[2],"section":"Miroir Brésil","url":"asalys.com.br","platform":"Site officiel"},
  {"name":"Ascenty","type":"company","country":"BR","role":"Leader latino-américain de data centers colocation et hyperscale (Campinas) — fondé par Chris Torto (2010)","episodes":[2],"section":"Miroir Brésil","url":"ascenty.com","platform":"Site officiel"},
  {"name":"Sualeh Asif","sortKey":"Asif","type":"person","country":"US","role":"Co-fondateur d'Anysphere / Cursor","episodes":[1,2],"url":"x.com/sualehasif996","platform":"X","links":[{"label":"X","url":"https://x.com/sualehasif996"}]},
  {"name":"ASML","type":"company","episodes":[3],"role":"Équipementier néerlandais unique pour la lithographie extrême UV — créé en 1984 par Philips et ASM International (Arthur del Prado)","url":"asml.com","platform":"Site officiel","country":"NL"},
  {"name":"Ben Asparov","sortKey":"Asparov","type":"person","episodes":[2],"role":"Investisseur chez Founders Fund","url":"foundersfund.com","platform":"Founders Fund","country":"US","links":[{"label":"Founders Fund","url":"https://foundersfund.com"}]},
  {"name":"Astella","type":"company","country":"BR","role":"Fonds de capital-risque brésilien early-stage (São Paulo) — co-fondé par Edson Rigonatti, Laura Constantini et Marcelo Sato","episodes":[],"section":"Miroir Brésil","url":"astellainvest.com","platform":"Site officiel"},
  {"name":"Automni","type":"company","country":"BR","role":"Startup brésilienne de robots mobiles autonomes (AMR) et d'IA logistique — co-fondée par André Abrami et Henrique Nery","episodes":[],"section":"Miroir Brésil","url":"automni.com.br","platform":"Site officiel"},
  {"name":"Bain & Company","type":"company","country":"US","role":"Cabinet mondial de conseil en stratégie cité sur l'adoption de l'IA au Brésil — fondé par Bill Bain (1973)","episodes":[],"section":"Miroir Brésil","url":"bain.com","platform":"Site officiel"},
  {"name":"Banco Central do Brasil","type":"org","country":"BR","role":"Banque centrale du Brésil, créatrice de Pix et de l'Open Finance","episodes":[1],"section":"Miroir Brésil","url":"bcb.gov.br","platform":"Portail officiel"},
  {"name":"Ricardo Barros","sortKey":"Barros","type":"person","country":"BR","role":"Co-fondateur de Pareto et de Tess AI (Rio de Janeiro)","episodes":[6],"section":"Miroir Brésil","url":"pareto.io/en/sobre-nos","platform":"Pareto / Tess AI","links":[{"label":"Pareto / Tess AI","url":"https://pareto.io/en/sobre-nos"}]},
  {"name":"Emily M. Bender","sortKey":"Bender","type":"person","country":"US","role":"Professeure de linguistique à l'Université de Washington, co-auteure de l'article « Stochastic Parrots » (2021)","episodes":[6],"section":"Fact-Checking","url":"x.com/emilymbender","platform":"X · Page personnelle","links":[{"label":"X","url":"https://x.com/emilymbender"},{"label":"Page personnelle","url":"https://faculty.washington.edu/ebender/"}]},
  {"name":"Yoshua Bengio","sortKey":"Bengio","type":"person","episodes":[5],"role":"Directeur scientifique de MILA, Prix Turing","url":"x.com/Yoshua_Bengio","platform":"X · LinkedIn · Blog","country":"CA","links":[{"label":"X","url":"https://x.com/Yoshua_Bengio"},{"label":"LinkedIn","url":"https://linkedin.com/in/yoshuabengio"},{"label":"Blog","url":"https://yoshuabengio.org/"}]},
  {"name":"Alice Bentinck","sortKey":"Bentinck","type":"person","country":"GB","role":"Co-fondatrice d'Entrepreneurs First","episodes":[4],"section":"Fact-Checking","url":"x.com/Alicebentinck","platform":"X · Site personnel","links":[{"label":"X","url":"https://x.com/Alicebentinck"},{"label":"Site personnel","url":"https://alicebentinck.com/"}]},
  {"name":"Jeff Bezos","sortKey":"Bezos","type":"person","country":"US","role":"Fondateur d'Amazon et de Blue Origin","episodes":[2],"section":"Miroir Brésil","url":"x.com/JeffBezos","platform":"X","links":[{"label":"X","url":"https://x.com/JeffBezos"}]},
  {"name":"Bioptimus","type":"company","country":"FR","role":"Startup parisienne de modèles de fondation IA pour la biologie, 76 M$ levés (janv. 2025) — co-fondée par Jean-Philippe Vert","episodes":[],"section":"Miroir France","url":"bioptimus.com","platform":"Site officiel"},
  {"name":"Trevor Blackwell","sortKey":"Blackwell","type":"person","country":"CA-US","role":"Co-fondateur de Y Combinator et roboticien","episodes":[1,2,4],"url":"x.com/tlbtlbtlb","platform":"X · Site personnel","links":[{"label":"X","url":"https://x.com/tlbtlbtlb"},{"label":"Site personnel","url":"https://tlb.org/"}]},
  {"name":"Blast","type":"company","episodes":[1,2,4],"role":"Club d'investissement ouvrant le capital-risque aux particuliers — fondé par Anthony Bourbon","url":"blast.club","platform":"Site officiel","country":"FR"},
  {"name":"Blip","type":"company","country":"BR","role":"Scale-up brésilienne leader de l'IA conversationnelle sur WhatsApp (Belo Horizonte) — co-fondée par Roberto Oliveira","episodes":[],"section":"Miroir Brésil","url":"blip.ai","platform":"Site officiel"},
  {"name":"BNDES","type":"org","country":"BR","role":"Banque nationale brésilienne de développement économique et social, co-financeuse du PBIA et de BNDES Garagem","episodes":[1,2],"section":"Miroir Brésil","url":"bndes.gov.br","platform":"Portail officiel"},
  {"name":"Alex Bolson","sortKey":"Bolson","type":"person","country":"BR","role":"Fondateur de FoundLab (gouvernance IA, Brésil)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/alexbolson","platform":"LinkedIn","links":[{"label":"LinkedIn","url":"https://br.linkedin.com/in/alexbolson"}]},
  {"name":"Anthony Bourbon","sortKey":"Bourbon","type":"person","episodes":[1,2,4],"role":"Fondateur de Feed. et du club d'investissement Blast","url":"x.com/anthonybourbon2","platform":"X · LinkedIn · Site personnel","country":"FR","links":[{"label":"X","url":"https://x.com/anthonybourbon2"},{"label":"LinkedIn","url":"https://linkedin.com/in/anthony-bourbon"},{"label":"Site personnel","url":"https://www.anthonybourbon.com/"}]},
  {"name":"Bpifrance","type":"org","country":"FR","role":"Banque publique d'investissement : 240 M€ investis en capital développement dans l'IA en 2025 (bilan Bpifrance) et Garantie des projets stratégiques de 114,5 M€ pour Mistral AI aux Ulis (déc. 2026)","episodes":[],"section":"Miroir France","url":"bpifrance.fr","platform":"Portail officiel"},
  {"name":"Bradesco","type":"company","country":"BR","role":"Banque brésilienne majeure (acquéreuse de Kunumi, cliente d'Enter et opératrice d'Inovabra Habitat) — fondée par Amador Aguiar (1943)","episodes":[],"section":"Miroir Brésil","url":"banco.bradesco","platform":"Site officiel"},
  {"name":"Brasscom","type":"org","country":"BR","role":"Association brésilienne des entreprises de TIC, citée sur l'impact du régime ReData","episodes":[2],"section":"Miroir Brésil","url":"brasscom.org.br","platform":"Portail officiel"},
  {"name":"Sergey Brin","sortKey":"Brin","type":"person","country":"US","role":"Co-fondateur de Google / Alphabet","episodes":[1,2,6],"url":"en.wikipedia.org/wiki/Sergey_Brin","platform":"Wikipedia","links":[{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Sergey_Brin"}]},
  {"name":"Greg Brockman","sortKey":"Brockman","type":"person","country":"US","role":"Co-fondateur et président d'OpenAI","episodes":[1,2,4,5],"url":"x.com/gdb","platform":"X · LinkedIn · Site personnel","links":[{"label":"X","url":"https://x.com/gdb"},{"label":"LinkedIn","url":"https://linkedin.com/in/thegdb"},{"label":"Site personnel","url":"https://gregbrockman.com/"}]},
  {"name":"Brookings Institution","type":"org","episodes":[6],"role":"Think tank étudiant les facteurs de compétitivité industrielle entre écosystèmes technologiques internationaux","url":"brookings.edu","platform":"Portail officiel","country":"US"},
  {"name":"Michael Burry","sortKey":"Burry","type":"person","country":"US","role":"Investisseur (Scion Asset Management) ayant alerté sur l'amortissement des GPU IA et les Neo-Clouds","episodes":[2],"section":"Fact-Checking","url":"x.com/michaeljburry","platform":"X","links":[{"label":"X","url":"https://x.com/michaeljburry"}]},
  {"name":"ByteDance (TikTok)","type":"company","country":"CN","role":"Groupe technologique chinois (TikTok), porteur du méga-projet data center IA à Pecém (Ceará, avec Voltalia) — fondé par Zhang Yiming","episodes":[],"section":"Miroir Brésil","url":"bytedance.com","platform":"Site officiel"},
  {"name":"CADE","type":"org","country":"BR","role":"Conseil administratif de défense économique du Brésil (autorité antitrust, dossier WhatsApp / Meta vs Zapia & Instinct)","episodes":[3,6],"section":"Miroir Brésil","url":"gov.br/cade","platform":"Portail officiel"},
  {"name":"David Cahn","sortKey":"Cahn","type":"person","episodes":[1,2],"role":"Partner chez Sequoia Capital, auteur de l'analyse sur les 600 Md$","url":"x.com/DavidCahn6","platform":"X · LinkedIn · Blog","country":"US","links":[{"label":"X","url":"https://x.com/DavidCahn6"},{"label":"LinkedIn","url":"https://linkedin.com/in/david-cahn-60150793"},{"label":"Blog","url":"https://dcahn.substack.com/"}]},
  {"name":"Caisse des Dépôts","type":"org","country":"FR","role":"Institution financière publique française investisseuse dans les infrastructures et l'écosystème IA","episodes":[],"section":"Miroir France","url":"www.caissedesdepots.fr","platform":"Portail officiel"},
  {"name":"Carlos Camolese","sortKey":"Camolese","type":"person","country":"BR","role":"Co-fondateur et COO de Winnin (Rio de Janeiro)","episodes":[],"section":"Miroir Brésil","url":"winnin.com","platform":"Winnin","links":[{"label":"Winnin","url":"https://winnin.com"}]},
  {"name":"Canary","type":"company","country":"BR","role":"Fonds VC early-stage parmi les plus actifs en IA au Brésil (São Paulo) — co-fondé par Marcos Toledo et Florian Hagenbuch","episodes":[],"section":"Miroir Brésil","url":"canary.com.br","platform":"Site officiel"},
  {"name":"Emmanuel Candès","sortKey":"Candès","type":"person","episodes":[2,6],"role":"Professeur de statistique et mathématiques appliquées à Stanford","url":"profiles.stanford.edu/emmanuel-candes","platform":"Stanford · Wikipedia","country":"FR-US","links":[{"label":"Stanford","url":"https://profiles.stanford.edu/emmanuel-candes"},{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Emmanuel_Cand%C3%A8s"}]},
  {"name":"Carnegie Mellon University (CMU)","type":"org","country":"US","role":"Université de référence en robotique et IA (Robotics Institute, berceau du paradoxe de Moravec)","episodes":[4],"section":"Fact-Checking","url":"ri.cmu.edu","platform":"Portail officiel"},
  {"name":"Carrefour","type":"company","country":"FR-BR","role":"Groupe de grande distribution (connecteur local Meta Muse au Brésil) — co-fondé par Marcel Fournier, Denis Defforey et Jacques Defforey","episodes":[6],"section":"Miroir Brésil","url":"carrefour.com","platform":"Site officiel"},
  {"name":"Cesar Carvalho","sortKey":"Carvalho","type":"person","country":"BR","role":"Co-fondateur et CEO de Wellhub (ex-Gympass)","episodes":[6],"section":"Miroir Brésil","url":"wellhub.com","platform":"Wellhub","links":[{"label":"Wellhub","url":"https://wellhub.com"}]},
  {"name":"CB Insights","type":"company","country":"US","role":"Plateforme d'analyse de startups et auteure du classement annuel AI 100 — co-fondée par Anand Sanwal et Jonathan Sherry","episodes":[],"section":"Miroir Brésil","url":"cbinsights.com","platform":"Site officiel"},
  {"name":"CEIA-UFG (Université fédérale de Goiás)","type":"org","country":"BR","role":"Centre d'excellence en IA & incubateur / pépinière de startups IA, dirigé par le Prof. Anderson Soares (Goiânia)","episodes":[],"section":"Miroir Brésil","url":"ceia.ufg.br","platform":"Portail officiel"},
  {"name":"Center for AI Safety (CAIS)","type":"org","episodes":[5],"role":"Organisation dédiée à la réduction des risques majeurs de l'IA","url":"safe.ai","platform":"Portail officiel","country":"US"},
  {"name":"Centre for European Reform (CER)","type":"org","country":"GB","role":"Think tank européen cité sur la compétitivité et la régulation IA en Europe","episodes":[1],"section":"Fact-Checking","url":"cer.eu","platform":"Portail officiel"},
  {"name":"Ben Cera","sortKey":"Cera","type":"person","country":"FR-US","role":"Fondateur et CEO de Polsia (également connu sous le nom de Ben Broca)","episodes":[1],"section":"Fact-Checking","url":"x.com/Bencera","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/Bencera"},{"label":"LinkedIn","url":"https://linkedin.com/in/benbroca"}]},
  {"name":"CESAR","type":"org","country":"BR","role":"Centre d'études et de systèmes avancés de Recife (ingénierie logicielle et IA, Porto Digital)","episodes":[],"section":"Miroir Brésil","url":"cesar.org.br","platform":"Portail officiel"},
  {"name":"Morris Chang","sortKey":"Chang","type":"person","country":"TW","role":"Fondateur historique de TSMC (1987)","episodes":[1,3],"url":"en.wikipedia.org/wiki/Morris_Chang","platform":"Wikipedia","links":[{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Morris_Chang"}]},
  {"name":"Richard Chang","sortKey":"Chang","type":"person","country":"CN","role":"Fondateur de SMIC (Semiconductor Manufacturing International Corporation)","episodes":[3],"section":"Fact-Checking","url":"en.wikipedia.org/wiki/Zhang_Rujing","platform":"Wikipedia","links":[{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Zhang_Rujing"}]},
  {"name":"Julien Chaumond","sortKey":"Chaumond","type":"person","country":"FR-US","role":"Co-fondateur et CTO de Hugging Face","episodes":[2],"section":"Miroir France","url":"x.com/julien_c","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/julien_c"},{"label":"LinkedIn","url":"https://linkedin.com/in/julienchaumond"}]},
  {"name":"Joseph Chen","sortKey":"Chen","type":"person","country":"US","role":"Co-fondateur d'Anduril Industries","episodes":[3],"url":"anduril.com","platform":"Anduril","links":[{"label":"Anduril","url":"https://anduril.com"}]},
  {"name":"CIn-UFPE — Centro de Informática (UFPE)","type":"org","country":"BR","role":"Centre d'informatique de l'UFPE : Bacharelado en IA, adossé à Porto Digital et l'INIA (Recife)","episodes":[],"section":"Miroir Brésil","url":"portal.cin.ufpe.br","platform":"Portail officiel"},
  {"name":"Matt Clifford","sortKey":"Clifford","type":"person","country":"GB","role":"Co-fondateur et CEO d'Entrepreneurs First","episodes":[4],"section":"Fact-Checking","url":"x.com/matthewclifford","platform":"X · Site personnel","links":[{"label":"X","url":"https://x.com/matthewclifford"},{"label":"Site personnel","url":"https://www.matthewclifford.com/"}]},
  {"name":"CloudWalk / InfinitePay","type":"company","country":"BR","role":"Licorne brésilienne de paiements IA et créateur de l'assistant IA JIM (São Paulo) — fondée par Luis Silva","episodes":[],"section":"Miroir Brésil","url":"cloudwalk.io","platform":"Site officiel"},
  {"name":"Thomas Clozel","sortKey":"Clozel","type":"person","country":"FR","role":"Co-fondateur et CEO d'Owkin (IA pour la recherche biomédicale)","episodes":[],"section":"Miroir France","url":"x.com/TClozel","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/TClozel"},{"label":"LinkedIn","url":"https://linkedin.com/in/thomas-clozel-408a9321"}]},
  {"name":"CNIL","type":"org","country":"FR","role":"Commission nationale de l'informatique et des libertés (autorité RGPD, pressentie pour l'AI Act en France)","episodes":[],"section":"Miroir France","url":"cnil.fr","platform":"Portail officiel"},
  {"name":"CNRS","type":"org","country":"FR","role":"Centre national de la recherche scientifique, co-pilote du PEPR IA France 2030","episodes":[],"section":"Miroir France","url":"cnrs.fr","platform":"Portail officiel"},
  {"name":"Manoel Coelho","sortKey":"Coelho","type":"person","country":"BR","role":"Co-fondateur et CEO de Speedbird Aero (drones de livraison, Brésil)","episodes":[],"section":"Miroir Brésil","url":"speedbird.aero","platform":"Speedbird Aero","links":[{"label":"Speedbird Aero","url":"https://speedbird.aero"}]},
  {"name":"Rafael Coelho","sortKey":"Coelho","type":"person","country":"BR","role":"Co-fondateur et CEO de TideWise (navires autonomes, Rio de Janeiro)","episodes":[],"section":"Miroir Brésil","url":"tidewise.io/en/quem-somos","platform":"TideWise","links":[{"label":"TideWise","url":"https://tidewise.io/en/quem-somos"}]},
  {"name":"Stephen Cohen","sortKey":"Cohen","type":"person","country":"US","role":"Co-fondateur et président de Palantir Technologies","episodes":[3],"url":"en.wikipedia.org/wiki/Stephen_Cohen_(entrepreneur)","platform":"Wikipedia","links":[{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Stephen_Cohen_(entrepreneur)"}]},
  {"name":"Alberto Colares","sortKey":"Colares","type":"person","country":"BR","role":"Co-fondateur et CEO de Kunumi (Belo Horizonte)","episodes":[],"section":"Miroir Brésil","url":"kunumi.com","platform":"Kunumi","links":[{"label":"Kunumi","url":"https://kunumi.com"}]},
  {"name":"CoreWeave","type":"company","episodes":[2],"role":"Hyperscaler Neo-Cloud spécialisé dans la location d'infrastructures GPU — co-fondé par Michael Intrator, Brian Venturo et Brannin McBee","url":"coreweave.com","platform":"Site officiel","country":"US"},
  {"name":"Nicholas Kluge Corrêa","sortKey":"Corrêa","type":"person","country":"BR-DE","role":"Chercheur IA (Univ. de Bonn) et créateur des modèles open-source Tucano 3 (Polygl0t)","episodes":[],"section":"Miroir Brésil","url":"de.linkedin.com/in/nicholaskluge","platform":"LinkedIn","links":[{"label":"LinkedIn","url":"https://de.linkedin.com/in/nicholaskluge"}]},
  {"name":"Erick Coser","sortKey":"Coser","type":"person","country":"BR","role":"Co-fondateur et CEO de Gabriel (Physical AI & sécurité urbaine)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/erickcoser","platform":"LinkedIn","links":[{"label":"LinkedIn","url":"https://br.linkedin.com/in/erickcoser"}]},
  {"name":"Mateus Costa-Ribeiro","sortKey":"Costa-Ribeiro","type":"person","country":"BR","role":"Co-fondateur et CEO d'Enter (licorne brésilienne d'IA juridique)","episodes":[],"section":"Miroir Brésil","url":"x.com/mateus_cr123","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/mateus_cr123"},{"label":"LinkedIn","url":"https://linkedin.com/in/mateus-costa-ribeiro-456475195"}]},
  {"name":"CPQD","type":"org","country":"BR","role":"Centre de recherche et développement en télécommunications et IA basé à Campinas","episodes":[],"section":"Miroir Brésil","url":"cpqd.com.br","platform":"Portail officiel"},
  {"name":"Craft Ventures","type":"company","country":"US","role":"Fonds de capital-risque de la Silicon Valley — co-fondé par David Sacks et Bill Lee","episodes":[3],"url":"craftventures.com","platform":"Site officiel"},
  {"name":"Crunchbase","type":"company","country":"US","role":"Base de données de référence sur les levées de fonds et startups — fondée par Michael Arrington (2007)","episodes":[],"section":"Miroir Brésil","url":"crunchbase.com","platform":"Site officiel"},
  {"name":"CSET (Georgetown)","type":"org","country":"US","role":"Center for Security and Emerging Technology (Université de Georgetown), cité sur les contrôles d'exportation de puces IA","episodes":[3],"section":"Fact-Checking","url":"cset.georgetown.edu","platform":"Portail officiel"},
  {"name":"CSIS","type":"org","country":"US","role":"Center for Strategic and International Studies, think tank cité sur l'acquisition de défense et la Defense Tech","episodes":[3],"section":"Fact-Checking","url":"csis.org","platform":"Portail officiel"},
  {"name":"Cubo Itaú","type":"company","country":"BR","role":"Hub d'entrepreneuriat phare d'Amérique latine et programme AI Native Founders (São Paulo) — créé par Itaú Unibanco et Redpoint eventures","episodes":[],"section":"Miroir Brésil","url":"cubo.network","platform":"Site officiel"},
  {"name":"Cursor","type":"company","episodes":[1,2],"role":"Éditeur de code assisté par IA (Anysphere) — co-fondé par Michael Truell, Sualeh Asif, Arvid Lunnemark et Aman Sanger","url":"cursor.com","platform":"Site officiel","country":"US"},
  {"name":"Piotr Dąbkowski","sortKey":"Dabkowski","type":"person","country":"PL","role":"Co-fondateur et CTO d'ElevenLabs (IA vocale)","episodes":[],"section":"Miroir France","url":"x.com/dabkowski_piotr","platform":"X","links":[{"label":"X","url":"https://x.com/dabkowski_piotr"}]},
  {"name":"Yuri Danilchenko","sortKey":"Danilchenko","type":"person","country":"BR","role":"Co-fondateur et CTO de Latitud","episodes":[],"section":"Miroir Brésil","url":"x.com/YuriDanilchenko","platform":"X","links":[{"label":"X","url":"https://x.com/YuriDanilchenko"}]},
  {"name":"DARPA","type":"org","episodes":[1],"role":"Agence américaine de recherche de défense à l'origine d'Internet","url":"darpa.mil","platform":"Portail officiel","country":"US"},
  {"name":"Databricks","type":"company","country":"US","role":"Plateforme mondiale de données et d'IA d'entreprise (Lakehouse) — co-fondée par Ali Ghodsi, Matei Zaharia, Ion Stoica, Reynold Xin, Patrick Wendell, Andy Konwinski et Arsalan Tavakoli-Shiraji","episodes":[2],"section":"Miroir Brésil","url":"databricks.com","platform":"Site officiel"},
  {"name":"Datamint","type":"company","country":"BR","role":"Startup brésilienne d'IA et d'analytics visuels (Rio de Janeiro) — fondée par Hélio Côrtes Vieira Lopes","episodes":[],"section":"Miroir Brésil","url":"datamint.io","platform":"Site officiel"},
  {"name":"Gustavo Debs","sortKey":"Debs","type":"person","country":"BR","role":"Co-fondateur de NeoSpace et de Zup Innovation","episodes":[],"section":"Miroir Brésil","url":"x.com/gustavoDebs","platform":"X","links":[{"label":"X","url":"https://x.com/gustavoDebs"}]},
  {"name":"Decade","type":"company","country":"BR","role":"Startup IA brésilienne de gestion de patrimoine personnel (seed record 85 M$) — co-fondée par Vitor Olivier","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/company/decade-wealth","platform":"LinkedIn"},
  {"name":"Alexandre Défossez","sortKey":"Defossez","type":"person","country":"FR","role":"Co-fondateur et Chief Science Officer de Gradium (co-créateur de Moshi chez Kyutai)","episodes":[3,4],"section":"Miroir France","url":"x.com/honualx","platform":"X · Site personnel","links":[{"label":"X","url":"https://x.com/honualx"},{"label":"Site personnel","url":"http://ai.honu.io/"}]},
  {"name":"Clément Delangue","sortKey":"Delangue","type":"person","country":"FR-US","role":"Co-fondateur et CEO de Hugging Face (plateforme mondiale de l'IA open-source)","episodes":[2],"section":"Miroir France","url":"x.com/ClementDelangue","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/ClementDelangue"},{"label":"LinkedIn","url":"https://linkedin.com/in/clementdelangue"}]},
  {"name":"Nicolas Dessaigne","sortKey":"Dessaigne","type":"person","episodes":[4],"role":"Partner chez Y Combinator, co-fondateur d'Algolia","url":"x.com/dessaigne","platform":"X","country":"FR-US","links":[{"label":"X","url":"https://x.com/dessaigne"}]},
  {"name":"Dharma AI","type":"company","country":"BR","role":"Startup brésilienne de petits modèles de langage spécialisés (SLM, Rio de Janeiro, spin-off d'EloGroup) — co-fondée par Gabriel Renault, Elisa Mussumeci et Umberto Mancebo","episodes":[],"section":"Miroir Brésil","url":"dharma-ai.com.br","platform":"Site officiel"},
  {"name":"Carlos Diaz","sortKey":"Diaz","type":"person","episodes":[1,2,3,4,5,6],"role":"Co-animateur d'INSIDERS, entrepreneur & hôte de Silicon Carne à San Francisco","url":"x.com/CarlosDiaz","platform":"X · LinkedIn · Blog","country":"FR-US","links":[{"label":"X","url":"https://x.com/CarlosDiaz"},{"label":"LinkedIn","url":"https://linkedin.com/in/carlosdiazprofile"},{"label":"Blog","url":"https://siliconcarne.substack.com/"}]},
  {"name":"Dmitri Dolgov","sortKey":"Dolgov","type":"person","country":"US","role":"Co-CEO de Waymo (pionnier des robotaxis autonomes)","episodes":[6],"url":"x.com/dmitri_dolgov","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/dmitri_dolgov"},{"label":"LinkedIn","url":"https://linkedin.com/in/dmitri-dolgov"}]},
  {"name":"Mario Draghi","sortKey":"Draghi","type":"person","episodes":[2,4],"role":"Auteur du rapport européen sur la compétitivité","url":"en.wikipedia.org/wiki/Mario_Draghi","platform":"Wikipedia","country":"IT","links":[{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Mario_Draghi"}]},
  {"name":"Antonio Duarte","sortKey":"Duarte","type":"person","country":"BR","role":"Co-fondateur de Nekt (Florianópolis)","episodes":[],"section":"Miroir Brésil","url":"nekt.ai","platform":"Nekt","links":[{"label":"Nekt","url":"https://nekt.ai"}]},
  {"name":"Dust","type":"company","country":"FR","role":"Plateforme collaborative d'agents IA d'entreprise multi-modèles (Paris) — co-fondée par Stanislas Polu et Gabriel Hubert","episodes":[],"section":"Miroir France","url":"dust.tt","platform":"Site officiel"},
  {"name":"Dyssonance AI","type":"company","country":"FR-US","role":"Laboratoire d'IA fondé par Jennifer Prendki (ex-Google DeepMind)","episodes":[4],"url":"dyssonance.ai","platform":"Site officiel"},
  {"name":"Martin Eberhard","sortKey":"Eberhard","type":"person","country":"US","role":"Co-fondateur historique et premier CEO de Tesla Motors (2003)","episodes":[2,3],"url":"en.wikipedia.org/wiki/Martin_Eberhard","platform":"Wikipedia","links":[{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Martin_Eberhard"}]},
  {"name":"Elea Data Centers","type":"company","country":"BR","role":"Opérateur brésilien de data centers durables pour l'IA et le cloud — fondé par Alessandro Lombardi","episodes":[2],"section":"Miroir Brésil","url":"eleadatacenters.com","platform":"Site officiel"},
  {"name":"ElevenLabs","type":"company","country":"GB-PL","role":"Leader mondial de la synthèse vocale et de l'IA audio générative — co-fondé par Mati Staniszewski et Piotr Dąbkowski","episodes":[],"section":"Miroir France","url":"elevenlabs.io","platform":"Site officiel"},
  {"name":"Eli Lilly","type":"company","country":"US","role":"Groupe pharmaceutique américain (Mounjaro, Zepbound), cité sur la rentabilité comparée à l'IA — fondé par Eli Lilly (1876)","episodes":[2],"section":"Fact-Checking","url":"lilly.com","platform":"Site officiel"},
  {"name":"Larry Ellison","sortKey":"Ellison","type":"person","country":"US","role":"Co-fondateur et CTO d'Oracle","episodes":[2],"section":"Miroir Brésil","url":"en.wikipedia.org/wiki/Larry_Ellison","platform":"Wikipedia","links":[{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Larry_Ellison"}]},
  {"name":"Embraer","type":"company","country":"BR","role":"Constructeur aéronautique brésilien (détection de drones par IA, Prix Finep, São José dos Campos) — fondé en 1969 sous l'impulsion d'Ozires Silva","episodes":[3],"section":"Miroir Brésil","url":"embraer.com","platform":"Site officiel"},
  {"name":"Endeavor Brasil","type":"org","country":"BR","role":"Réseau d'accompagnement d'entrepreneurs à forte croissance (programme Scale-Up au Brésil)","episodes":[4],"section":"Miroir Brésil","url":"endeavor.org.br","platform":"Portail officiel"},
  {"name":"Enter","type":"company","country":"BR","role":"Licorne brésilienne d'IA juridique (ex-Talisman), gestion de contentieux de masse (São Paulo) — co-fondée par Mateus Costa-Ribeiro","episodes":[],"section":"Miroir Brésil","url":"getenter.ai","platform":"Site officiel"},
  {"name":"Entrepreneurs First","type":"company","country":"GB","role":"Investisseur de talents et opérateur du programme The Bridge à San Francisco — co-fondé par Matt Clifford et Alice Bentinck","episodes":[4],"section":"Fact-Checking","url":"joinef.com","platform":"Site officiel"},
  {"name":"Fairchild Semiconductor","type":"company","country":"US","role":"Pionnier historique du silicium dans la Silicon Valley (financé par la défense US) — fondé en 1957 par les « Traitorous Eight » (dont Robert Noyce et Gordon Moore)","episodes":[1],"url":"web.archive.org/web/2017/https://www.fairchildsemi.com/","platform":"Site officiel (archive)"},
  {"name":"FAPESP","type":"org","country":"BR","role":"Fondation de soutien à la recherche de l'État de São Paulo, co-pilote du C4AI avec l'USP et IBM","episodes":[],"section":"Miroir Brésil","url":"fapesp.br","platform":"Portail officiel"},
  {"name":"Federal Trade Commission (FTC)","type":"org","episodes":[1,2,3,6],"role":"Agence fédérale américaine de concurrence et d'antitrust","url":"ftc.gov","platform":"Portail officiel","country":"US"},
  {"name":"Feixe Labs","type":"company","country":"BR","role":"Startup brésilienne d'IA issue de l'écosystème CEIA-UFG (Goiânia)","episodes":[],"section":"Miroir Brésil","url":"feixe.ai","platform":"Site officiel"},
  {"name":"Renato Ferreira","sortKey":"Ferreira","type":"person","country":"BR","role":"Co-fondateur de Tess AI (Rio de Janeiro)","episodes":[6],"section":"Miroir Brésil","url":"pareto.io/en/sobre-nos","platform":"Pareto / Tess AI","links":[{"label":"Pareto / Tess AI","url":"https://pareto.io/en/sobre-nos"}]},
  {"name":"FGV — Fundação Getulio Vargas","type":"org","country":"BR","role":"Institution de référence en mathématiques appliquées (EMAp), droit numérique et IA (Rio / SP)","episodes":[],"section":"Miroir Brésil","url":"portal.fgv.br","platform":"Portail officiel"},
  {"name":"FIAP","type":"org","country":"BR","role":"École supérieure brésilienne de technologie, data science et IA (São Paulo)","episodes":[],"section":"Miroir Brésil","url":"fiap.com.br","platform":"Portail officiel"},
  {"name":"Finep","type":"org","country":"BR","role":"Agence fédérale brésilienne de financement de l'innovation (~R$ 6 Md réservés aux projets IA dans le PBIA)","episodes":[1,3],"section":"Miroir Brésil","url":"finep.gov.br","platform":"Portail officiel"},
  {"name":"Forter","type":"company","country":"IL-US","role":"Plateforme antifraude et analytique e-commerce citée sur le commerce agentique — co-fondée par Michael Reitblat, Liron Damri et Alon Shemesh","episodes":[],"section":"Miroir Brésil","url":"forter.com","platform":"Site officiel"},
  {"name":"Founders Fund","type":"company","episodes":[2,3],"role":"Fonds de capital-risque majeur de la Silicon Valley — co-fondé par Peter Thiel, Ken Howery et Luke Nosek","url":"foundersfund.com","platform":"Site officiel","country":"US"},
  {"name":"FoundLab","type":"company","country":"BR","role":"Startup brésilienne de gouvernance, conformité et sécurité IA — fondée par Alex Bolson","episodes":[],"section":"Miroir Brésil","url":"linkedin.com/company/foundlab","platform":"LinkedIn"},
  {"name":"Renato Freitas","sortKey":"Freitas","type":"person","country":"BR","role":"Co-fondateur de 99 (mobilité urbaine, Brésil)","episodes":[6],"section":"Miroir Brésil","url":"99app.com","platform":"99","links":[{"label":"99","url":"https://99app.com"}]},
  {"name":"Andrio Frizon","sortKey":"Frizon","type":"person","country":"BR","role":"Co-fondateur de Nekt (Florianópolis)","episodes":[],"section":"Miroir Brésil","url":"nekt.ai","platform":"Nekt","links":[{"label":"Nekt","url":"https://nekt.ai"}]},
  {"name":"Future of Life Institute","type":"org","episodes":[1,5],"role":"Institut consacré à la gouvernance des technologies de rupture","url":"futureoflife.org","platform":"Portail officiel","country":"US"},
  {"name":"Gabriel","type":"company","country":"BR","role":"Startup brésilienne de Physical AI et caméras intelligentes de sécurité urbaine (Rio de Janeiro) — co-fondée par Erick Coser","episodes":[],"section":"Miroir Brésil","url":"gabriel.com.br","platform":"Site officiel"},
  {"name":"Fernando Gadotti","sortKey":"Gadotti","type":"person","country":"BR","role":"Co-fondateur et CEO de Tako (agents IA RH, CB Insights AI 100)","episodes":[],"section":"Miroir Brésil","url":"x.com/fgadotti","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/fgadotti"},{"label":"LinkedIn","url":"https://br.linkedin.com/in/fgadotti"}]},
  {"name":"Marcos Galperin","sortKey":"Galperin","type":"person","country":"AR","role":"Fondateur de Mercado Livre (Mercado Libre)","episodes":[],"section":"Miroir Brésil","url":"x.com/marcos_galperin","platform":"X","links":[{"label":"X","url":"https://x.com/marcos_galperin"}]},
  {"name":"Gartner","type":"company","country":"US","role":"Cabinet mondial de recherche et d'analyse technologique (Hype Cycle GenAI) — fondé par Gideon Gartner (1979)","episodes":[2,4],"section":"Fact-Checking","url":"gartner.com","platform":"Site officiel"},
  {"name":"Bill Gates","sortKey":"Gates","type":"person","country":"US","role":"Co-fondateur de Microsoft","episodes":[2],"section":"Miroir Brésil","url":"x.com/BillGates","platform":"X · LinkedIn · Blog","links":[{"label":"X","url":"https://x.com/BillGates"},{"label":"LinkedIn","url":"https://linkedin.com/in/williamhgates"},{"label":"Blog","url":"https://www.gatesnotes.com/"}]},
  {"name":"Timnit Gebru","sortKey":"Gebru","type":"person","country":"US","role":"Chercheuse en éthique de l'IA, fondatrice de DAIR et co-auteure de « Stochastic Parrots » (2021)","episodes":[6],"section":"Fact-Checking","url":"x.com/timnitGebru","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/timnitGebru"},{"label":"LinkedIn","url":"https://linkedin.com/in/timnit-gebru-7b3b407"}]},
  {"name":"Nathan Gettings","sortKey":"Gettings","type":"person","country":"US","role":"Co-fondateur de Palantir Technologies","episodes":[3],"url":"en.wikipedia.org/wiki/Nathan_Gettings","platform":"Wikipedia","links":[{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Nathan_Gettings"}]},
  {"name":"Ali Ghodsi","sortKey":"Ghodsi","type":"person","country":"SE-US","role":"Co-fondateur et CEO de Databricks","episodes":[2],"section":"Miroir Brésil","url":"x.com/alighodsi","platform":"X · Page personnelle","links":[{"label":"X","url":"https://x.com/alighodsi"},{"label":"Page personnelle","url":"https://people.eecs.berkeley.edu/~alig/"}]},
  {"name":"GitLab","type":"company","country":"US","role":"Plateforme DevSecOps citée sur le paradoxe de productivité du code IA — co-fondée par Dmitriy Zaporozhets et Sid Sijbrandij","episodes":[1],"section":"Fact-Checking","url":"about.gitlab.com","platform":"Site officiel"},
  {"name":"Goldman Sachs","type":"company","episodes":[6],"role":"Banque d'investissement évaluant l'impact des agents IA sur la productivité sectorielle — fondée par Marcus Goldman et Samuel Sachs (1869)","url":"goldmansachs.com","platform":"Site officiel","country":"US"},
  {"name":"Renato Couto Gomes","sortKey":"Gomes","type":"person","country":"BR","role":"Co-fondateur de Pix Force (vision par ordinateur & IA industrielle)","episodes":[],"section":"Miroir Brésil","url":"x.com/rcoutogomes","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/rcoutogomes"},{"label":"LinkedIn","url":"https://br.linkedin.com/in/renato-couto-gomes-6681581"}]},
  {"name":"Google DeepMind","type":"company","episodes":[1,2,4,5],"role":"Division de recherche fondamentale en IA d'Alphabet (AlphaFold, Gemini) — co-fondée par Demis Hassabis, Shane Legg et Mustafa Suleyman","url":"deepmind.google","platform":"Site officiel","country":"GB-US"},
  {"name":"Google for Startups Campus","type":"org","country":"BR","role":"Campus d'accompagnement et d'accélération de startups de Google à São Paulo","episodes":[4],"section":"Miroir Brésil","url":"startup.google.com","platform":"Portail officiel"},
  {"name":"Gina Gotthilf","sortKey":"Gotthilf","type":"person","country":"BR","role":"Co-fondatrice de Latitud (accélérateur et VC latino-américain)","episodes":[],"section":"Miroir Brésil","url":"x.com/ginag","platform":"X","links":[{"label":"X","url":"https://x.com/ginag"}]},
  {"name":"Gradium","type":"company","country":"FR","role":"Startup parisienne d'IA vocale temps réel, 1re spin-off de Kyutai (70 M$ seed, déc. 2025) — co-fondée par Neil Zeghidour, Laurent Mazaré, Alexandre Défossez et Olivier Teboul","episodes":[3,4],"section":"Miroir France","url":"gradium.ai","platform":"Site officiel"},
  {"name":"Paul Graham","sortKey":"Graham","type":"person","episodes":[4],"role":"Co-fondateur de Y Combinator et essayiste","url":"x.com/paulg","platform":"X · LinkedIn · Blog","country":"US","links":[{"label":"X","url":"https://x.com/paulg"},{"label":"LinkedIn","url":"https://linkedin.com/in/paul-graham-899452316"},{"label":"Blog","url":"https://paulgraham.com/"}]},
  {"name":"Graviq AI Workforce","type":"company","country":"BR","role":"Plateforme brésilienne d'agents IA opérationnels pour PME (Curitiba)","episodes":[],"section":"Miroir Brésil","url":"graviq.com.br","platform":"Site officiel"},
  {"name":"Matt Grimm","sortKey":"Grimm","type":"person","country":"US","role":"Co-fondateur et COO d'Anduril Industries","episodes":[3],"url":"x.com/mttgrmm","platform":"X","links":[{"label":"X","url":"https://x.com/mttgrmm"}]},
  {"name":"Delphine Groll","sortKey":"Groll","type":"person","country":"FR","role":"Co-fondatrice de Nabla (assistant IA des médecins)","episodes":[],"section":"Miroir France","url":"x.com/delphinegroll","platform":"X","links":[{"label":"X","url":"https://x.com/delphinegroll"}]},
  {"name":"Daniel Gross","sortKey":"Gross","type":"person","country":"IL-US","role":"Co-fondateur de Safe Superintelligence (SSI)","episodes":[4,5],"url":"x.com/danielgross","platform":"X · Site personnel","links":[{"label":"X","url":"https://x.com/danielgross"},{"label":"Site personnel","url":"https://danielgross.com/"}]},
  {"name":"Daniel Guinezi","sortKey":"Guinezi","type":"person","country":"BR","role":"Co-fondateur et CEO d'Uncover (IA de mesure et d'optimisation marketing)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/daniel-guinezi","platform":"LinkedIn","links":[{"label":"LinkedIn","url":"https://br.linkedin.com/in/daniel-guinezi"}]},
  {"name":"Lucy Guo","sortKey":"Guo","type":"person","country":"US","role":"Co-fondatrice de Scale AI","episodes":[2],"section":"Miroir Brésil","url":"x.com/lucy_guo","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/lucy_guo"},{"label":"LinkedIn","url":"https://linkedin.com/in/lucy-guo-a7804955"}]},
  {"name":"Florian Hagenbuch","sortKey":"Hagenbuch","type":"person","country":"BR","role":"Co-fondateur de Loft et de Canary","episodes":[3],"section":"Miroir Brésil","url":"canary.com.br","platform":"Canary / Loft","links":[{"label":"Canary / Loft","url":"https://canary.com.br"}]},
  {"name":"Demis Hassabis","sortKey":"Hassabis","type":"person","episodes":[1,5],"role":"Fondateur & PDG de Google DeepMind, Prix Nobel de Chimie 2024","url":"x.com/demishassabis","platform":"X · LinkedIn","country":"GB","links":[{"label":"X","url":"https://x.com/demishassabis"},{"label":"LinkedIn","url":"https://linkedin.com/in/demishassabis"}]},
  {"name":"Helsing","type":"company","country":"DE","role":"Champion européen de la Defense Tech et de l'IA de défense (Munich / Londres / Paris) — co-fondé par Torsten Reil, Gundbert Scherf et Niklas Köhler","episodes":[3],"section":"Miroir France","url":"helsing.ai","platform":"Site officiel"},
  {"name":"Dan Hendrycks","sortKey":"Hendrycks","type":"person","episodes":[5],"role":"Directeur du Center for AI Safety (CAIS)","url":"x.com/hendrycks","platform":"X · LinkedIn · Blog","country":"US","links":[{"label":"X","url":"https://x.com/hendrycks"},{"label":"LinkedIn","url":"https://linkedin.com/in/dan-hendrycks-04062395"},{"label":"Blog","url":"https://newsletter.safe.ai/"}]},
  {"name":"Britaldo Hernandez","sortKey":"Hernandez","type":"person","country":"BR","role":"Fondateur et CEO de Solinftec (Physical AI & robotique agricole)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/britaldo-hernandez-00577815a","platform":"LinkedIn","links":[{"label":"LinkedIn","url":"https://br.linkedin.com/in/britaldo-hernandez-00577815a"}]},
  {"name":"Álvaro Martínez Higes","sortKey":"Martinez Higes","type":"person","country":"ES","role":"Co-fondateur et CEO de Luzia (assistant IA grand public sur WhatsApp, premier marché au Brésil)","episodes":[1,6],"section":"Miroir Brésil","url":"luzia.com","platform":"Luzia","links":[{"label":"Luzia","url":"https://luzia.com"}]},
  {"name":"Geoffrey Hinton","sortKey":"Hinton","type":"person","episodes":[5],"role":"Prix Turing et Prix Nobel de Physique 2024","url":"x.com/geoffreyhinton","platform":"X · Page personnelle","country":"GB-CA","links":[{"label":"X","url":"https://x.com/geoffreyhinton"},{"label":"Page personnelle","url":"https://www.cs.toronto.edu/~hinton/"}]},
  {"name":"Xiao Hong","sortKey":"Xiao","type":"person","country":"CN-SG","role":"Co-fondateur et CEO de Manus (Butterfly Effect)","episodes":[6],"section":"Miroir Brésil","url":"manus.im","platform":"Manus","links":[{"label":"Manus","url":"https://manus.im"}]},
  {"name":"Ben Horowitz","sortKey":"Horowitz","type":"person","episodes":[3],"role":"Co-fondateur d'Andreessen Horowitz (a16z)","url":"x.com/bhorowitz","platform":"X","country":"US","links":[{"label":"X","url":"https://x.com/bhorowitz"}]},
  {"name":"Ken Howery","sortKey":"Howery","type":"person","country":"US","role":"Co-fondateur de PayPal et de Founders Fund","episodes":[2,3],"url":"x.com/KenHowery","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/KenHowery"},{"label":"LinkedIn","url":"https://linkedin.com/in/kenhowery"}]},
  {"name":"Jensen Huang","sortKey":"Huang","type":"person","country":"US","role":"Co-fondateur et CEO de NVIDIA (architecte de l'infrastructure GPU de l'IA)","episodes":[1,2,3],"url":"x.com/JensenHuang","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/JensenHuang"},{"label":"LinkedIn","url":"https://linkedin.com/in/jenhsunhuang"}]},
  {"name":"Huawei","type":"company","country":"CN","role":"Géant chinois des télécoms et des puces IA (série Ascend) face aux contrôles d'exportation US — fondé par Ren Zhengfei","episodes":[3],"section":"Fact-Checking","url":"huawei.com","platform":"Site officiel"},
  {"name":"Gabriel Hubert","sortKey":"Hubert","type":"person","country":"FR","role":"Co-fondateur de Dust (plateforme d'agents IA d'entreprise, Paris)","episodes":[],"section":"Miroir France","url":"x.com/gabhubert","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/gabhubert"},{"label":"LinkedIn","url":"https://fr.linkedin.com/in/gabhubert"}]},
  {"name":"Hugging Face","type":"company","episodes":[2],"role":"Plateforme collaborative mondiale de modèles IA open-source — co-fondée par Clément Delangue, Julien Chaumond et Thomas Wolf","url":"huggingface.co","platform":"Site officiel","country":"FR-US"},
  {"name":"Chris Hughes","sortKey":"Hughes","type":"person","country":"US","role":"Co-fondateur de Facebook / Meta","episodes":[1,2],"url":"x.com/chrishughes","platform":"X · Blog","links":[{"label":"X","url":"https://x.com/chrishughes"},{"label":"Blog","url":"https://chrishughes.substack.com/"}]},
  {"name":"Human Rights Watch","type":"org","country":"INT","role":"Organisation internationale des droits humains citée sur le vide juridique des armes autonomes","episodes":[3],"section":"Fact-Checking","url":"hrw.org","platform":"Portail officiel"},
  {"name":"IBGE","type":"org","country":"BR","role":"Institut brésilien de géographie et de statistique (population 214,2 M au 1er juillet 2026)","episodes":[],"section":"Miroir Brésil","url":"ibge.gov.br","platform":"Portail officiel"},
  {"name":"IBM","type":"company","country":"US","role":"Groupe informatique historique et co-fondateur du C4AI (USP / IBM / FAPESP à São Paulo) — issu de CTR (Charles Ranlett Flint, 1911 ; Thomas J. Watson Sr.)","episodes":[],"section":"Miroir Brésil","url":"ibm.com","platform":"Site officiel"},
  {"name":"IDRIS-CNRS (Jean Zay)","type":"org","country":"FR","role":"Centre national de calcul du CNRS hébergeant le supercalculateur Jean Zay (Paris-Saclay)","episodes":[2],"section":"Miroir France","url":"http://www.idris.fr/","platform":"Portail officiel"},
  {"name":"iFood","type":"company","country":"BR","role":"Plateforme brésilienne leader de livraison et d'IA logistique — co-fondée par Patrick Sigrist, Eduardo Baer, Guilherme Bonifácio et Felipe Fioravante (2011)","episodes":[3],"section":"Miroir Brésil","url":"ifood.com.br","platform":"Site officiel"},
  {"name":"Fabio Igel","sortKey":"Igel","type":"person","country":"BR","role":"Co-fondateur de Monashees (fonds VC brésilien)","episodes":[],"section":"Miroir Brésil","url":"monashees.com","platform":"Monashees","links":[{"label":"Monashees","url":"https://monashees.com"}]},
  {"name":"IMPA / IMPA Tech","type":"org","country":"BR","role":"Institut de mathématiques pures et appliquées et licence mathématiques & IA (Rio de Janeiro)","episodes":[],"section":"Miroir Brésil","url":"impa.br","platform":"Portail officiel"},
  {"name":"INIA — Instituto Nacional de Inteligência Artificial","type":"org","country":"BR","role":"Institut national brésilien d'IA adossé au CIn-UFPE et à Porto Digital (Recife)","episodes":[1],"section":"Miroir Brésil","url":"inia.org.br","platform":"Portail officiel"},
  {"name":"Inner AI","type":"company","country":"BR","role":"Plateforme brésilienne d'IA générative pour entreprises (São Paulo) — co-fondée par Pedro Salles et Eduardo Mitelman","episodes":[6],"section":"Miroir Brésil","url":"innerai.com","platform":"Site officiel"},
  {"name":"Inovabra Habitat","type":"org","country":"BR","role":"Hub d'innovation et de co-innovation corporate opéré par Bradesco à São Paulo","episodes":[4],"section":"Miroir Brésil","url":"inovabra.com.br","platform":"Portail officiel"},
  {"name":"Inria","type":"org","country":"FR","role":"Institut national de recherche en sciences et technologies du numérique, pilote recherche IA","episodes":[],"section":"Miroir France","url":"inria.fr","platform":"Portail officiel"},
  {"name":"INSEE","type":"org","country":"FR","role":"Institut national de la statistique et des études économiques (enquêtes adoption IA en France)","episodes":[],"section":"Miroir France","url":"insee.fr","platform":"Portail officiel"},
  {"name":"Insper","type":"org","country":"BR","role":"École supérieure d'ingénierie, data science et IA (São Paulo)","episodes":[],"section":"Miroir Brésil","url":"insper.edu.br","platform":"Portail officiel"},
  {"name":"Instinct","type":"company","country":"US","role":"Assistant personnel IA viral sur WhatsApp (sauvé sur WhatsApp au Brésil par le CADE) et appli mobile — fondé par Noah Shinn","episodes":[6],"section":"Miroir Brésil","url":"instinct.com","platform":"Site officiel"},
  {"name":"Institut Polytechnique de Paris & Hi! PARIS","type":"org","country":"FR","role":"Pôle Grandes Écoles (X, ENSAE, Télécom Paris) et centre IA Hi! PARIS avec HEC Paris (Saclay)","episodes":[],"section":"Miroir France","url":"ip-paris.fr","platform":"Portail officiel"},
  {"name":"Institut PR[AI]RIE-PSAI","type":"org","country":"FR","role":"Institut interdisciplinaire d'IA à Paris (ENS-PSL, CNRS, Inria, Univ. Paris Cité — IA-Cluster)","episodes":[],"section":"Miroir France","url":"prairie-psai.fr","platform":"Portail officiel"},
  {"name":"Intel","type":"company","country":"US","role":"Pionnier américain des microprocesseurs issu de Fairchild Semiconductor — co-fondé par Gordon Moore et Robert Noyce (1968)","episodes":[1],"url":"intel.com","platform":"Site officiel"},
  {"name":"Michael Intrator","sortKey":"Intrator","type":"person","country":"US","role":"Co-fondateur et CEO de CoreWeave (cloud GPU spécialisé IA)","episodes":[2],"url":"linkedin.com/in/michael-intrator-2383aa57","platform":"LinkedIn","links":[{"label":"LinkedIn","url":"https://linkedin.com/in/michael-intrator-2383aa57"}]},
  {"name":"ITA — Instituto Tecnológico de Aeronáutica","type":"org","country":"BR","role":"Grande école fédérale d'ingénierie de pointe et IA embarquée (São José dos Campos)","episodes":[],"section":"Miroir Brésil","url":"www.ita.br","platform":"Portail officiel"},
  {"name":"Jefferies","type":"company","country":"US","role":"Banque d'investissement citée sur le consensus CapEx des hyperscalers US — fondée par Boyd Jefferies (1962)","episodes":[2],"section":"Miroir Brésil","url":"jefferies.com","platform":"Site officiel"},
  {"name":"Juan Jensen","sortKey":"Jensen","type":"person","country":"BR","role":"Co-fondateur de 4intelligence (intelligence décisionnelle IA, Brésil)","episodes":[],"section":"Miroir Brésil","url":"x.com/Juan_Jensen","platform":"X","links":[{"label":"X","url":"https://x.com/Juan_Jensen"}]},
  {"name":"Steve Jobs","sortKey":"Jobs","type":"person","country":"US","role":"Co-fondateur d'Apple (1955–2011)","episodes":[4],"url":"en.wikipedia.org/wiki/Steve_Jobs","platform":"Wikipedia","links":[{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Steve_Jobs"}]},
  {"name":"Sylvain Joyeux","sortKey":"Joyeux","type":"person","country":"FR-BR","role":"Co-fondateur et CTO de TideWise (robotique maritime autonome)","episodes":[],"section":"Miroir Brésil","url":"tidewise.io/en/quem-somos","platform":"TideWise","links":[{"label":"TideWise","url":"https://tidewise.io/en/quem-somos"}]},
  {"name":"Cristina Junqueira","sortKey":"Junqueira","type":"person","country":"BR","role":"Co-fondatrice de Nubank","episodes":[1,3],"section":"Miroir Brésil","url":"x.com/junqueira_cris","platform":"X · Site personnel","links":[{"label":"X","url":"https://x.com/junqueira_cris"},{"label":"Site personnel","url":"https://crisjunqueira.com.br/"}]},
  {"name":"Vinícius Justo","sortKey":"Justo","type":"person","country":"BR","role":"Co-fondateur de Nekt (Florianópolis)","episodes":[],"section":"Miroir Brésil","url":"nekt.ai","platform":"Nekt","links":[{"label":"Nekt","url":"https://nekt.ai"}]},
  {"name":"Gabriel Bayomi Tinoco Kalejaiye","sortKey":"Kalejaiye","type":"person","country":"BR-US","role":"Co-fondateur et CEO d'Openlayer (gouvernance IA, ex-Apple)","episodes":[],"section":"Miroir Brésil","url":"openlayer.com/about","platform":"Openlayer","links":[{"label":"Openlayer","url":"https://openlayer.com/about"}]},
  {"name":"Eiso Kant","sortKey":"Kant","type":"person","country":"NL","role":"Co-fondateur et co-CEO / CTO de Poolside (modèles IA de génie logiciel)","episodes":[],"section":"Miroir France","url":"x.com/eisokant","platform":"X","links":[{"label":"X","url":"https://x.com/eisokant"}]},
  {"name":"Alex Karp","sortKey":"Karp","type":"person","country":"US","role":"Co-fondateur et CEO de Palantir Technologies (IA défense & data)","episodes":[3],"url":"en.wikipedia.org/wiki/Alex_Karp","platform":"Wikipedia","links":[{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Alex_Karp"}]},
  {"name":"Kaszek","type":"company","country":"BR","role":"Principal fonds de capital-risque d'Amérique latine (fonds early-stage record de 650 M$) — co-fondé par Hernán Kazah et Nicolás Szekasy","episodes":[],"section":"Miroir Brésil","url":"kaszek.com","platform":"Site officiel"},
  {"name":"Hernán Kazah","sortKey":"Kazah","type":"person","country":"BR","role":"Co-fondateur de Kaszek (principal fonds VC d'Amérique latine)","episodes":[],"section":"Miroir Brésil","url":"uy.linkedin.com/in/hernan-kazah-95810","platform":"LinkedIn","links":[{"label":"LinkedIn","url":"https://uy.linkedin.com/in/hernan-kazah-95810"}]},
  {"name":"Alex Kendall","sortKey":"Kendall","type":"person","country":"GB","role":"Co-fondateur et CEO de Wayve (conduite autonome par IA embarquée)","episodes":[6],"section":"Miroir France","url":"x.com/alexgkendall","platform":"X · Site personnel","links":[{"label":"X","url":"https://x.com/alexgkendall"},{"label":"Site personnel","url":"https://alexgkendall.com/"}]},
  {"name":"Lina Khan","sortKey":"Khan","type":"person","episodes":[1,2,3],"role":"Présidente de la Federal Trade Commission (FTC)","url":"x.com/linamkhan","platform":"X","country":"US","links":[{"label":"X","url":"https://x.com/linamkhan"}]},
  {"name":"Robert Klein","sortKey":"Klein","type":"person","country":"FR","role":"Fondateur de Voltalia (énergies renouvelables, France / Brésil)","episodes":[2],"section":"Miroir Brésil","url":"https://www.linkedin.com/company/voltalia","platform":"LinkedIn","links":[{"label":"LinkedIn","url":"https://www.linkedin.com/company/voltalia"}]},
  {"name":"Niklas Köhler","sortKey":"Kohler","type":"person","country":"DE","role":"Co-fondateur et président d'Helsing (IA de défense européenne)","episodes":[3],"section":"Miroir France","url":"helsing.ai","platform":"Helsing","links":[{"label":"Helsing","url":"https://helsing.ai"}]},
  {"name":"Kunumi","type":"company","country":"BR","role":"Spin-off d'IA de l'UFMG (Belo Horizonte), acquise par Bradesco en 2024 — co-fondée par Nívio Ziviani et Alberto Colares","episodes":[],"section":"Miroir Brésil","url":"kunumi.com","platform":"Site officiel"},
  {"name":"Kyutai","type":"org","country":"FR","role":"Laboratoire IA open-science à but non lucratif, créateur de Moshi et de la spin-off Gradium (Paris)","episodes":[],"section":"Miroir France","url":"kyutai.org","platform":"Portail officiel"},
  {"name":"Timothée Lacroix","sortKey":"Lacroix","type":"person","country":"FR","role":"Co-fondateur et CTO de Mistral AI (Paris)","episodes":[],"section":"Miroir France","url":"x.com/tlacroix6","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/tlacroix6"},{"label":"LinkedIn","url":"https://fr.linkedin.com/in/timothee-lacroix-59517977"}]},
  {"name":"Ariel Lambrecht","sortKey":"Lambrecht","type":"person","country":"BR","role":"Co-fondateur de 99 (mobilité urbaine, Brésil)","episodes":[6],"section":"Miroir Brésil","url":"99app.com","platform":"99","links":[{"label":"99","url":"https://99app.com"}]},
  {"name":"Gabriel Lameirinhas","sortKey":"Lameirinhas","type":"person","country":"BR","role":"Co-fondateur de Tractian (licorne brésilienne d'IA industrielle)","episodes":[],"section":"Miroir Brésil","url":"linkedin.com/in/glameirinhas","platform":"LinkedIn","links":[{"label":"LinkedIn","url":"https://linkedin.com/in/glameirinhas"}]},
  {"name":"Guillaume Lample","sortKey":"Lample","type":"person","country":"FR","role":"Co-fondateur et Chief Scientist de Mistral AI (Paris)","episodes":[],"section":"Miroir France","url":"x.com/GuillaumeLample","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/GuillaumeLample"},{"label":"LinkedIn","url":"https://fr.linkedin.com/in/guillaume-lample-7821095b"}]},
  {"name":"Lastro","type":"company","country":"BR","role":"Startup brésilienne d'IA dédiée au marché immobilier (assistant Lais, São Paulo) — co-fondée par Allan Paladino","episodes":[],"section":"Miroir Brésil","url":"lastro.co","platform":"Site officiel"},
  {"name":"Latitud","type":"company","country":"BR","role":"Accélérateur et fonds early-stage, équivalent latino-américain de Y Combinator (São Paulo) — co-fondé par Brian Requarth, Gina Gotthilf et Yuri Danilchenko","episodes":[],"section":"Miroir Brésil","url":"latitud.com","platform":"Site officiel"},
  {"name":"Arnaud Laurent","sortKey":"Laurent","type":"person","country":"FR","role":"Co-fondateur d'OVNI Capital","episodes":[2],"url":"x.com/ao_laurent","platform":"X","links":[{"label":"X","url":"https://x.com/ao_laurent"}]},
  {"name":"Alexandre Lebrun","sortKey":"Lebrun","type":"person","country":"FR","role":"Co-fondateur de Nabla (assistant IA des médecins)","episodes":[],"section":"Miroir France","url":"fr.linkedin.com/in/alexandrelebrun","platform":"LinkedIn","links":[{"label":"LinkedIn","url":"https://fr.linkedin.com/in/alexandrelebrun"}]},
  {"name":"Yann LeCun","sortKey":"LeCun","type":"person","episodes":[1,4,5,6],"role":"Ex-Chief AI Scientist chez Meta, Prix Turing, promoteur des World Models (JEPA)","url":"x.com/ylecun","platform":"X · LinkedIn · Site personnel","country":"FR-US","links":[{"label":"X","url":"https://x.com/ylecun"},{"label":"LinkedIn","url":"https://linkedin.com/in/yann-lecun"},{"label":"Site personnel","url":"http://yann.lecun.com/"}]},
  {"name":"Shane Legg","sortKey":"Legg","type":"person","country":"GB","role":"Co-fondateur et Chief AGI Scientist de Google DeepMind","episodes":[1,4,5],"url":"x.com/ShaneLegg","platform":"X","links":[{"label":"X","url":"https://x.com/ShaneLegg"}]},
  {"name":"Jan Leike","sortKey":"Leike","type":"person","episodes":[5],"role":"VP AI Safety chez Anthropic, ex-Superalignment Co-Lead OpenAI","url":"x.com/janleike","platform":"X · Site personnel","country":"DE-US","links":[{"label":"X","url":"https://x.com/janleike"},{"label":"Site personnel","url":"https://jan.leike.name/"}]},
  {"name":"Lara Lemann","sortKey":"Lemann","type":"person","country":"BR","role":"Co-fondatrice et Managing Partner de Maya Capital (São Paulo)","episodes":[],"section":"Miroir Brésil","url":"maya.capital","platform":"Maya Capital","links":[{"label":"Maya Capital","url":"https://maya.capital"}]},
  {"name":"Julien Lemoine","sortKey":"Lemoine","type":"person","country":"FR","role":"Co-fondateur d'Algolia","episodes":[4],"url":"x.com/jlemoine_algo","platform":"X","links":[{"label":"X","url":"https://x.com/jlemoine_algo"}]},
  {"name":"Nelson Leoni","sortKey":"Leoni","type":"person","country":"BR","role":"Co-fondateur et CEO de WideLabs (fonderie d'IA souveraine Amazônia IA)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/nelsonleoni","platform":"LinkedIn","links":[{"label":"LinkedIn","url":"https://br.linkedin.com/in/nelsonleoni"}]},
  {"name":"Lero","type":"company","country":"BR","role":"Startup brésilienne d'agents vocaux IA en portugais brésilien (Rio de Janeiro)","episodes":[6],"section":"Miroir Brésil","url":"linkedin.com/company/lero-ai","platform":"LinkedIn"},
  {"name":"Max Levchin","sortKey":"Levchin","type":"person","country":"US","role":"Co-fondateur de PayPal et fondateur d'Affirm","episodes":[3],"url":"x.com/mlevchin","platform":"X · LinkedIn · Site personnel","links":[{"label":"X","url":"https://x.com/mlevchin"},{"label":"LinkedIn","url":"https://linkedin.com/in/maxlevchin"},{"label":"Site personnel","url":"https://levchin.com/"}]},
  {"name":"Daniel Levy","sortKey":"Levy","type":"person","country":"FR-US","role":"Co-fondateur et Chief Scientist de Safe Superintelligence (SSI)","episodes":[4,5],"url":"x.com/daniellevy__","platform":"X · Page personnelle","links":[{"label":"X","url":"https://x.com/daniellevy__"},{"label":"Page personnelle","url":"https://cs.stanford.edu/~danilevy/"}]},
  {"name":"Forrest Li","sortKey":"Li","type":"person","country":"SG","role":"Fondateur et CEO de Sea Limited (maison-mère de Shopee)","episodes":[6],"section":"Miroir Brésil","url":"en.wikipedia.org/wiki/Forrest_Li","platform":"Wikipedia","links":[{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Forrest_Li"}]},
  {"name":"Mat Liber","sortKey":"Liber","type":"person","episodes":[1],"role":"Entrepreneur, podcasteur et producteur Tech (Intervenant INSIDERS #1)","url":"","platform":"","country":"FR-US"},
  {"name":"Marcelo Lima","sortKey":"Lima","type":"person","country":"BR","role":"Partner chez Monashees (fonds VC brésilien historique)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/marcelo-lima-78106b17","platform":"LinkedIn","links":[{"label":"LinkedIn","url":"https://br.linkedin.com/in/marcelo-lima-78106b17"}]},
  {"name":"Jessica Livingston","sortKey":"Livingston","type":"person","country":"US","role":"Co-fondatrice de Y Combinator","episodes":[1,2,4],"url":"x.com/jesslivingston","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/jesslivingston"},{"label":"LinkedIn","url":"https://linkedin.com/in/jessicalivingston1"}]},
  {"name":"Localiza","type":"company","country":"BR","role":"Leader brésilien de la location de véhicules connecté à Meta Muse — co-fondé par Salim Mattar, Eugênio Mattar, Antônio Cláudio Brandão Resende et Flávio Brandão Resende","episodes":[6],"section":"Miroir Brésil","url":"localiza.com","platform":"Site officiel"},
  {"name":"Lockheed Martin","type":"company","country":"US","role":"Premier groupe mondial d'aérospatiale et de défense, acteur historique des contrats FAR du Pentagone — issu de Lockheed (Allan & Malcolm Loughead) et Martin (Glenn L. Martin)","episodes":[3],"section":"Fact-Checking","url":"lockheedmartin.com","platform":"Site officiel"},
  {"name":"Nicolás Loeff","sortKey":"Loeff","type":"person","country":"UY","role":"Co-fondateur et CTO de Zapia (PhD, assistant IA sur WhatsApp)","episodes":[1,3,6],"section":"Miroir Brésil","url":"x.com/loeff","platform":"X","links":[{"label":"X","url":"https://x.com/loeff"}]},
  {"name":"Loft","type":"company","country":"BR","role":"Proptech brésilienne de services immobiliers et financiers — co-fondée par Mate Pencz et Florian Hagenbuch","episodes":[3],"section":"Miroir Brésil","url":"loft.com.br","platform":"Site officiel"},
  {"name":"Lojas Renner","type":"company","country":"BR","role":"Distributeur brésilien de mode connecté à Meta Muse — fondé par Antônio Jacob Renner (1922)","episodes":[6],"section":"Miroir Brésil","url":"lojasrenner.com.br","platform":"Site officiel"},
  {"name":"Alessandro Lombardi","sortKey":"Lombardi","type":"person","country":"IT-BR","role":"Fondateur et président d'Elea Data Centers (Brésil)","episodes":[2],"section":"Miroir Brésil","url":"eleadatacenters.com/en/about-us/","platform":"Elea Data Centers","links":[{"label":"Elea Data Centers","url":"https://eleadatacenters.com/en/about-us/"}]},
  {"name":"Joe Lonsdale","sortKey":"Lonsdale","type":"person","episodes":[3],"role":"Co-fondateur de Palantir et Managing Partner chez 8VC","url":"x.com/JTLonsdale","platform":"X · LinkedIn · Blog","country":"US","links":[{"label":"X","url":"https://x.com/JTLonsdale"},{"label":"LinkedIn","url":"https://linkedin.com/in/jtlonsdale"},{"label":"Blog","url":"https://blog.joelonsdale.com/"}]},
  {"name":"Hélio Côrtes Vieira Lopes","sortKey":"Lopes","type":"person","country":"BR","role":"Fondateur de Datamint et professeur à PUC-Rio","episodes":[],"section":"Miroir Brésil","url":"datamint.io","platform":"Datamint","links":[{"label":"Datamint","url":"https://datamint.io"}]},
  {"name":"Roberto Lotufo","sortKey":"Lotufo","type":"person","country":"BR","role":"Co-fondateur de Maritaca AI et professeur à l'Unicamp","episodes":[],"section":"Miroir Brésil","url":"x.com/robertoalotufo","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/robertoalotufo"},{"label":"LinkedIn","url":"https://br.linkedin.com/in/robertoalotufo"}]},
  {"name":"Palmer Luckey","sortKey":"Luckey","type":"person","episodes":[3],"role":"Fondateur d'Anduril Industries et créateur d'Oculus","url":"x.com/PalmerLuckey","platform":"X · LinkedIn","country":"US","links":[{"label":"X","url":"https://x.com/PalmerLuckey"},{"label":"LinkedIn","url":"https://linkedin.com/in/palmer-luckey-21a16959"}]},
  {"name":"Arvid Lunnemark","sortKey":"Lunnemark","type":"person","country":"SE-US","role":"Co-fondateur d'Anysphere / Cursor","episodes":[1,2],"url":"en.wikipedia.org/wiki/Arvid_Lunnemark","platform":"Wikipedia · Site personnel","links":[{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Arvid_Lunnemark"},{"label":"Site personnel","url":"https://arvid.xyz/"}]},
  {"name":"Luria","type":"company","country":"BR","role":"Plateforme brésilienne d'agents IA d'entreprise, lauréate classements IA 2026 (Rio de Janeiro) — co-fondée par Allan Miranda","episodes":[],"section":"Miroir Brésil","url":"luria.ai","platform":"Site officiel"},
  {"name":"Luzia","type":"company","country":"ES","role":"Assistant IA grand public né sur WhatsApp (95 M de téléchargements, dont ~50 % des utilisateurs au Brésil, siège à Madrid, soutenu par Monashees) — co-fondé par Álvaro Martínez Higes, Javier Andrés et Carlos Pérez","episodes":[1,6],"section":"Miroir Brésil","url":"luzia.com","platform":"Site officiel"},
  {"name":"Jack Ma","sortKey":"Ma","type":"person","country":"CN","role":"Co-fondateur d'Alibaba Group","episodes":[],"section":"Miroir Brésil","url":"x.com/JackMa","platform":"X","links":[{"label":"X","url":"https://x.com/JackMa"}]},
  {"name":"Eduardo Machado","sortKey":"Machado","type":"person","country":"BR","role":"Fondateur et créateur de Tucano (tucano.sh, agent IA open-source sur WhatsApp)","episodes":[],"section":"Miroir Brésil","url":"tucano.sh","platform":"tucano.sh","links":[{"label":"tucano.sh","url":"https://tucano.sh"}]},
  {"name":"Rafael da Silva Maciel","sortKey":"Maciel","type":"person","country":"BR","role":"Co-fondateur de Vega Robotics (Campinas, spin-off Unicamp)","episodes":[],"section":"Miroir Brésil","url":"","platform":""},
  {"name":"Magalu (Magazine Luiza)","type":"company","country":"BR","role":"Distributeur omnicanal brésilien connecté à Meta Muse — fondé par Pelegrino José Donato et Luiza Trajano Donato (transformé par Luiza Helena Trajano)","episodes":[6],"section":"Miroir Brésil","url":"magazineluiza.com.br","platform":"Site officiel"},
  {"name":"Magie","type":"company","country":"BR","role":"Agent IA financier sur WhatsApp et Pix surnommé « la banque sur WhatsApp » (São Paulo) — fondé par Luiz Ramalho","episodes":[],"section":"Miroir Brésil","url":"magie.com.br","platform":"Site officiel"},
  {"name":"Milena Maia","sortKey":"Maia","type":"person","country":"BR","role":"Co-fondatrice de Tess AI (Rio de Janeiro)","episodes":[6],"section":"Miroir Brésil","url":"pareto.io/en/sobre-nos","platform":"Pareto / Tess AI","links":[{"label":"Pareto / Tess AI","url":"https://pareto.io/en/sobre-nos"}]},
  {"name":"Chris Malachowsky","sortKey":"Malachowsky","type":"person","country":"US","role":"Co-fondateur de NVIDIA","episodes":[1,2,3],"url":"x.com/ChrisMlachowsky","platform":"X","links":[{"label":"X","url":"https://x.com/ChrisMlachowsky"}]},
  {"name":"Umberto Mancebo","sortKey":"Mancebo","type":"person","country":"BR","role":"Co-fondateur et CCO de Dharma AI (Rio de Janeiro)","episodes":[],"section":"Miroir Brésil","url":"dharma-ai.com.br","platform":"Dharma AI","links":[{"label":"Dharma AI","url":"https://dharma-ai.com.br"}]},
  {"name":"Pedro Henrique Mannato","sortKey":"Mannato","type":"person","country":"BR","role":"Fondateur et CEO d'Olho do Dono (agritech & vision IA, Brésil)","episodes":[],"section":"Miroir Brésil","url":"olhododono.agr.br","platform":"Olho do Dono","links":[{"label":"Olho do Dono","url":"https://olhododono.agr.br"}]},
  {"name":"Brian Manning","sortKey":"Manning","type":"person","country":"US","role":"Directeur général (CEO) de Poolside depuis 2026","episodes":[],"section":"Miroir France","url":"x.com/brianmanning","platform":"X · Site personnel","links":[{"label":"X","url":"https://x.com/brianmanning"},{"label":"Site personnel","url":"http://thebrianmanning.com/"}]},
  {"name":"Manus","type":"company","country":"CN-SG","role":"Agent IA autonome généraliste (Butterfly Effect, acquis par Meta fin 2025) — co-fondé par Xiao Hong, Ji Yichao et Zhang Tao","episodes":[6],"section":"Miroir Brésil","url":"manus.im","platform":"Site officiel"},
  {"name":"Igor Marinelli","sortKey":"Marinelli","type":"person","country":"BR","role":"Co-fondateur et CEO de Tractian (IA industrielle & maintenance prédictive)","episodes":[],"section":"Miroir Brésil","url":"x.com/igmarinelli","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/igmarinelli"},{"label":"LinkedIn","url":"https://linkedin.com/in/igmarinelli"}]},
  {"name":"Maritaca AI","type":"company","country":"BR","role":"Startup brésilienne de modèles de langage souverains PT-BR (famille Sabiá, Campinas) — co-fondée par Rodrigo Nogueira et Roberto Lotufo","episodes":[],"section":"Miroir Brésil","url":"maritaca.ai","platform":"Site officiel"},
  {"name":"Gian Martinez","sortKey":"Martinez","type":"person","country":"BR","role":"Co-fondateur et CEO de Winnin (Rio de Janeiro)","episodes":[],"section":"Miroir Brésil","url":"winnin.com","platform":"Winnin","links":[{"label":"Winnin","url":"https://winnin.com"}]},
  {"name":"Diego Martins","sortKey":"Martins","type":"person","country":"BR","role":"Co-fondateur et CEO d'Unico (identité numérique & biométrie IA)","episodes":[],"section":"Miroir Brésil","url":"unico.io","platform":"Site officiel","links":[{"label":"Site officiel","url":"https://unico.io"}]},
  {"name":"Amjad Masad","sortKey":"Masad","type":"person","country":"US","role":"Co-fondateur et CEO de Replit","episodes":[1,4],"section":"Fact-Checking","url":"x.com/amasad","platform":"X · LinkedIn · Site personnel","links":[{"label":"X","url":"https://x.com/amasad"},{"label":"LinkedIn","url":"https://linkedin.com/in/amjadmasad"},{"label":"Site personnel","url":"https://amasad.me/"}]},
  {"name":"Maya Capital","type":"company","country":"BR","role":"Fonds VC early-stage actif dans la tech et l'IA en Amérique latine (São Paulo) — co-fondé par Lara Lemann et Mônica Saggioro","episodes":[],"section":"Miroir Brésil","url":"maya.capital","platform":"Site officiel"},
  {"name":"Laurent Mazaré","sortKey":"Mazare","type":"person","country":"FR","role":"Co-fondateur et Chief Coding Officer de Gradium (ex-CTO de Kyutai)","episodes":[3,4],"section":"Miroir France","url":"x.com/lmazare","platform":"X","links":[{"label":"X","url":"https://x.com/lmazare"}]},
  {"name":"Brannin McBee","sortKey":"McBee","type":"person","country":"US","role":"Co-fondateur et Chief Development Officer de CoreWeave","episodes":[2],"url":"x.com/branninmcbee","platform":"X","links":[{"label":"X","url":"https://x.com/branninmcbee"}]},
  {"name":"Andrew McCollum","sortKey":"McCollum","type":"person","country":"US","role":"Co-fondateur de Facebook / Meta","episodes":[1,2],"url":"x.com/wirehog","platform":"X","links":[{"label":"X","url":"https://x.com/wirehog"}]},
  {"name":"MCTI — Ministère des Sciences & Innovation (PBIA)","type":"org","country":"BR","role":"Ministère fédéral pilote du Plan Brésilien d'Intelligence Artificielle (Brasília)","episodes":[],"section":"Miroir Brésil","url":"gov.br/mcti","platform":"Portail officiel"},
  {"name":"Arthur Mensch","sortKey":"Mensch","type":"person","country":"FR","role":"Co-fondateur et CEO de Mistral AI (Paris)","episodes":[],"section":"Miroir France","url":"x.com/arthurmensch","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/arthurmensch"},{"label":"LinkedIn","url":"https://fr.linkedin.com/in/arthur-mensch"}]},
  {"name":"Mercado Livre","type":"company","country":"AR-BR","role":"Leader latino-américain du commerce électronique et de la fintech (Mercado Pago) — fondé par Marcos Galperin (1999)","episodes":[],"section":"Miroir Brésil","url":"mercadolivre.com.br","platform":"Site officiel"},
  {"name":"Meta","type":"company","episodes":[1,2,3,4,5],"role":"Conglomérat technologique et créateur des modèles open-weight Llama — co-fondé par Mark Zuckerberg, Eduardo Saverin, Dustin Moskovitz, Chris Hughes et Andrew McCollum","url":"www.meta.com","platform":"Site officiel","country":"US"},
  {"name":"MIAI Cluster (Grenoble)","type":"org","country":"FR","role":"Institut multidisciplinaire en IA et IA-Cluster France 2030 (Université Grenoble Alpes)","episodes":[],"section":"Miroir France","url":"miai-cluster.univ-grenoble-alpes.fr","platform":"Portail officiel"},
  {"name":"Microsoft","type":"company","country":"US","role":"Hyperscaler cloud & IA (Azure, Copilot, R$ 14,7 Md annoncés au Brésil) — co-fondé par Bill Gates et Paul Allen","episodes":[2],"section":"Miroir Brésil","url":"microsoft.com","platform":"Site officiel"},
  {"name":"Chris Miller","sortKey":"Miller","type":"person","episodes":[1,2],"role":"Historien et auteur de Chip War","url":"x.com/crmiller1","platform":"X · LinkedIn · Blog","country":"US","links":[{"label":"X","url":"https://x.com/crmiller1"},{"label":"LinkedIn","url":"https://linkedin.com/in/chris-miller-93004923"},{"label":"Blog","url":"https://chrismillersnewsletter.substack.com/"}]},
  {"name":"Bob Miner","sortKey":"Miner","type":"person","country":"US","role":"Co-fondateur d'Oracle (1941–1994)","episodes":[2],"url":"en.wikipedia.org/wiki/Bob_Miner","platform":"Wikipedia","links":[{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Bob_Miner"}]},
  {"name":"Allan Miranda","sortKey":"Miranda","type":"person","country":"BR","role":"Co-fondateur de Luria (plateforme brésilienne d'agents IA d'entreprise)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/allan-miranda-luria","platform":"LinkedIn","links":[{"label":"LinkedIn","url":"https://br.linkedin.com/in/allan-miranda-luria"}]},
  {"name":"Mistral AI","type":"company","country":"FR","role":"Acteur européen majeur des modèles IA (open-weight et commerciaux), valorisé > 21 Md € (Paris), bénéficiaire d'une garantie publique de 114,5 M€ pour son centre de calcul aux Ulis (déc. 2026) — co-fondé par Arthur Mensch, Guillaume Lample et Timothée Lacroix","episodes":[],"section":"Miroir France","url":"mistral.ai","platform":"Site officiel"},
  {"name":"MIT","type":"org","episodes":[1,5,6],"role":"Massachusetts Institute of Technology — recherche économique et IA","url":"mit.edu","platform":"Portail officiel","country":"US"},
  {"name":"MIT Media Lab","type":"org","episodes":[6],"role":"Laboratoire de recherche du MIT ayant mené avec OpenAI une étude sur les assistants virtuels","url":"media.mit.edu","platform":"Portail officiel","country":"US"},
  {"name":"Eduardo Mitelman","sortKey":"Mitelman","type":"person","country":"BR","role":"Co-fondateur et CRO d'Inner AI (São Paulo)","episodes":[6],"section":"Miroir Brésil","url":"innerai.com","platform":"Inner AI","links":[{"label":"Inner AI","url":"https://innerai.com"}]},
  {"name":"Monashees","type":"company","country":"BR","role":"Fonds de capital-risque brésilien historique actif dans la tech et l'IA (São Paulo) — co-fondé par Eric Acher et Fabio Igel","episodes":[],"section":"Miroir Brésil","url":"monashees.com","platform":"Site officiel"},
  {"name":"Gordon Moore","sortKey":"Moore","type":"person","country":"US","role":"Co-fondateur de Fairchild Semiconductor et d'Intel, auteur de la loi de Moore (1929–2023)","episodes":[1],"url":"en.wikipedia.org/wiki/Gordon_Moore","platform":"Wikipedia","links":[{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Gordon_Moore"}]},
  {"name":"Hans Moravec","sortKey":"Moravec","type":"person","episodes":[4],"role":"Roboticien, ancien professeur au Robotics Institute de Carnegie Mellon, théoricien du paradoxe éponyme","url":"en.wikipedia.org/wiki/Hans_Moravec","platform":"Wikipedia · Page personnelle","country":"CA-US","links":[{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Hans_Moravec"},{"label":"Page personnelle","url":"https://frc.ri.cmu.edu/~hpm/"}]},
  {"name":"Robert Tappan Morris","sortKey":"Morris","type":"person","country":"US","role":"Co-fondateur de Y Combinator et professeur d'informatique au MIT","episodes":[1,2,4],"url":"en.wikipedia.org/wiki/Robert_Tappan_Morris","platform":"Wikipedia · Page personnelle","links":[{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Robert_Tappan_Morris"},{"label":"Page personnelle","url":"https://pdos.csail.mit.edu/~rtm/"}]},
  {"name":"Dustin Moskovitz","sortKey":"Moskovitz","type":"person","country":"US","role":"Co-fondateur de Facebook / Meta et d'Asana","episodes":[1,2],"url":"x.com/moskov","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/moskov"},{"label":"LinkedIn","url":"https://linkedin.com/in/dmoskov"}]},
  {"name":"Mira Murati","sortKey":"Murati","type":"person","episodes":[4],"role":"Fondatrice de Thinking Machines, ex-CTO d'OpenAI","url":"x.com/miramurati","platform":"X","country":"US","links":[{"label":"X","url":"https://x.com/miramurati"}]},
  {"name":"Music.AI (Moises)","type":"company","country":"BR-US","role":"IA audio et séparation de pistes musicales née à João Pessoa, rayonnement mondial — co-fondée par Geraldo Ramos","episodes":[],"section":"Miroir Brésil","url":"music.ai","platform":"Site officiel"},
  {"name":"Elon Musk","sortKey":"Musk","type":"person","episodes":[1,2,3],"role":"PDG de Tesla, SpaceX, xAI et propriétaire de X","url":"x.com/elonmusk","platform":"X · LinkedIn","country":"US","links":[{"label":"X","url":"https://x.com/elonmusk"},{"label":"LinkedIn","url":"https://linkedin.com/in/emusk"}]},
  {"name":"Elisa Mussumeci","sortKey":"Mussumeci","type":"person","country":"BR","role":"Co-fondatrice et CTO de Dharma AI (Rio de Janeiro)","episodes":[],"section":"Miroir Brésil","url":"dharma-ai.com.br","platform":"Dharma AI","links":[{"label":"Dharma AI","url":"https://dharma-ai.com.br"}]},
  {"name":"Nabla","type":"company","country":"FR","role":"Assistant IA des médecins (documentation clinique ambiante), fondée à Paris en 2018 — co-fondée par Alexandre Lebrun, Delphine Groll et Martin Raison","episodes":[],"section":"Miroir France","url":"nabla.com","platform":"Site officiel"},
  {"name":"NASA","type":"org","country":"US","role":"Agence spatiale américaine, co-bâtisseuse historique de la Silicon Valley aux côtés de la DARPA","episodes":[1],"url":"nasa.gov","platform":"Portail officiel"},
  {"name":"Natura","type":"company","country":"BR","role":"Groupe brésilien de cosmétiques connecté à Meta Muse — co-fondé par Antônio Luiz Seabra, Guilherme Leal et Pedro Passos","episodes":[6],"section":"Miroir Brésil","url":"natura.com.br","platform":"Site officiel"},
  {"name":"NBER","type":"org","country":"US","role":"National Bureau of Economic Research, éditeur de l'étude w32487 de Daron Acemoglu sur l'impact macroéconomique de l'IA","episodes":[1,2],"section":"Fact-Checking","url":"nber.org","platform":"Portail officiel"},
  {"name":"Nekt","type":"company","country":"BR","role":"Plateforme brésilienne de données et d'ingénierie de contexte pour agents IA (Florianópolis) — co-fondée par Antonio Duarte, Vinícius Justo, Pedro Ceriotti et Andrio Frizon","episodes":[],"section":"Miroir Brésil","url":"nekt.ai","platform":"Site officiel"},
  {"name":"NeoSpace","type":"company","country":"BR","role":"Startup brésilienne de modèles IA propriétaires pour entreprises financières (acquise par Itaú) — co-fondée par Bruno Pierobon, Felipe Almeida et Gustavo Debs","episodes":[],"section":"Miroir Brésil","url":"neospace.ai","platform":"Site officiel"},
  {"name":"Henrique Nery","sortKey":"Nery","type":"person","country":"BR","role":"Co-fondateur d'Automni (robots mobiles autonomes, Brésil)","episodes":[],"section":"Miroir Brésil","url":"automni.com.br/sobre/","platform":"Automni","links":[{"label":"Automni","url":"https://automni.com.br/sobre/"}]},
  {"name":"NeuralMind","type":"company","country":"BR","role":"Startup brésilienne d'IA juridique, réglementaire et financière (spin-off Unicamp, Campinas) — co-fondée par Patricia Tavares et Roberto Lotufo","episodes":[1],"section":"Miroir Brésil","url":"neuralmind.ai","platform":"Site officiel"},
  {"name":"Xavier Niel","sortKey":"Niel","type":"person","country":"FR","role":"Fondateur d'Iliad / Station F et co-fondateur de Kyutai","episodes":[],"section":"Miroir France","url":"x.com/Xavier75","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/Xavier75"},{"label":"LinkedIn","url":"https://fr.linkedin.com/in/xavier-niel-7661aa43"}]},
  {"name":"Rodrigo Nogueira","sortKey":"Nogueira","type":"person","country":"BR","role":"Co-fondateur de Maritaca AI (modèles de langage souverains PT-BR Sabiá)","episodes":[],"section":"Miroir Brésil","url":"x.com/rodrigfnogueira","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/rodrigfnogueira"},{"label":"LinkedIn","url":"https://br.linkedin.com/in/rodrigo-nogueira-730ba431"}]},
  {"name":"Norte Ventures","type":"company","country":"BR","role":"Fonds VC brésilien early-stage très actif dans les startups IA (São Paulo) — co-fondé par Gustavo Ahrends","episodes":[],"section":"Miroir Brésil","url":"norte.ventures","platform":"Site officiel"},
  {"name":"Luke Nosek","sortKey":"Nosek","type":"person","country":"US","role":"Co-fondateur de PayPal et de Founders Fund","episodes":[2,3],"url":"en.wikipedia.org/wiki/Luke_Nosek","platform":"Wikipedia","links":[{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Luke_Nosek"}]},
  {"name":"Novo Nordisk","type":"company","country":"DK","role":"Laboratoire pharmaceutique danois (Ozempic, Wegovy), cité sur les marges comparées à la Tech — issu de Nordisk Insulinlaboratorium (August & Marie Krogh, Hans Christian Hagedorn, 1923)","episodes":[2],"section":"Fact-Checking","url":"novonordisk.com","platform":"Site officiel"},
  {"name":"Robert Noyce","sortKey":"Noyce","type":"person","country":"US","role":"Co-fondateur de Fairchild Semiconductor et d'Intel, co-inventeur du circuit intégré (1927–1990)","episodes":[1],"url":"en.wikipedia.org/wiki/Robert_Noyce","platform":"Wikipedia","links":[{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Robert_Noyce"}]},
  {"name":"Nubank","type":"company","country":"BR","role":"Plus grande néobanque numérique d'Amérique latine, pionnière de l'ouverture des comptes aux agents IA (Pix) — co-fondée par David Vélez, Cristina Junqueira et Edward Wible","episodes":[1,3],"section":"Miroir Brésil","url":"nubank.com.br","platform":"Site officiel"},
  {"name":"NVIDIA","type":"company","episodes":[1,2,3],"role":"Leader mondial des puces graphiques (GPU) et calculateurs IA — co-fondé par Jensen Huang, Chris Malachowsky et Curtis Priem","url":"nvidia.com","platform":"Site officiel","country":"US"},
  {"name":"OAB (Ordem dos Advogados do Brasil)","type":"org","country":"BR","role":"Ordre des avocats du Brésil, cité dans le débat juridique autour de l'IA et d'Enter","episodes":[1],"section":"Miroir Brésil","url":"www.oab.org.br","platform":"Portail officiel"},
  {"name":"Ed Oates","sortKey":"Oates","type":"person","country":"US","role":"Co-fondateur d'Oracle","episodes":[2],"url":"en.wikipedia.org/wiki/Ed_Oates","platform":"Wikipedia","links":[{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Ed_Oates"}]},
  {"name":"Haya Odeh","sortKey":"Odeh","type":"person","country":"US","role":"Co-fondatrice de Replit","episodes":[1,4],"section":"Fact-Checking","url":"x.com/HayaOdeh","platform":"X","links":[{"label":"X","url":"https://x.com/HayaOdeh"}]},
  {"name":"Olho do Dono","type":"company","country":"BR","role":"Startup brésilienne d'agritech utilisant caméras 3D et vision IA pour peser et identifier le bétail — fondée par Pedro Henrique Mannato","episodes":[],"section":"Miroir Brésil","url":"olhododono.agr.br","platform":"Site officiel"},
  {"name":"Erich Oliveira","sortKey":"Oliveira","type":"person","country":"BR","role":"Co-fondateur et CTO de Winnin (Rio de Janeiro)","episodes":[],"section":"Miroir Brésil","url":"winnin.com","platform":"Winnin","links":[{"label":"Winnin","url":"https://winnin.com"}]},
  {"name":"Roberto Oliveira","sortKey":"Oliveira","type":"person","country":"BR","role":"Co-fondateur et CEO de Blip (IA conversationnelle sur WhatsApp)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/robertoblip","platform":"LinkedIn","links":[{"label":"LinkedIn","url":"https://br.linkedin.com/in/robertoblip"}]},
  {"name":"Vitor Olivier","sortKey":"Olivier","type":"person","country":"BR","role":"Co-fondateur et CEO de Decade (ex-CTO de Nubank, gestion de patrimoine IA)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/vitor-olivier","platform":"LinkedIn","links":[{"label":"LinkedIn","url":"https://br.linkedin.com/in/vitor-olivier"}]},
  {"name":"Juan Olloniego","sortKey":"Olloniego","type":"person","country":"UY","role":"Co-fondateur et directeur de l'ingénierie de Zapia","episodes":[1,3,6],"section":"Miroir Brésil","url":"x.com/jolloniego","platform":"X · Site personnel","links":[{"label":"X","url":"https://x.com/jolloniego"},{"label":"Site personnel","url":"https://jolloniego.github.io/"}]},
  {"name":"Omnia","type":"company","country":"BR","role":"Plateforme latino-américaine de data centers IA soutenue par Patria Investimentos","episodes":[2],"section":"Miroir Brésil","url":"omniadc.com","platform":"Site officiel"},
  {"name":"OpenAI","type":"company","episodes":[1,2,3,4,5,6],"role":"Laboratoire d'IA créateur de ChatGPT, GPT-4 et Sora — co-fondé par Sam Altman, Greg Brockman, Ilya Sutskever et Elon Musk","url":"openai.com","platform":"Site officiel","country":"US"},
  {"name":"Openlayer","type":"company","country":"BR-US","role":"Plateforme de test, monitoring et gouvernance de modèles IA (YC, Série A 14,5 M$) — co-fondée par Gabriel Bayomi Tinoco Kalejaiye","episodes":[],"section":"Miroir Brésil","url":"openlayer.com","platform":"Site officiel"},
  {"name":"Oracle","type":"company","country":"US","role":"Éditeur cloud et bases de données, acteur majeur des infrastructures IA et data centers — co-fondé par Larry Ellison, Bob Miner et Ed Oates","episodes":[2],"section":"Miroir Brésil","url":"oracle.com","platform":"Site officiel"},
  {"name":"Marie Outtier","sortKey":"Outtier","type":"person","country":"FR","role":"Co-fondatrice d'OVNI Capital","episodes":[2],"url":"ovni.capital","platform":"OVNI Capital","links":[{"label":"OVNI Capital","url":"https://ovni.capital"}]},
  {"name":"OVNI Capital","type":"company","episodes":[2],"role":"Fonds de capital-risque transatlantique deeptech — co-fondé par Augustin Sayer, Arnaud Laurent et Marie Outtier","url":"ovni.vc","platform":"Site officiel","country":"FR"},
  {"name":"Owkin","type":"company","country":"FR-US","role":"IA pour la recherche biomédicale, fondée à Paris en 2016 (Paris / New York) — co-fondée par Thomas Clozel et Gilles Wainrib","episodes":[],"section":"Miroir France","url":"owkin.com","platform":"Site officiel"},
  {"name":"Larry Page","sortKey":"Page","type":"person","country":"US","role":"Co-fondateur de Google / Alphabet","episodes":[1,2,6],"url":"en.wikipedia.org/wiki/Larry_Page","platform":"Wikipedia","links":[{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Larry_Page"}]},
  {"name":"Allan Paladino","sortKey":"Paladino","type":"person","country":"BR","role":"Co-fondateur et CEO de Lastro (IA dédiée au marché immobilier)","episodes":[],"section":"Miroir Brésil","url":"x.com/allanpaladino_","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/allanpaladino_"},{"label":"LinkedIn","url":"https://br.linkedin.com/in/allan-paladino"}]},
  {"name":"Palantir Technologies","type":"company","episodes":[3],"role":"Logiciels d'analyse de données massives et d'IA militaire — co-fondé par Peter Thiel, Alex Karp, Joe Lonsdale, Stephen Cohen et Nathan Gettings","url":"palantir.com","platform":"Site officiel","country":"US"},
  {"name":"Pax","type":"company","country":"BR","role":"Startup brésilienne d'IA pour la sécurité publique et les forces de l'ordre (São Paulo) — co-fondée par David Peixoto","episodes":[],"section":"Miroir Brésil","url":"pax.ai","platform":"Site officiel"},
  {"name":"PayPal","type":"company","country":"US","role":"Pionnier des paiements en ligne à l'origine de la « PayPal Mafia » — co-fondé par Peter Thiel, Max Levchin, Luke Nosek, Ken Howery et Elon Musk (fusion X.com)","episodes":[3],"url":"paypal.com","platform":"Site officiel"},
  {"name":"Marcos Peigo","sortKey":"Peigo","type":"person","country":"BR","role":"Co-fondateur et CEO de Scala Data Centers (Brésil)","episodes":[2],"section":"Miroir Brésil","url":"scaladatacenters.com/en/about-us/leadership/","platform":"Scala Data Centers","links":[{"label":"Scala Data Centers","url":"https://scaladatacenters.com/en/about-us/leadership/"}]},
  {"name":"David Peixoto","sortKey":"Peixoto","type":"person","country":"BR","role":"Co-fondateur de Pax (plateforme d'IA pour la sécurité publique)","episodes":[],"section":"Miroir Brésil","url":"pax.ai/en/about-us","platform":"Site officiel","links":[{"label":"Site officiel","url":"https://pax.ai/en/about-us"}]},
  {"name":"Mate Pencz","sortKey":"Pencz","type":"person","country":"BR","role":"Co-fondateur et CEO de Loft","episodes":[3],"section":"Miroir Brésil","url":"x.com/mpencz","platform":"X","links":[{"label":"X","url":"https://x.com/mpencz"}]},
  {"name":"Juan Pablo Pereira","sortKey":"Pereira","type":"person","country":"UY","role":"Co-fondateur et CEO de Zapia (assistant IA sur WhatsApp, ex-co-fondateur de Tiendamia)","episodes":[1,3,6],"section":"Miroir Brésil","url":"zapia.com/about?lang=pt","platform":"Zapia","links":[{"label":"Zapia","url":"https://zapia.com/about?lang=pt"}]},
  {"name":"Carlos Pérez","sortKey":"Perez","type":"person","country":"ES","role":"Co-fondateur de Luzia (assistant IA grand public né sur WhatsApp)","episodes":[1,6],"section":"Miroir Brésil","url":"luzia.com","platform":"Luzia","links":[{"label":"Luzia","url":"https://luzia.com"}]},
  {"name":"Patrick Pérez","sortKey":"Pérez","type":"person","country":"FR","role":"CEO de Kyutai (laboratoire IA open-science, Paris)","episodes":[],"section":"Miroir France","url":"kyutai.org/team/","platform":"Site officiel","links":[{"label":"Site officiel","url":"https://kyutai.org/team/"}]},
  {"name":"Max Peters","sortKey":"Peters","type":"person","country":"BR","role":"Co-fondateur et CEO d'Adapta One (plateforme IA brésilienne pour PME)","episodes":[6],"section":"Miroir Brésil","url":"adapta.org","platform":"Adapta","links":[{"label":"Adapta","url":"https://adapta.org"}]},
  {"name":"Patrick Peters","sortKey":"Peters","type":"person","country":"BR","role":"Co-fondateur d'Adapta One (plateforme IA brésilienne pour PME)","episodes":[6],"section":"Miroir Brésil","url":"adapta.org","platform":"Adapta","links":[{"label":"Adapta","url":"https://adapta.org"}]},
  {"name":"Charles Petersen","sortKey":"Petersen","type":"person","episodes":[1,3],"role":"Historien de la Silicon Valley et chercheur à l'Université Cornell","url":"x.com/p_e_t_e_r_s_e_n","platform":"X · Page personnelle","country":"US","links":[{"label":"X","url":"https://x.com/p_e_t_e_r_s_e_n"},{"label":"Page personnelle","url":"https://charlespetersen.people.stanford.edu/"}]},
  {"name":"Peterson Institute (PIIE)","type":"org","country":"US","role":"Peterson Institute for International Economics, cité sur les limites des contrôles d'exportation vers la Chine","episodes":[3],"section":"Fact-Checking","url":"piie.com","platform":"Portail officiel"},
  {"name":"Photoroom","type":"company","country":"FR","role":"Studio visuel IA générative pour l'e-commerce et les créateurs (Paris) — co-fondé par Matthieu Rouif et Eliot Andres","episodes":[],"section":"Miroir France","url":"photoroom.com","platform":"Site officiel"},
  {"name":"Bruno Pierobon","sortKey":"Pierobon","type":"person","country":"BR","role":"Co-fondateur de NeoSpace et de Zup Innovation","episodes":[],"section":"Miroir Brésil","url":"neospace.ai","platform":"NeoSpace","links":[{"label":"NeoSpace","url":"https://neospace.ai"}]},
  {"name":"PitchBook","type":"company","country":"US","role":"Plateforme de données sur le capital-risque et les marchés privés — fondée par John Gabbert (2007)","episodes":[2],"section":"Fact-Checking","url":"pitchbook.com","platform":"Site officiel"},
  {"name":"Pix Force","type":"company","country":"BR","role":"Startup brésilienne de vision par ordinateur et IA industrielle, 100 Open Startups (Porto Alegre) — co-fondée par Renato Couto Gomes","episodes":[],"section":"Miroir Brésil","url":"pixforce.com","platform":"Site officiel"},
  {"name":"Polsia","type":"company","country":"FR-US","role":"Plateforme d'agents IA créant et opérant des entreprises en un clic (INSIDERS #1 / Fact-Checking) — fondée par Ben Cera (Ben Broca)","episodes":[1],"section":"Fact-Checking","url":"polsia.com","platform":"Site officiel"},
  {"name":"Stanislas Polu","sortKey":"Polu","type":"person","country":"FR","role":"Co-fondateur de Dust (plateforme d'agents IA d'entreprise, Paris)","episodes":[],"section":"Miroir France","url":"x.com/spolu","platform":"X · LinkedIn · Site personnel","links":[{"label":"X","url":"https://x.com/spolu"},{"label":"LinkedIn","url":"https://fr.linkedin.com/in/spolu"},{"label":"Site personnel","url":"https://spolu.sh/"}]},
  {"name":"Poolside","type":"company","country":"US","role":"Société américaine de modèles IA dédiés au génie logiciel par renforcement (Série B 500 M$, oct. 2024) — co-fondée par Jason Warner et Eiso Kant","episodes":[],"section":"Miroir France","url":"poolside.ai","platform":"Site officiel"},
  {"name":"Porto Digital","type":"org","country":"BR","role":"Parc technologique et hub d'innovation numérique du Nordeste (Recife)","episodes":[],"section":"Miroir Brésil","url":"portodigital.org","platform":"Portail officiel"},
  {"name":"Jennifer Prendki","sortKey":"Prendki","type":"person","episodes":[4],"role":"Chercheuse en IA, fondatrice de Dyssonance AI, ex-Google DeepMind","url":"x.com/jlprendki","platform":"X · LinkedIn","country":"FR-US","links":[{"label":"X","url":"https://x.com/jlprendki"},{"label":"LinkedIn","url":"https://linkedin.com/in/jennifer-prendki"}]},
  {"name":"Curtis Priem","sortKey":"Priem","type":"person","country":"US","role":"Co-fondateur de NVIDIA","episodes":[1,2,3],"url":"en.wikipedia.org/wiki/Curtis_Priem","platform":"Wikipedia","links":[{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Curtis_Priem"}]},
  {"name":"PUC-Rio","type":"org","country":"BR","role":"Université pontificale catholique de Rio de Janeiro, pôle informatique et IA","episodes":[],"section":"Miroir Brésil","url":"puc-rio.br","platform":"Portail officiel"},
  {"name":"Martin Raison","sortKey":"Raison","type":"person","country":"FR","role":"Co-fondateur de Nabla (assistant IA des médecins)","episodes":[],"section":"Miroir France","url":"x.com/braizh","platform":"X","links":[{"label":"X","url":"https://x.com/braizh"}]},
  {"name":"Luiz Ramalho","sortKey":"Ramalho","type":"person","country":"BR","role":"Fondateur et CEO de Magie (agent IA financier sur WhatsApp & Pix)","episodes":[],"section":"Miroir Brésil","url":"x.com/luizgram","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/luizgram"},{"label":"LinkedIn","url":"https://br.linkedin.com/in/luiz-ramalho-8b7a337a"}]},
  {"name":"Geraldo Ramos","sortKey":"Ramos","type":"person","country":"BR-US","role":"Co-fondateur et CEO de Music.AI / Moises (IA audio née à João Pessoa)","episodes":[],"section":"Miroir Brésil","url":"x.com/geraldoramos","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/geraldoramos"},{"label":"LinkedIn","url":"https://linkedin.com/in/geraldoramos"}]},
  {"name":"Raytheon (RTX)","type":"company","country":"US","role":"Géant américain de l'aérospatiale et de la défense — fondé en 1922 par Vannevar Bush, Laurence K. Marshall et Charles G. Smith","episodes":[3],"section":"Fact-Checking","url":"rtx.com","platform":"Site officiel"},
  {"name":"RD Station","type":"company","country":"BR","role":"Pionnier brésilien du SaaS marketing à Florianópolis — co-fondé par Eric Santos, Bruno Ghisi, Guilherme Lopes, André Siqueira et Pedro Bachiega","episodes":[],"section":"Miroir Brésil","url":"rdstation.com","platform":"Site officiel"},
  {"name":"Torsten Reil","sortKey":"Reil","type":"person","country":"DE","role":"Co-fondateur et co-CEO d'Helsing (IA de défense européenne)","episodes":[3],"section":"Miroir France","url":"x.com/torstenreil","platform":"X","links":[{"label":"X","url":"https://x.com/torstenreil"}]},
  {"name":"Gabriel Renault","sortKey":"Renault","type":"person","country":"BR","role":"Co-fondateur et CEO de Dharma AI (Rio de Janeiro)","episodes":[],"section":"Miroir Brésil","url":"dharma-ai.com.br","platform":"Dharma AI","links":[{"label":"Dharma AI","url":"https://dharma-ai.com.br"}]},
  {"name":"Replit","type":"company","country":"US","role":"Plateforme cloud de développement logiciel et de « vibe coding » par agents IA — co-fondée par Amjad Masad, Faris Masad et Haya Odeh","episodes":[1,4],"section":"Fact-Checking","url":"replit.com","platform":"Site officiel"},
  {"name":"Brian Requarth","sortKey":"Requarth","type":"person","country":"BR-US","role":"Co-fondateur de Latitud (accélérateur et VC, équivalent YC en Amérique latine)","episodes":[],"section":"Miroir Brésil","url":"x.com/brianrequarth","platform":"X","links":[{"label":"X","url":"https://x.com/brianrequarth"}]},
  {"name":"Edson Rigonatti","sortKey":"Rigonatti","type":"person","country":"BR","role":"Co-fondateur et Partner d'Astella (São Paulo)","episodes":[],"section":"Miroir Brésil","url":"x.com/erigonatti","platform":"X","links":[{"label":"X","url":"https://x.com/erigonatti"}]},
  {"name":"David Robert","sortKey":"Robert","type":"person","country":"BR","role":"Dirigeant et co-fondateur chez Arvo (audit médical & détection de fraudes IA)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/davidrobert","platform":"LinkedIn","links":[{"label":"LinkedIn","url":"https://br.linkedin.com/in/davidrobert"}]},
  {"name":"Pablo Rodríguez-Bocca","sortKey":"Rodriguez-Bocca","type":"person","country":"UY","role":"Co-fondateur et ingénieur principal IA de Zapia (PhD)","episodes":[1,3,6],"section":"Miroir Brésil","url":"x.com/prodriguezbocca","platform":"X","links":[{"label":"X","url":"https://x.com/prodriguezbocca"}]},
  {"name":"Frédéric Rombaut","sortKey":"Rombaut","type":"person","episodes":[2],"role":"Managing Partner & investisseur Tech, ex-Rothschild & Co","url":"x.com/FredericRombaut","platform":"X · LinkedIn","country":"FR-US","links":[{"label":"X","url":"https://x.com/FredericRombaut"},{"label":"LinkedIn","url":"https://linkedin.com/in/rombaut"}]},
  {"name":"Matthieu Rouif","sortKey":"Rouif","type":"person","country":"FR","role":"Co-fondateur et CEO de Photoroom (studio visuel IA, Paris)","episodes":[],"section":"Miroir France","url":"x.com/matthieurouif","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/matthieurouif"},{"label":"LinkedIn","url":"https://fr.linkedin.com/in/matthieurouif"}]},
  {"name":"Chloé Roumengas","sortKey":"Roumengas","type":"person","episodes":[1,2,3,4,5,6],"role":"Co-animatrice d'INSIDERS, journaliste & co-fondatrice de The Roum","url":"x.com/chloe_roumengas","platform":"X · LinkedIn","country":"FR-US","links":[{"label":"X","url":"https://x.com/chloe_roumengas"},{"label":"LinkedIn","url":"https://linkedin.com/in/chlo%C3%A9-roumengas-2227491a9"}]},
  {"name":"RTE","type":"org","country":"FR","role":"Réseau de Transport d'Électricité en France (bilan électrique 2025 : 68,1 % nucléaire, 95,2 % bas carbone)","episodes":[],"section":"Miroir France","url":"rte-france.com","platform":"Portail officiel"},
  {"name":"Martín Alcalá Rubí","sortKey":"Alcala Rubi","type":"person","country":"UY","role":"Co-fondateur, ancien CEO et administrateur de Zapia (BrainLogic AI)","episodes":[1,3,6],"section":"Miroir Brésil","url":"x.com/draix","platform":"X","links":[{"label":"X","url":"https://x.com/draix"}]},
  {"name":"Stuart Russell","sortKey":"Russell","type":"person","episodes":[5],"role":"Professeur d'informatique à UC Berkeley, auteur de Human Compatible","url":"linkedin.com/in/stuartjonathanrussell","platform":"LinkedIn · Page personnelle","country":"GB-US","links":[{"label":"LinkedIn","url":"https://linkedin.com/in/stuartjonathanrussell"},{"label":"Page personnelle","url":"https://people.eecs.berkeley.edu/~russell/"}]},
  {"name":"Rodolphe Saadé","sortKey":"Saade","type":"person","country":"FR","role":"PDG du groupe CMA CGM et co-fondateur du laboratoire IA open-science Kyutai","episodes":[],"section":"Miroir France","url":"x.com/RodolpheSaade","platform":"X","links":[{"label":"X","url":"https://x.com/RodolpheSaade"}]},
  {"name":"David Sacks","sortKey":"Sacks","type":"person","episodes":[3],"role":"Partner chez Craft Ventures, co-hôte du podcast All-In","url":"x.com/DavidSacks","platform":"X · LinkedIn · Blog","country":"US","links":[{"label":"X","url":"https://x.com/DavidSacks"},{"label":"LinkedIn","url":"https://linkedin.com/in/davidoliversacks"},{"label":"Blog","url":"https://sacks.substack.com/"}]},
  {"name":"Safe Superintelligence (SSI)","type":"company","episodes":[4,5],"role":"Laboratoire dédié à la superintelligence sûre — co-fondé par Ilya Sutskever, Daniel Gross et Daniel Levy","url":"ssi.inc","platform":"Site officiel","country":"US"},
  {"name":"Mônica Saggioro","sortKey":"Saggioro","type":"person","country":"BR","role":"Co-fondatrice et Managing Partner de Maya Capital (São Paulo)","episodes":[],"section":"Miroir Brésil","url":"maya.capital","platform":"Maya Capital","links":[{"label":"Maya Capital","url":"https://maya.capital"}]},
  {"name":"Pedro Salles","sortKey":"Salles","type":"person","country":"BR","role":"Co-fondateur et CEO d'Inner AI (São Paulo)","episodes":[6],"section":"Miroir Brésil","url":"innerai.com","platform":"Inner AI","links":[{"label":"Inner AI","url":"https://innerai.com"}]},
  {"name":"Samuel Salomão","sortKey":"Salomao","type":"person","country":"BR","role":"Co-fondateur et Chief Innovation Officer de Speedbird Aero","episodes":[],"section":"Miroir Brésil","url":"speedbird.aero","platform":"Speedbird Aero","links":[{"label":"Speedbird Aero","url":"https://speedbird.aero"}]},
  {"name":"Aman Sanger","sortKey":"Sanger","type":"person","country":"US","role":"Co-fondateur d'Anysphere / Cursor","episodes":[1,2],"url":"x.com/amanrsanger","platform":"X · Site personnel","links":[{"label":"X","url":"https://x.com/amanrsanger"},{"label":"Site personnel","url":"https://amansanger.com/"}]},
  {"name":"Eric Santos","sortKey":"Santos","type":"person","country":"BR","role":"Co-fondateur de RD Station (écosystème SaaS de Florianópolis)","episodes":[],"section":"Miroir Brésil","url":"x.com/ericnsantos","platform":"X","links":[{"label":"X","url":"https://x.com/ericnsantos"}]},
  {"name":"Sapphire Ventures","type":"company","country":"US","role":"Fonds de capital-risque américain (investisseur dans Tractian) — co-fondé par Nino Marakovic et Doug Higgins","episodes":[],"section":"Miroir Brésil","url":"sapphireventures.com","platform":"Site officiel"},
  {"name":"Eduardo Saverin","sortKey":"Saverin","type":"person","country":"BR-US","role":"Co-fondateur brésilien de Facebook / Meta et co-fondateur de B Capital","episodes":[1,2,3],"url":"x.com/esaverin","platform":"X","links":[{"label":"X","url":"https://x.com/esaverin"}]},
  {"name":"Augustin Sayer","sortKey":"Sayer","type":"person","episodes":[2],"role":"Partner chez OVNI Capital (capital-risque transatlantique)","url":"x.com/AugustinSayer","platform":"X · LinkedIn","country":"FR","links":[{"label":"X","url":"https://x.com/AugustinSayer"},{"label":"LinkedIn","url":"https://linkedin.com/in/gussayer"}]},
  {"name":"Scala Data Centers","type":"company","country":"BR","role":"Plateforme latino-américaine de data centers hyperscale durables (100 % énergie renouvelable, siège à São Paulo) — co-fondée par Marcos Peigo","episodes":[2],"section":"Miroir Brésil","url":"scaladatacenters.com","platform":"Site officiel"},
  {"name":"Scale AI","type":"company","country":"US","role":"Infrastructure de données et d'évaluation pour modèles d'IA frontière — co-fondée par Alexandr Wang et Lucy Guo","episodes":[2],"section":"Miroir Brésil","url":"scale.com","platform":"Site officiel"},
  {"name":"Gundbert Scherf","sortKey":"Scherf","type":"person","country":"DE","role":"Co-fondateur et co-CEO d'Helsing (IA de défense européenne)","episodes":[3],"section":"Miroir France","url":"linkedin.com/in/gscherf","platform":"LinkedIn","links":[{"label":"LinkedIn","url":"https://linkedin.com/in/gscherf"}]},
  {"name":"Brian Schimpf","sortKey":"Schimpf","type":"person","country":"US","role":"Co-fondateur et CEO d'Anduril Industries","episodes":[3],"url":"x.com/SchimpfBrian","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/SchimpfBrian"},{"label":"LinkedIn","url":"https://linkedin.com/in/bschimpf"}]},
  {"name":"Eric Schmidt","sortKey":"Schmidt","type":"person","country":"US","role":"Ancien PDG de Google et co-fondateur du laboratoire open-science Kyutai","episodes":[],"section":"Miroir France","url":"x.com/ericschmidt","platform":"X · LinkedIn · Site personnel","links":[{"label":"X","url":"https://x.com/ericschmidt"},{"label":"LinkedIn","url":"https://linkedin.com/in/eric-schmidt-02158951"},{"label":"Site personnel","url":"https://ericschmidt.com/"}]},
  {"name":"SEC (Securities and Exchange Commission)","type":"org","country":"US","role":"Autorité fédérale américaine des marchés financiers (dépôts 10-K CoreWeave & NVIDIA)","episodes":[2],"section":"Fact-Checking","url":"sec.gov","platform":"Portail officiel"},
  {"name":"Sequoia Capital","type":"company","episodes":[1,2],"role":"Fonds de capital-risque historique de la Silicon Valley — fondé par Don Valentine (1972)","url":"sequoiacap.com","platform":"Site officiel","country":"US"},
  {"name":"Ben Serra","sortKey":"Serra","type":"person","episodes":[1],"role":"Journaliste, créateur et vidéo-reporter","url":"","platform":"","country":"FR-US"},
  {"name":"Amar Shah","sortKey":"Shah","type":"person","country":"GB","role":"Co-fondateur de Wayve","episodes":[6],"section":"Miroir France","url":"https://x.com/wayve_ai","platform":"X · Wayve","links":[{"label":"X","url":"https://x.com/wayve_ai"},{"label":"Wayve","url":"https://wayve.ai"}]},
  {"name":"Noah Shinn","sortKey":"Shinn","type":"person","country":"US","role":"Fondateur et CEO d'Instinct AI, auteur de l'article Reflexion","episodes":[6],"section":"Miroir Brésil","url":"x.com/noahrshinn","platform":"X · Site personnel","links":[{"label":"X","url":"https://x.com/noahrshinn"},{"label":"Site personnel","url":"https://noahshinn.com/"}]},
  {"name":"Shopee","type":"company","country":"SG","role":"Plateforme e-commerce majeure au Brésil (connecteur local Meta Muse, groupe Sea) — fondée par Forrest Li","episodes":[6],"section":"Miroir Brésil","url":"shopee.com.br","platform":"Site officiel"},
  {"name":"Patrick Sigrist","sortKey":"Sigrist","type":"person","country":"BR","role":"Co-fondateur d'iFood","episodes":[3],"section":"Miroir Brésil","url":"institucional.ifood.com.br","platform":"iFood","links":[{"label":"iFood","url":"https://institucional.ifood.com.br"}]},
  {"name":"Sid Sijbrandij","sortKey":"Sijbrandij","type":"person","country":"NL-US","role":"Co-fondateur de GitLab","episodes":[1],"section":"Fact-Checking","url":"x.com/sytses","platform":"X · LinkedIn · Site personnel","links":[{"label":"X","url":"https://x.com/sytses"},{"label":"LinkedIn","url":"https://linkedin.com/in/sijbrandij"},{"label":"Site personnel","url":"https://sytse.com/"}]},
  {"name":"Silicon Carne","type":"company","episodes":[1,2,3,4,5,6],"role":"Média d'investigation Tech à San Francisco co-producteur d'INSIDERS — fondé par Carlos Diaz","url":"siliconcarne.fr","platform":"Site officiel","country":"FR-US"},
  {"name":"Luis Silva","sortKey":"Silva","type":"person","country":"BR","role":"Fondateur et CEO de CloudWalk / InfinitePay (paiements IA & assistant JIM)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/luisbebop","platform":"LinkedIn","links":[{"label":"LinkedIn","url":"https://br.linkedin.com/in/luisbebop"}]},
  {"name":"Ozires Silva","sortKey":"Silva","type":"person","country":"BR","role":"Ingénieur aéronautique (ITA) et fondateur d'Embraer","episodes":[3],"section":"Miroir Brésil","url":"en.wikipedia.org/wiki/Ozires_Silva","platform":"Wikipedia","links":[{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Ozires_Silva"}]},
  {"name":"SMIC","type":"company","country":"CN","role":"Principal fondeur chinois de semi-conducteurs cité dans la souveraineté matérielle face aux embargos — fondé par Richard Chang (2000)","episodes":[3],"section":"Fact-Checking","url":"smics.com","platform":"Site officiel"},
  {"name":"Prof. Anderson Soares","sortKey":"Soares","type":"person","country":"BR","role":"Directeur du CEIA-UFG, créateur du 1er Bacharelado en IA du Brésil (Goiânia)","episodes":[],"section":"Miroir Brésil","url":"x.com/anderson_IA_Br","platform":"X · LinkedIn · Site personnel","links":[{"label":"X","url":"https://x.com/anderson_IA_Br"},{"label":"LinkedIn","url":"https://br.linkedin.com/in/andersonsoares-ia"},{"label":"Site personnel","url":"https://andersonsoares.ia.br/"}]},
  {"name":"Clifford Sobel","sortKey":"Sobel","type":"person","country":"US-BR","role":"Co-fondateur de Valor Capital Group et ancien ambassadeur des États-Unis au Brésil","episodes":[],"section":"Miroir Brésil","url":"pt.wikipedia.org/wiki/Clifford_Sobel","platform":"Wikipedia","links":[{"label":"Wikipedia","url":"https://pt.wikipedia.org/wiki/Clifford_Sobel"}]},
  {"name":"Scott Sobel","sortKey":"Sobel","type":"person","country":"US-BR","role":"Co-fondateur et Founding Partner de Valor Capital Group","episodes":[],"section":"Miroir Brésil","url":"linkedin.com/in/scott-sobel-77a5362b","platform":"LinkedIn","links":[{"label":"LinkedIn","url":"https://linkedin.com/in/scott-sobel-77a5362b"}]},
  {"name":"SoftBank","type":"company","country":"JP","role":"Groupe technologique et d'investissement japonais (investisseur dans Blip et Stargate) — fondé par Masayoshi Son","episodes":[2],"section":"Miroir Brésil","url":"group.softbank","platform":"Site officiel"},
  {"name":"Solinftec","type":"company","country":"BR","role":"Pionnier brésilien de la Physical AI et robotique agricole autonome (Araçatuba) — fondé par Britaldo Hernandez","episodes":[],"section":"Miroir Brésil","url":"solinftec.com","platform":"Site officiel"},
  {"name":"Masayoshi Son","sortKey":"Son","type":"person","country":"JP","role":"Fondateur et PDG de SoftBank Group","episodes":[2],"section":"Miroir Brésil","url":"x.com/masason","platform":"X","links":[{"label":"X","url":"https://x.com/masason"}]},
  {"name":"Danilo C. Souza","sortKey":"Souza","type":"person","country":"BR","role":"Co-fondateur de Vega Robotics (Campinas, spin-off Unicamp)","episodes":[],"section":"Miroir Brésil","url":"vegarobotics.com.br","platform":"Vega Robotics","links":[{"label":"Vega Robotics","url":"https://vegarobotics.com.br"}]},
  {"name":"SpaceX & Starlink","type":"company","episodes":[2,3],"role":"Aérospatiale et réseau mondial de connectivité par satellite — fondés par Elon Musk","url":"spacex.com","platform":"Site officiel","country":"US"},
  {"name":"Speedbird Aero","type":"company","country":"BR","role":"Pionnier brésilien des drones autonomes de livraison (Franca, SP) — co-fondé par Manoel Coelho et Samuel Salomão","episodes":[],"section":"Miroir Brésil","url":"speedbird.aero","platform":"Site officiel"},
  {"name":"Mati Staniszewski","sortKey":"Staniszewski","type":"person","country":"PL","role":"Co-fondateur et CEO d'ElevenLabs (IA vocale)","episodes":[],"section":"Miroir France","url":"x.com/mati","platform":"X","links":[{"label":"X","url":"https://x.com/mati"}]},
  {"name":"Station F","type":"org","country":"FR","role":"Campus parisien emblématique rassemblant plus de 1 000 startups et des programmes IA dédiés (Paris)","episodes":[],"section":"Miroir France","url":"stationf.co","platform":"Portail officiel"},
  {"name":"Trae Stephens","sortKey":"Stephens","type":"person","country":"US","role":"Co-fondateur d'Anduril Industries et Partner chez Founders Fund","episodes":[3],"url":"x.com/traestephens","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/traestephens"},{"label":"LinkedIn","url":"https://linkedin.com/in/trae-stephens-485a811"}]},
  {"name":"Mustafa Suleyman","sortKey":"Suleyman","type":"person","country":"GB","role":"Co-fondateur de DeepMind et CEO de Microsoft AI","episodes":[1,4,5],"url":"x.com/mustafasuleyman","platform":"X · Site personnel","links":[{"label":"X","url":"https://x.com/mustafasuleyman"},{"label":"Site personnel","url":"https://mustafa-suleyman.ai/"}]},
  {"name":"Ilya Sutskever","sortKey":"Sutskever","type":"person","episodes":[4,5],"role":"Co-fondateur d'OpenAI et fondateur de Safe Superintelligence","url":"x.com/ilyasut","platform":"X · LinkedIn","country":"CA-US","links":[{"label":"X","url":"https://x.com/ilyasut"},{"label":"LinkedIn","url":"https://linkedin.com/in/ilya-sutskever"}]},
  {"name":"Suzano","type":"company","country":"BR","role":"Leader mondial de la pâte à papier (client de Tractian) — fondé par Leon Feffer (1924)","episodes":[],"section":"Miroir Brésil","url":"suzano.com.br","platform":"Site officiel"},
  {"name":"Nicolás Szekasy","sortKey":"Szekasy","type":"person","country":"AR","role":"Co-fondateur et Managing Partner de Kaszek (principal fonds VC d'Amérique latine)","episodes":[],"section":"Miroir Brésil","url":"kaszek.com","platform":"Kaszek","links":[{"label":"Kaszek","url":"https://kaszek.com"}]},
  {"name":"Tako","type":"company","country":"BR","role":"Startup IA RH & paie, lauréate CB Insights AI 100 2026 (São Paulo) — co-fondée par Fernando Gadotti","episodes":[],"section":"Miroir Brésil","url":"tako.ai","platform":"Site officiel"},
  {"name":"Garry Tan","sortKey":"Tan","type":"person","episodes":[1,3,4],"role":"Président et PDG de Y Combinator","url":"x.com/garrytan","platform":"X · LinkedIn · Blog","country":"US","links":[{"label":"X","url":"https://x.com/garrytan"},{"label":"LinkedIn","url":"https://linkedin.com/in/garrytan"},{"label":"Blog","url":"https://blog.garrytan.com/"}]},
  {"name":"Zhang Tao","sortKey":"Zhang","type":"person","country":"CN-SG","role":"Co-fondateur et responsable produit de Manus","episodes":[6],"section":"Miroir Brésil","url":"manus.im","platform":"Manus","links":[{"label":"Manus","url":"https://manus.im"}]},
  {"name":"Marc Tarpenning","sortKey":"Tarpenning","type":"person","country":"US","role":"Co-fondateur historique de Tesla Motors (2003)","episodes":[2,3],"url":"x.com/mtarpenning","platform":"X","links":[{"label":"X","url":"https://x.com/mtarpenning"}]},
  {"name":"Patricia Tavares","sortKey":"Tavares","type":"person","country":"BR","role":"Co-fondatrice et CEO de NeuralMind (Campinas, spin-off Unicamp)","episodes":[1],"section":"Miroir Brésil","url":"neuralmind.ai/en","platform":"NeuralMind","links":[{"label":"NeuralMind","url":"https://neuralmind.ai/en"}]},
  {"name":"Olivier Teboul","sortKey":"Teboul","type":"person","country":"FR","role":"Co-fondateur et CTO de Gradium","episodes":[3,4],"section":"Miroir France","url":"gradium.ai/blog/gradium","platform":"Gradium","links":[{"label":"Gradium","url":"https://gradium.ai/blog/gradium"}]},
  {"name":"Tecto Data Centers","type":"company","country":"BR","role":"Unité de data centers edge et hyperscale issue de V.tal (Brésil)","episodes":[2],"section":"Miroir Brésil","url":"tecto.com","platform":"Site officiel"},
  {"name":"Max Tegmark","sortKey":"Tegmark","type":"person","episodes":[5],"role":"Professeur au MIT, Président du Future of Life Institute","url":"x.com/tegmark","platform":"X","country":"SE-US","links":[{"label":"X","url":"https://x.com/tegmark"}]},
  {"name":"Tesla","type":"company","episodes":[2,3],"role":"Véhicules électriques, conduite autonome et robotique — fondée par Martin Eberhard et Marc Tarpenning (co-fondateur et PDG : Elon Musk)","url":"tesla.com","platform":"Site officiel","country":"US"},
  {"name":"Tess AI","type":"company","country":"BR","role":"Plateforme brésilienne multi-LLM et d'agents IA d'entreprise issue de Pareto (Rio / SF) — co-fondée par Ricardo Barros, Renato Ferreira et Milena Maia","episodes":[6],"section":"Miroir Brésil","url":"tess.pareto.io","platform":"Site officiel"},
  {"name":"The Bridge","type":"company","episodes":[4],"role":"Résidence intensive de 8 semaines à San Francisco — programme d'Entrepreneurs First (co-fondé par Matt Clifford et Alice Bentinck)","url":"join-thebridge.com","platform":"Site officiel","country":"FR-US"},
  {"name":"The Roum","type":"company","episodes":[1,2,3,4,5,6],"role":"Organisme de formation et d'acculturation à l'IA — co-fondé par Chloé Roumengas","url":"theroum.com","platform":"Site officiel","country":"FR-US"},
  {"name":"Peter Thiel","sortKey":"Thiel","type":"person","episodes":[1,2,3],"role":"Co-fondateur de PayPal, Palantir et Founders Fund","url":"x.com/peterthiel","platform":"X · LinkedIn","country":"US","links":[{"label":"X","url":"https://x.com/peterthiel"},{"label":"LinkedIn","url":"https://linkedin.com/in/peterthiel"}]},
  {"name":"Thinking Machines","type":"company","episodes":[4],"role":"Laboratoire d'IA (Thinking Machines Lab, produit Tinker) — fondé par Mira Murati","url":"thinkingmachines.ai","platform":"Site officiel","country":"US"},
  {"name":"Sebastian Thrun","sortKey":"Thrun","type":"person","country":"DE-US","role":"Fondateur du projet de conduite autonome Google / Waymo","episodes":[6],"url":"x.com/SebastianThrun","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/SebastianThrun"},{"label":"LinkedIn","url":"https://linkedin.com/in/sebastian-thrun-59a0b273"}]},
  {"name":"TideWise","type":"company","country":"BR","role":"Startup brésilienne de navires de surface autonomes pour l'inspection maritime (Rio de Janeiro) — co-fondée par Rafael Coelho et Sylvain Joyeux","episodes":[],"section":"Miroir Brésil","url":"tidewise.io","platform":"Site officiel"},
  {"name":"Marcos Toledo","sortKey":"Toledo","type":"person","country":"BR","role":"Co-fondateur de Canary (fonds VC early-stage IA, São Paulo)","episodes":[],"section":"Miroir Brésil","url":"br.linkedin.com/in/marcost1","platform":"LinkedIn","links":[{"label":"LinkedIn","url":"https://br.linkedin.com/in/marcost1"}]},
  {"name":"Chris Torto","sortKey":"Torto","type":"person","country":"BR","role":"Fondateur et CEO d'Ascenty (infrastructure data centers, Brésil)","episodes":[2],"section":"Miroir Brésil","url":"ascenty.com","platform":"Ascenty","links":[{"label":"Ascenty","url":"https://ascenty.com"}]},
  {"name":"Tractian","type":"company","country":"BR","role":"Licorne brésilienne d'IA industrielle et capteurs de maintenance prédictive (São Paulo) — co-fondée par Igor Marinelli, Gabriel Lameirinhas et Leonardo Vieira","episodes":[],"section":"Miroir Brésil","url":"tractian.com","platform":"Site officiel"},
  {"name":"Luiza Helena Trajano","sortKey":"Trajano","type":"person","country":"BR","role":"Présidente du conseil de Magazine Luiza (Magalu)","episodes":[6],"section":"Miroir Brésil","url":"x.com/luizatrajano","platform":"X","links":[{"label":"X","url":"https://x.com/luizatrajano"}]},
  {"name":"Michael Truell","sortKey":"Truell","type":"person","country":"US","role":"Co-fondateur et CEO d'Anysphere / Cursor (éditeur de code IA)","episodes":[1,2],"url":"x.com/mntruell","platform":"X · LinkedIn · Site personnel","links":[{"label":"X","url":"https://x.com/mntruell"},{"label":"LinkedIn","url":"https://linkedin.com/in/michael-t-5b1bbb122"},{"label":"Site personnel","url":"https://mntruell.com/"}]},
  {"name":"Donald Trump","sortKey":"Trump","type":"person","episodes":[1,3],"role":"45e et 47e Président des États-Unis","url":"x.com/realDonaldTrump","platform":"X","country":"US","links":[{"label":"X","url":"https://x.com/realDonaldTrump"}]},
  {"name":"TSMC","type":"company","episodes":[1],"role":"Premier fondeur mondial de semi-conducteurs basé à Taïwan — fondé par Morris Chang (1987)","url":"tsmc.com","platform":"Site officiel","country":"TW"},
  {"name":"Tucano (tucano.sh)","type":"company","country":"BR","role":"Agent personnel IA open-source brésilien natif sur WhatsApp — fondé par Eduardo Machado","episodes":[],"section":"Miroir Brésil","url":"tucano.sh","platform":"Site officiel"},
  {"name":"Tucano 3 (Polygl0t)","type":"org","country":"BR-DE","role":"Initiative open-source de modèles de langage portugais (Université de Bonn / Brésil)","episodes":[],"section":"Miroir Brésil","url":"huggingface.co/collections/Polygl0t/tucano-3-think","platform":"Hugging Face"},
  {"name":"UC Berkeley","type":"org","episodes":[5],"role":"Université californienne de référence en sécurité de l'IA","url":"berkeley.edu","platform":"Portail officiel","country":"US"},
  {"name":"UFMG — Universidade Federal de Minas Gerais","type":"org","country":"BR","role":"Département d'informatique (DCC) de référence en apprentissage automatique (Belo Horizonte)","episodes":[],"section":"Miroir Brésil","url":"ufmg.br","platform":"Portail officiel"},
  {"name":"UFRGS","type":"org","country":"BR","role":"Université fédérale du Rio Grande do Sul, pôle de recherche en IA (Porto Alegre)","episodes":[],"section":"Miroir Brésil","url":"www.ufrgs.br","platform":"Portail officiel"},
  {"name":"UFRJ / COPPE","type":"org","country":"BR","role":"Université fédérale de Rio de Janeiro et son institut d'ingénierie COPPE (recherche IA)","episodes":[],"section":"Miroir Brésil","url":"coppe.ufrj.br","platform":"Portail officiel"},
  {"name":"UnB — Universidade de Brasília","type":"org","country":"BR","role":"Université fédérale de Brasília (recherche numérique, droit et IA dans la capitale fédérale)","episodes":[],"section":"Miroir Brésil","url":"unb.br","platform":"Portail officiel"},
  {"name":"Uncover","type":"company","country":"BR","role":"Startup brésilienne d'IA pour la mesure et l'optimisation des investissements marketing (São Paulo) — co-fondée par Daniel Guinezi","episodes":[],"section":"Miroir Brésil","url":"uncover.co","platform":"Site officiel"},
  {"name":"Unicamp (Recod.ai & Abaporu)","type":"org","country":"BR","role":"Université d'État de Campinas : licence IA, supercalculateur Abaporu et berceau de Maritaca AI","episodes":[],"section":"Miroir Brésil","url":"unicamp.br","platform":"Portail officiel"},
  {"name":"Unico","type":"company","country":"BR","role":"Licorne brésilienne d'identité numérique, biométrie IA et Human Token (São Paulo) — co-fondée par Diego Martins","episodes":[],"section":"Miroir Brésil","url":"unico.io","platform":"Site officiel"},
  {"name":"Université Cornell","type":"org","country":"US","role":"Université américaine de recherche (affiliation de l'historien Charles Petersen)","episodes":[1,3],"url":"cornell.edu","platform":"Portail officiel"},
  {"name":"Université Stanford","type":"org","episodes":[2,4,5,6],"role":"Université de recherche au cœur de la Silicon Valley & Stanford HAI","url":"stanford.edu","platform":"Portail officiel","country":"US"},
  {"name":"US AI Safety Institute (NIST)","type":"org","episodes":[5],"role":"Organisme public américain d'audit des modèles de frontière","url":"nist.gov/caisi","platform":"Portail officiel","country":"US"},
  {"name":"USP — Universidade de São Paulo (C4AI)","type":"org","country":"BR","role":"Premier pôle universitaire IA d'Amérique latine, hôte du C4AI (USP / IBM / FAPESP)","episodes":[],"section":"Miroir Brésil","url":"c4ai.inova.usp.br","platform":"Portail officiel"},
  {"name":"Don Valentine","sortKey":"Valentine","type":"person","country":"US","role":"Fondateur historique de Sequoia Capital (1972)","episodes":[1,2],"url":"en.wikipedia.org/wiki/Don_Valentine","platform":"Wikipedia","links":[{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Don_Valentine"}]},
  {"name":"Valor Capital Group","type":"company","country":"BR-US","role":"Fonds de capital-risque transfrontalier États-Unis / Brésil — co-fondé par Scott Sobel et Clifford Sobel","episodes":[],"section":"Miroir Brésil","url":"valorcapitalgroup.com","platform":"Site officiel"},
  {"name":"JD Vance","sortKey":"Vance","type":"person","episodes":[3],"role":"Vice-Président des États-Unis, ancien investisseur (Mithril Capital)","url":"x.com/JDVance","platform":"X","country":"US","links":[{"label":"X","url":"https://x.com/JDVance"}]},
  {"name":"Roxanne Varza","sortKey":"Varza","type":"person","country":"FR-US","role":"Directrice de Station F (campus parisien de plus de 1 000 startups)","episodes":[],"section":"Miroir France","url":"x.com/roxannevarza","platform":"X · LinkedIn · Blog","links":[{"label":"X","url":"https://x.com/roxannevarza"},{"label":"LinkedIn","url":"https://fr.linkedin.com/in/roxannevarza"},{"label":"Blog","url":"https://techbaguette.com/"}]},
  {"name":"Vega Robotics","type":"company","country":"BR","role":"Startup brésilienne de vision par ordinateur et robotique industrielle (Empresa-Filha Unicamp, Campinas) — co-fondée par Rafael da Silva Maciel et Danilo C. Souza","episodes":[],"section":"Miroir Brésil","url":"vegarobotics.com.br","platform":"Site officiel"},
  {"name":"David Vélez","sortKey":"Velez","type":"person","country":"CO-BR","role":"Co-fondateur et CEO de Nubank","episodes":[1,3],"section":"Miroir Brésil","url":"x.com/velez_david","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/velez_david"},{"label":"LinkedIn","url":"https://linkedin.com/in/david-v%C3%A9lez-1004875"}]},
  {"name":"Velo Partners","type":"company","country":"US","role":"Société d'investissement Tech (Partner : Juan Pablo Zurcher)","episodes":[2],"url":"velopartners.co.uk","platform":"Site officiel"},
  {"name":"Brian Venturo","sortKey":"Venturo","type":"person","country":"US","role":"Co-fondateur et Chief Strategy Officer de CoreWeave","episodes":[2],"url":"x.com/BrianVenturo","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/BrianVenturo"},{"label":"LinkedIn","url":"https://linkedin.com/in/brian-venturo-6719b812"}]},
  {"name":"Paulo Veras","sortKey":"Veras","type":"person","country":"BR","role":"Co-fondateur de 99 (mobilité urbaine, Brésil)","episodes":[6],"section":"Miroir Brésil","url":"99app.com","platform":"99","links":[{"label":"99","url":"https://99app.com"}]},
  {"name":"Guillaume Verdon","sortKey":"Verdon","type":"person","episodes":[1,3],"role":"Physicien et fondateur du mouvement e/acc (Beff Jezos)","url":"x.com/GillVerd","platform":"X · LinkedIn","country":"CA-US","links":[{"label":"X","url":"https://x.com/GillVerd"},{"label":"LinkedIn","url":"https://linkedin.com/in/gverdon"}]},
  {"name":"Jean-Philippe Vert","sortKey":"Vert","type":"person","country":"FR","role":"Co-fondateur et CEO de Bioptimus (modèles de fondation IA pour la biologie)","episodes":[],"section":"Miroir France","url":"x.com/jeanphi_vert","platform":"X · LinkedIn · Site personnel","links":[{"label":"X","url":"https://x.com/jeanphi_vert"},{"label":"LinkedIn","url":"https://fr.linkedin.com/in/djipay"},{"label":"Site personnel","url":"https://jpvert.github.io/"}]},
  {"name":"Leonardo Vieira","sortKey":"Vieira","type":"person","country":"BR","role":"Co-fondateur de Tractian (licorne brésilienne d'IA industrielle)","episodes":[],"section":"Miroir Brésil","url":"tractian.com","platform":"Tractian","links":[{"label":"Tractian","url":"https://tractian.com"}]},
  {"name":"Voltalia","type":"company","country":"FR-BR","role":"Producteur d'énergies renouvelables partenaire du projet de data center IA ByteDance à Pecém (Ceará) — fondé par Robert Klein (2005)","episodes":[2],"section":"Miroir Brésil","url":"https://www.linkedin.com/company/voltalia","platform":"LinkedIn"},
  {"name":"Gilles Wainrib","sortKey":"Wainrib","type":"person","country":"FR","role":"Co-fondateur d'Owkin (IA pour la recherche biomédicale)","episodes":[],"section":"Miroir France","url":"x.com/gilles_wainrib","platform":"X","links":[{"label":"X","url":"https://x.com/gilles_wainrib"}]},
  {"name":"Alexandr Wang","sortKey":"Wang","type":"person","country":"US","role":"Co-fondateur de Scale AI","episodes":[2],"section":"Miroir Brésil","url":"x.com/alexandr_wang","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/alexandr_wang"},{"label":"LinkedIn","url":"https://linkedin.com/in/alexandrwang"}]},
  {"name":"Warburg Pincus","type":"company","country":"US","role":"Fonds international de private equity investisseur dans Blip — co-fondé par Eric Warburg et Lionel Pincus","episodes":[],"section":"Miroir Brésil","url":"warburgpincus.com","platform":"Site officiel"},
  {"name":"Jason Warner","sortKey":"Warner","type":"person","country":"US","role":"Co-fondateur et co-CEO de Poolside (modèles IA de génie logiciel, États-Unis)","episodes":[],"section":"Miroir France","url":"x.com/jasoncwarner","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/jasoncwarner"},{"label":"LinkedIn","url":"https://linkedin.com/in/jcw148"}]},
  {"name":"Waymo","type":"company","episodes":[6],"role":"Véhicules autonomes et flottes de robotaxis (filiale d'Alphabet) — issu du projet Google lancé par Sebastian Thrun, Larry Page et Sergey Brin (co-CEO : Dmitri Dolgov)","url":"waymo.com","platform":"Site officiel","country":"US"},
  {"name":"Ronald Wayne","sortKey":"Wayne","type":"person","country":"US","role":"Co-fondateur d'Apple","episodes":[4],"url":"x.com/ronaldgwayne","platform":"X · Site personnel","links":[{"label":"X","url":"https://x.com/ronaldgwayne"},{"label":"Site personnel","url":"https://www.ronaldgwayne.com/"}]},
  {"name":"Wayve","type":"company","country":"GB","role":"Pionnier britannique de l'IA embarquée (Embodied AI) pour la conduite autonome — co-fondé par Alex Kendall et Amar Shah","episodes":[6],"section":"Miroir France","url":"https://x.com/wayve_ai","platform":"X"},
  {"name":"Wellhub","type":"company","country":"BR","role":"Plateforme de bien-être d'entreprise (ex-Gympass), connectée à Meta Muse au Brésil — fondée par Cesar Carvalho, João Thayro et Vinicius Ferriani","episodes":[6],"section":"Miroir Brésil","url":"wellhub.com","platform":"Site officiel"},
  {"name":"Edward Wible","sortKey":"Wible","type":"person","country":"US-BR","role":"Co-fondateur de Nubank","episodes":[1,3],"section":"Miroir Brésil","url":"international.nubank.com.br","platform":"Nubank","links":[{"label":"Nubank","url":"https://international.nubank.com.br"}]},
  {"name":"WideLabs","type":"company","country":"BR","role":"Fonderie d'IA souveraine brésilienne, créatrice d'Amazônia IA (Porto Alegre) — co-fondée par Nelson Leoni","episodes":[],"section":"Miroir Brésil","url":"widelabs.com.br","platform":"Site officiel"},
  {"name":"Winnin","type":"company","country":"BR","role":"Plateforme carioca d'analyse de tendances vidéo et culturelles par IA (Rio de Janeiro) — co-fondée par Gian Martinez, Erich Oliveira et Carlos Camolese","episodes":[],"section":"Miroir Brésil","url":"winnin.com","platform":"Site officiel"},
  {"name":"Thomas Wolf","sortKey":"Wolf","type":"person","country":"FR-US","role":"Co-fondateur et Chief Science Officer de Hugging Face","episodes":[2],"section":"Miroir France","url":"x.com/Thom_Wolf","platform":"X · LinkedIn · Site personnel","links":[{"label":"X","url":"https://x.com/Thom_Wolf"},{"label":"LinkedIn","url":"https://uk.linkedin.com/in/thom-wolf"},{"label":"Site personnel","url":"https://thomwolf.io/"}]},
  {"name":"Steve Wozniak","sortKey":"Wozniak","type":"person","country":"US","role":"Co-fondateur d'Apple","episodes":[4],"url":"x.com/stevewoz","platform":"X · Site personnel","links":[{"label":"X","url":"https://x.com/stevewoz"},{"label":"Site personnel","url":"https://woz.org/"}]},
  {"name":"xAI","type":"company","country":"US","role":"Laboratoire d'IA créateur de Grok — fondé par Elon Musk (2023)","episodes":[1,2,3],"section":"Miroir Brésil","url":"x.ai","platform":"Site officiel"},
  {"name":"Y Combinator","type":"company","episodes":[1,2,3,4],"role":"Accélérateur de startups emblématique basé à San Francisco — co-fondé par Paul Graham, Jessica Livingston, Trevor Blackwell et Robert Tappan Morris","url":"ycombinator.com","platform":"Site officiel","country":"US"},
  {"name":"Ji Yichao","sortKey":"Ji","type":"person","country":"CN-SG","role":"Co-fondateur et Chief Scientist de Manus","episodes":[6],"section":"Miroir Brésil","url":"x.com/peakji","platform":"X","links":[{"label":"X","url":"https://x.com/peakji"}]},
  {"name":"Zhang Yiming","sortKey":"Zhang","type":"person","country":"CN","role":"Fondateur de ByteDance (TikTok)","episodes":[],"section":"Miroir Brésil","url":"en.wikipedia.org/wiki/Zhang_Yiming","platform":"Wikipedia","links":[{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Zhang_Yiming"}]},
  {"name":"Matei Zaharia","sortKey":"Zaharia","type":"person","country":"CA-US","role":"Co-fondateur et CTO de Databricks, créateur d'Apache Spark","episodes":[2],"section":"Miroir Brésil","url":"x.com/matei_zaharia","platform":"X · LinkedIn · Page personnelle","links":[{"label":"X","url":"https://x.com/matei_zaharia"},{"label":"LinkedIn","url":"https://linkedin.com/in/mateizaharia"},{"label":"Page personnelle","url":"https://people.csail.mit.edu/matei/"}]},
  {"name":"Zapia","type":"company","country":"UY","role":"Assistant personnel IA sur WhatsApp très adopté au Brésil (>8 M d'utilisateurs, 19,3 M$ levés, saisine du CADE) — co-fondé par Juan Pablo Pereira, Nicolás Loeff, Martín Alcalá Rubí, Juan Olloniego et Pablo Rodríguez-Bocca","episodes":[1,3,6],"section":"Miroir Brésil","url":"zapia.com","platform":"Site officiel"},
  {"name":"Neil Zeghidour","sortKey":"Zeghidour","type":"person","country":"FR","role":"Co-fondateur et CEO de Gradium (spin-off IA vocale de Kyutai, ex-DeepMind / Meta FAIR)","episodes":[3,4],"section":"Miroir France","url":"x.com/neilzegh","platform":"X","links":[{"label":"X","url":"https://x.com/neilzegh"}]},
  {"name":"Ren Zhengfei","sortKey":"Ren","type":"person","country":"CN","role":"Fondateur et CEO de Huawei","episodes":[3],"section":"Fact-Checking","url":"en.wikipedia.org/wiki/Ren_Zhengfei","platform":"Wikipedia","links":[{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Ren_Zhengfei"}]},
  {"name":"Nívio Ziviani","sortKey":"Ziviani","type":"person","country":"BR","role":"Professeur émérite à l'UFMG et co-fondateur de Kunumi","episodes":[],"section":"Miroir Brésil","url":"en.wikipedia.org/wiki/Nivio_Ziviani","platform":"Wikipedia","links":[{"label":"Wikipedia","url":"https://en.wikipedia.org/wiki/Nivio_Ziviani"}]},
  {"name":"Mark Zuckerberg","sortKey":"Zuckerberg","type":"person","country":"US","role":"Co-fondateur et CEO de Meta (stratégie open-weight Llama & IA)","episodes":[1,2,3,4,5],"url":"x.com/finkd","platform":"X","links":[{"label":"X","url":"https://x.com/finkd"}]},
  {"name":"Juan Pablo Zurcher","sortKey":"Zurcher","type":"person","episodes":[2],"role":"Partner chez Velo Partners, ex-Head of Global Supercharger chez Tesla","url":"","platform":"","country":"US"},
  {"name":"DINUM","type":"org","country":"FR","role":"Direction interministérielle du numérique : pilote le plan « Notre IA », le socle Albert API, L'Assistant et la doctrine de remplaçabilité — dirigée par Walter Arnaud (depuis juin 2026)","episodes":[],"section":"Miroir France","url":"numerique.gouv.fr","platform":"Portail officiel"},
  {"name":"DGFiP","type":"org","country":"FR","role":"Direction générale des Finances publiques : opère Nubo, le cloud interne de l'État cité pour le socle interministériel IA — dirigée par Amélie Verdier","episodes":[],"section":"Miroir France","url":"impots.gouv.fr","platform":"Portail officiel"},
  {"name":"Direction générale du Trésor","type":"org","country":"FR","role":"Administration économique du ministère de l'Économie (DG Trésor), qui a interrompu un test hors ligne du modèle chinois Qwen en juin 2026 pour réponses orientées — dirigée par Bertrand Dumont","episodes":[],"section":"Miroir France","url":"tresor.economie.gouv.fr","platform":"Portail officiel"},
  {"name":"BAAI","type":"org","country":"CN","role":"Beijing Academy of Artificial Intelligence : institut de recherche chinois à l'origine des modèles bge-m3 et bge-reranker-v2-m3 du catalogue Albert API — fondé par Zhang Hongjiang, présidé par Wang Zhongyuan","episodes":[],"section":"Miroir France","url":"baai.ac.cn/en/about-us","platform":"Portail officiel"},
  {"name":"Campus AI","type":"org","country":"FR","role":"Projet de campus de calcul IA à Fouju (Seine-et-Marne), porté par MGX, Bpifrance, Mistral AI et NVIDIA, où Mistral a sécurisé jusqu'à 200 MW (distinct du centre des Ulis)","episodes":[],"section":"Miroir France","url":"presse.bpifrance.fr/?p=244586","platform":"Communiqué Bpifrance"},
  {"name":"3DS Outscale","type":"company","country":"FR","role":"Fournisseur français de cloud qualifié SecNumCloud, filiale de Dassault Systèmes, hébergeant les données de L'Assistant et d'Albert API — fondé par Laurent Seror, dirigé par Philippe Miltin","episodes":[],"section":"Miroir France","url":"fr.outscale.com","platform":"Site officiel"},
  {"name":"Dassault Systèmes","type":"company","country":"FR","role":"Groupe logiciel industriel français, maison mère de 3DS Outscale — co-fondé par Charles Edelstenne et Francis Bernard, présidé par Pascal Daloz","episodes":[],"section":"Miroir France","url":"3ds.com","platform":"Site officiel"},
  {"name":"S3NS","type":"company","country":"FR","role":"Entreprise française de cloud de confiance qualifié SecNumCloud (coentreprise Thales et Google Cloud), hébergeant les enregistrements de Transcripts — présidée par Hélène Bringer, dirigée par Cyprien Falque","episodes":[],"section":"Miroir France","url":"s3ns.io","platform":"Site officiel"},
  {"name":"Thales","type":"company","country":"FR","role":"Groupe français d'électronique, défense et cybersécurité, co-fondateur de S3NS avec Google Cloud — présidé par Patrice Caine","episodes":[],"section":"Miroir France","url":"thalesgroup.com","platform":"Site officiel"},
  {"name":"LightOn","type":"company","country":"FR","role":"Startup française d'IA générative cotée sur Euronext Growth, dont le modèle ouvert LightOnOCR-3-4B figure au catalogue Albert API — co-fondée par Igor Carron, Laurent Daudet, Florent Krzakala et Sylvain Gigan","episodes":[],"section":"Miroir France","url":"lighton.ai","platform":"Site officiel"},
  {"name":"Digital Realty","type":"company","country":"US","role":"Opérateur américain de centres de données hébergeant le centre de calcul de 10 MW de Mistral AI aux Ulis (Essonne) — présidé et dirigé par Andrew Power","episodes":[],"section":"Miroir France","url":"digitalrealty.com","platform":"Site officiel"},
  {"name":"DeepSeek","type":"company","country":"CN","role":"Laboratoire chinois d'IA open-weight dont le modèle DeepSeek V4 Flash figure au catalogue Albert API de l'État français — fondé par Liang Wenfeng","episodes":[],"section":"Miroir France","url":"deepseek.com","platform":"Site officiel"},
  {"name":"MGX","type":"company","country":"INT","role":"Fonds d'investissement d'Abou Dabi dédié à l'IA, partenaire du projet Campus AI en France avec Bpifrance, Mistral AI et NVIDIA — dirigé par Ahmed Yahia Al Idrissi","episodes":[],"section":"Miroir France","url":"mgx.ae","platform":"Site officiel"},
  {"name":"Walter Arnaud","sortKey":"Arnaud","type":"person","country":"FR","role":"Directeur interministériel du numérique (DINUM) depuis juin 2026","episodes":[],"section":"Miroir France","url":"numerique.gouv.fr/directeurs-numerique-etat/","platform":"Profil officiel"},
  {"name":"Amélie Verdier","sortKey":"Verdier","type":"person","country":"FR","role":"Directrice générale des Finances publiques (DGFiP, opérateur du cloud Nubo)","episodes":[],"section":"Miroir France","url":"fr.linkedin.com/in/amelieverdier","platform":"LinkedIn · Wikipédia","links":[{"label":"LinkedIn","url":"https://fr.linkedin.com/in/amelieverdier"},{"label":"Wikipédia","url":"https://fr.wikipedia.org/wiki/Am%C3%A9lie_Verdier"}]},
  {"name":"Bertrand Dumont","sortKey":"Dumont","type":"person","country":"FR","role":"Directeur général du Trésor (Direction générale du Trésor)","episodes":[],"section":"Miroir France","url":"fr.linkedin.com/in/bertrand-dumont-10014917a","platform":"LinkedIn · Wikipédia","links":[{"label":"LinkedIn","url":"https://fr.linkedin.com/in/bertrand-dumont-10014917a"},{"label":"Wikipédia","url":"https://fr.wikipedia.org/wiki/Bertrand_Dumont"}]},
  {"name":"Laurent Seror","sortKey":"Seror","type":"person","country":"FR","role":"Fondateur de 3DS Outscale (2010)","episodes":[],"section":"Miroir France","url":"x.com/lseror","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/lseror"},{"label":"LinkedIn","url":"https://fr.linkedin.com/in/lseror/en"}]},
  {"name":"Philippe Miltin","sortKey":"Miltin","type":"person","country":"FR","role":"Directeur général de 3DS Outscale","episodes":[],"section":"Miroir France","url":"fr.linkedin.com/in/philippe-miltin","platform":"LinkedIn"},
  {"name":"Pascal Daloz","sortKey":"Daloz","type":"person","country":"FR","role":"Président-directeur général de Dassault Systèmes","episodes":[],"section":"Miroir France","url":"fr.linkedin.com/in/pascal-daloz-43b39","platform":"LinkedIn · Profil officiel","links":[{"label":"LinkedIn","url":"https://fr.linkedin.com/in/pascal-daloz-43b39"},{"label":"Profil officiel","url":"https://www.3ds.com/about/company/leadership/pascal-daloz"}]},
  {"name":"Charles Edelstenne","sortKey":"Edelstenne","type":"person","country":"FR","role":"Co-fondateur de Dassault Systèmes (1981)","episodes":[],"section":"Miroir France","url":"fr.wikipedia.org/wiki/Charles_Edelstenne","platform":"Wikipédia"},
  {"name":"Francis Bernard","sortKey":"Bernard","type":"person","country":"FR","role":"Co-fondateur de Dassault Systèmes (1981)","episodes":[],"section":"Miroir France","url":"fr.wikipedia.org/wiki/Francis_Bernard_(ing%C3%A9nieur)","platform":"Wikipédia"},
  {"name":"Hélène Bringer","sortKey":"Bringer","type":"person","country":"FR","role":"Présidente de S3NS (cloud de confiance Thales / Google Cloud)","episodes":[],"section":"Miroir France","url":"fr.linkedin.com/in/h%C3%A9l%C3%A8ne-bringer-81614719","platform":"LinkedIn"},
  {"name":"Cyprien Falque","sortKey":"Falque","type":"person","country":"FR","role":"Directeur général (CEO) de S3NS","episodes":[],"section":"Miroir France","url":"fr.linkedin.com/in/cyprien-falque-05878131","platform":"LinkedIn"},
  {"name":"Patrice Caine","sortKey":"Caine","type":"person","country":"FR","role":"Président-directeur général de Thales","episodes":[],"section":"Miroir France","url":"fr.linkedin.com/in/patrice-caine","platform":"LinkedIn · Profil officiel","links":[{"label":"LinkedIn","url":"https://fr.linkedin.com/in/patrice-caine"},{"label":"Profil officiel","url":"https://www.thalesgroup.com/fr/propos-de-thales/patrice-caine"}]},
  {"name":"Igor Carron","sortKey":"Carron","type":"person","country":"FR","role":"Co-fondateur et co-CEO de LightOn","episodes":[],"section":"Miroir France","url":"x.com/IgorCarron","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/IgorCarron"},{"label":"LinkedIn","url":"https://fr.linkedin.com/in/igorcarron"}]},
  {"name":"Laurent Daudet","sortKey":"Daudet","type":"person","country":"FR","role":"Co-fondateur et co-CEO de LightOn","episodes":[],"section":"Miroir France","url":"x.com/Laurent_Daudet","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/Laurent_Daudet"},{"label":"LinkedIn","url":"https://www.linkedin.com/in/laurent-daudet-a845b02"}]},
  {"name":"Florent Krzakala","sortKey":"Krzakala","type":"person","country":"FR","role":"Co-fondateur de LightOn, professeur à l'EPFL","episodes":[],"section":"Miroir France","url":"x.com/KrzakalaF","platform":"X"},
  {"name":"Sylvain Gigan","sortKey":"Gigan","type":"person","country":"FR","role":"Co-fondateur de LightOn, professeur à Sorbonne Université","episodes":[],"section":"Miroir France","url":"x.com/sylvaingigan","platform":"X · LinkedIn","links":[{"label":"X","url":"https://x.com/sylvaingigan"},{"label":"LinkedIn","url":"https://fr.linkedin.com/in/sylvain-gigan-5036913"}]},
  {"name":"Andrew Power","sortKey":"Power","type":"person","country":"US","role":"Président et CEO de Digital Realty","episodes":[],"section":"Miroir France","url":"digitalrealty.com/about/leadership","platform":"Profil officiel"},
  {"name":"Liang Wenfeng","sortKey":"Liang","type":"person","country":"CN","role":"Fondateur de DeepSeek","episodes":[],"section":"Miroir France","url":"en.wikipedia.org/wiki/Liang_Wenfeng","platform":"Wikipédia"},
  {"name":"Ahmed Yahia Al Idrissi","sortKey":"Al Idrissi","type":"person","country":"INT","role":"Directeur général (CEO) de MGX","episodes":[],"section":"Miroir France","url":"moeveglobal.com/en/the-company/corporate-governance/board-directors/ahmed-yahia-ai-idrissi","platform":"Profil officiel"},
  {"name":"Zhang Hongjiang","sortKey":"Zhang","type":"person","country":"CN","role":"Président fondateur du BAAI (Beijing Academy of Artificial Intelligence)","episodes":[],"section":"Miroir France","url":"en.wikipedia.org/wiki/Zhang_Hongjiang","platform":"Wikipédia"},
  {"name":"Wang Zhongyuan","sortKey":"Wang","type":"person","country":"CN","role":"Président du BAAI (Beijing Academy of Artificial Intelligence)","episodes":[],"section":"Miroir France","url":"baai.ac.cn/en/about-us","platform":"Profil officiel"}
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
          "<strong>InvestAI : 200 Md€</strong> mobilisés (dont 20 Md€ pour les <em>AI Gigafactories</em> européennes, <a href=\"https://www.europeaneconomics.com/en/investai-initiative-ai-gigafactories/\" target=\"_blank\" rel=\"noopener noreferrer\">European Economics</a>) + <strong>109 Md€</strong> d'investissements privés annoncés au Sommet IA de Paris.",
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
          "<strong>Terrain idéal pour les agents vocaux WhatsApp, contre-pied sur le travail et universités pionnières</strong> : lancement de <strong>Meta Muse</strong> en voix portugaise (déc. 2026), essor de <strong>Zapia</strong>, <strong>Luzia</strong> et <strong>Magie</strong>, universités en pointe (<strong>UFG/CEIA du Prof. Anderson Soares</strong>, USP, Unicamp, CIn-UFPE), et fin de la semaine 6×1 à l'opposé du 996 californien."
        ]
      ]
    }
  },
  "scopeNote": "Périmètre vérifié (4 classements officiels 2026 : CB Insights AI 100, Ranking 100 Open Startups catégorie IA, Mapa IA Brasil / MSW Capital, IA no Brasil). Zapia (>8 M d'utilisateurs, 19,3 M$ levés, saisine du CADE contre Meta — acteur régional uruguayen) et Luzia (95 M de téléchargements dont ~50 % des utilisateurs au Brésil, siège à Madrid, soutenu par Monashees — El Mundo, déc. 2026) sont deux acteurs internationaux majeurs sur WhatsApp au Brésil, cités dans les usages (INSIDERS #1 & #6) mais séparés des startups 100 % brésiliennes.",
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
          "brHtml": "Le Brésil est un laboratoire mondial des agents du quotidien. En décembre 2026, <strong>Nubank</strong> a ouvert l'accès des comptes aux agents IA (ChatGPT, Claude) pour préparer des paiements <strong>Pix</strong> (<a href=\"https://tecnoblog.net/noticias/nubank-libera-chatgpt-claude-e-outros-agentes-de-ia-direto-na-conta/\" target=\"_blank\" rel=\"noopener noreferrer\">Tecnoblog</a>). Sur <strong>WhatsApp</strong> — véritable système d'exploitation du pays —, le Brésil a été choisi parmi les tout premiers marchés mondiaux pour le lancement de <strong>Meta Muse</strong> le 3 décembre 2026 (<a href=\"https://about.fb.com/br/news/2026/12/muse-o-agente-pessoal-de-ia-da-meta-chega-ao-brasil/\" target=\"_blank\" rel=\"noopener noreferrer\">Meta Brasil</a>), aux côtés d'agents indépendants très utilisés au Brésil comme <strong>Zapia</strong> (19,3 M$ levés, Uruguay), <strong>Luzia</strong> (95 M de téléchargements, dont ~50 % des utilisateurs cumulés au Brésil ; <a href=\"https://www.elmundo.es/economia/empresas/2026/12/22/6b256f7afc6c83dc2b8b4577.html\" target=\"_blank\" rel=\"noopener noreferrer\">El Mundo, 22 déc. 2026</a>), <strong>Magie</strong> (agent financier Pix sur WhatsApp) et <strong>WhatsApp Business AI</strong> pour les PME."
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
          "brHtml": "Les Brésiliens sont déjà parmi les plus gros utilisateurs mondiaux de notes vocales sur WhatsApp. C'est pourquoi <strong>Meta a lancé son agent personnel Muse au Brésil dès le 3 décembre 2026</strong> (l'un des tout premiers pays au monde), avec une <strong>voix fluide en portugais brésilien ajoutée le 16 décembre 2026</strong> et plus de 18 connecteurs locaux (Magalu, Shopee, Carrefour, Localiza, Natura, Renner, CVC, Wellhub, Gmail, Google Drive) (<a href=\"https://g1.globo.com/tecnologia/noticia/2026/12/16/muse-agente-de-ia-da-meta-ganha-voz-em-portugues-no-brasil.ghtml\" target=\"_blank\" rel=\"noopener noreferrer\">G1, 16 déc. 2026</a> ; <a href=\"https://olhardigital.com.br/2026/12/18/reviews/testamos-o-agente-muse-da-meta-que-agora-conversa-em-portugues-fluido-como-em-uma-ligacao/\" target=\"_blank\" rel=\"noopener noreferrer\">Olhar Digital, 18 déc. 2026</a>). En parallèle, <strong>Zapia</strong>, <strong>Luzia</strong> (~50 % de ses ~90 M d'utilisateurs cumulés au Brésil ; <a href=\"https://www.elmundo.es/economia/empresas/2026/12/22/6b256f7afc6c83dc2b8b4577.html\" target=\"_blank\" rel=\"noopener noreferrer\">El Mundo, 22 déc. 2026</a>), <strong>Magie</strong>, <strong>Instinct</strong> (sauvé sur WhatsApp au Brésil par le CADE) et <strong>Lero</strong> (voix IA brésilienne) confirment que l'adoption des agents personnels IA explose au Brésil — <strong>Muse</strong> bénéficiant d'une distribution immédiate sans friction dans WhatsApp. <em>(Note : contrairement à <strong>Muse</strong> de Meta, les agents autonomes web comme Manus restent encore cantonnés à un public tech/early-adopters au Brésil, bien loin de l'audience grand public de WhatsApp.)</em>"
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
  kicker: "Bonus éditorial · France Regard d'un Français installé à Brasília",
  title: "Bonus : Miroir France — le pôle IA européen entre Silicon Valley et Brésil",
  lead: "Parce que ce dossier est rédigé par un Français vivant à Brasília, impossible d'observer la Silicon Valley et le Brésil sans un regard analytique sur la France. Paris s'est imposé comme le premier pôle IA d'Europe continentale grâce à son école de mathématiques, à son électricité bas carbone et à une diaspora omniprésente dans la Silicon Valley (Yann LeCun, Nicolas Dessaigne, Julien Chaumond, Clément Delangue, Carlos Diaz). Mais la position réelle de la France est plus nuancée que son discours officiel : elle associe une politique industrielle de soutien à des acteurs européens (Mistral AI, Kyutai, LightOn) et, dans l'administration, un socle multi-modèles pragmatique hébergé en France (SecNumCloud) qui privilégie la maîtrise des données et la remplaçabilité sur la puissance de frontière. Cette section suit la même ossature que le Miroir Brésil — enrichie d'un volet dédié à l'IA dans l'État : synthèse, usages, investissements, IA dans l'État, startups, géographie académique et réglementation.",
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
      ["<strong>Modèles &amp; stratégie</strong>", "Double ligne : soutien industriel aux acteurs open-weight et open-science (Mistral AI, Kyutai, LightOn) et, dans l'État, socle multi-modèles pragmatique (Albert API) mêlant modèles ouverts américains, chinois et français + Mistral Medium 3.5 sous contrat.", "Écart de moyens face aux tours de table américains en dizaines de milliards de dollars ; aucun modèle de frontière en production dans l'administration courante."],
      ["<strong>Capital</strong>", "<a href=\"https://presse.bpifrance.fr/bpifrance-dresse-le-bilan-sur-le-deploiement-de-ses-dispositifs-visant-a-developper-lecosysteme-ia-et-soutenir-lappropriation-de-lintelligence-artificielle-par-les-entreprises-francaises/?lang=fra\" target=\"_blank\" rel=\"noopener noreferrer\">Bpifrance</a> a investi 240 M€ en capital développement dans l'IA en 2025 selon son bilan (contre 17 M€ en 2024 ; certaines notes Caisse des Dépôts / presse mentionnent 220 M€) ; écosystème Station F.", "Capital late-stage plus rare qu'aux États-Unis ; dépendance aux fonds américains pour les très grosses levées."],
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
      ["Bpifrance", "<strong>240 M€</strong> investis en capital développement dans l'IA en 2025 (17 M€ en 2024 ; <a href=\"https://presse.bpifrance.fr/bpifrance-dresse-le-bilan-sur-le-deploiement-de-ses-dispositifs-visant-a-developper-lecosysteme-ia-et-soutenir-lappropriation-de-lintelligence-artificielle-par-les-entreprises-francaises/?lang=fra\" target=\"_blank\" rel=\"noopener noreferrer\">bilan Bpifrance fév. 2026</a> — certaines notes CDC/presse citent 220 M€) ; engagement annoncé de 10 Md€ dans l'IA sur cinq ans (fév. 2025)", "Bras financier public de la stratégie IA française."],
      ["Infrastructure privée de calcul", "Mistral AI : prêt bancaire de <strong>229 M€</strong> pour son centre de calcul de 10 MW aux Ulis (Essonne), <strong>garanti à 50 % (114,5 M€) par l'État</strong> via la Garantie des projets stratégiques de <a href=\"https://presse.bpifrance.fr/souverainete-numerique-letat-mobilise-pour-la-premiere-fois-la-garantie-des-projets-strategiques-pour-accompagner-une-infrastructure-dintelligence-artificielle-portee-par-mistral/?lang=fra\" target=\"_blank\" rel=\"noopener noreferrer\">Bpifrance (15 déc. 2026)</a> — hébergé sur le campus de l'américain <strong>Digital Realty</strong>, distinct du projet <strong>Campus AI</strong> à Fouju (MGX, Bpifrance, Mistral AI, NVIDIA : jusqu'à 200 MW sécurisés, <a href=\"https://presse.bpifrance.fr/?p=244586\" target=\"_blank\" rel=\"noopener noreferrer\">Bpifrance, juin 2026</a>).", "Politique industrielle de calcul adossée à une garantie publique ; le terme « souverain » mérite d'être nuancé dès lors que le site des Ulis est hébergé chez un opérateur américain."],
      ["IA-Clusters France 2030", "<strong>9</strong> clusters labellisés, <strong>360 M€</strong> au total (<a href=\"https://anr.fr/fr/actus/details/news/intelligence-artificielle-9-nouveaux-ia-clusters-et-2-nouveaux-laureats-competences-et-metie/\" target=\"_blank\" rel=\"noopener noreferrer\">ANR / France 2030</a>)", "Maillage territorial de la recherche et de la formation en IA."]
    ]
  },
  stateAi: {
    kicker: "Enquête · Plan « Notre IA » & socle Albert API (déc. 2026)",
    title: "L'IA dans l'État : le discours et la réalité",
    briefLine: "L'IA dans l'État (plan « Notre IA ») — socle multi-modèles hébergé en France (SecNumCloud) : 10 modèles sur Albert API (8 ouverts dont 6 étrangers, 2 Mistral propriétaires), ~40 000 agents/mois sur L'Assistant, zéro modèle de frontière en production.",
    thesisHtml: "<strong>Position de fond — au-delà du discours souverainiste :</strong> la France n'est ni en retard ni aveuglément chauvine. En pratique, l'État a bâti un socle multi-modèles pragmatique, hébergé en France sur des clouds qualifiés SecNumCloud, qui privilégie la confidentialité des données et la réversibilité sur la puissance de frontière. Quatre idées clés résument ce grand écart : (1) <strong>le discours politique</strong> met en avant une « IA de frontière souveraine » avec Mistral AI, mais <strong>la pratique opérationnelle</strong> associe modèles ouverts intermédiaires (américains, chinois, français) et Mistral Medium 3.5 sous contrat, sans aucun modèle de frontière en production ; (2) <strong>la vraie souveraineté technique</strong> repose sur le contrôle de l'infrastructure, l'hébergement, la vérification des licences et la remplaçabilité — pas sur le passeport de l'éditeur ; (3) <strong>la politique industrielle</strong> (soutenir un acteur européen comme Mistral AI) est légitime, mais doit rester distincte du choix quotidien des outils publics (doctrine de remplaçabilité de la DINUM) ; (4) <strong>souveraineté juridique, sécurité technique et performance</strong> sont trois propriétés distinctes. <a href=\"https://medium.com/@pierre_guillou/lia-dans-l-%C3%A9tat-fran%C3%A7ais-le-grand-%C3%A9cart-entre-le-discours-souverainiste-et-la-r%C3%A9alit%C3%A9-86fcf5284f41\" target=\"_blank\" rel=\"noopener noreferrer\"><strong>Lire l'enquête complète sur Medium (Pierre Guillou, 28 déc. 2026) →</strong></a>",
    headers: ["Volet", "Réalité constatée dans l'État (déc. 2026)", "Écart avec le discours & lecture"],
    rows: [
      ["<strong>Plan « Notre IA » &amp; cap affiché</strong>", "Lancé le 16 juin 2026 et dressé en bilan en décembre 2026 (<a href=\"https://presse.economie.gouv.fr/plan-notre-ia-six-mois-apres-letat-tient-le-cap-et-accelere/\" target=\"_blank\" rel=\"noopener noreferrer\">ministère de l'Économie, 4 déc. 2026</a>) autour d'une « IA de frontière souveraine » construite avec Mistral AI.", "Le discours officiel insiste sur un huis clos tricolore ; la documentation technique montre une boîte à outils internationale enfermée dans des serveurs français."],
      ["<strong>Catalogue Albert API (10 modèles)</strong>", "Depuis le 1er déc. 2026, le socle interministériel compte <strong>10 modèles</strong> (<a href=\"https://guides.ia.numerique.gouv.fr/albert-api/modeles/available-models\" target=\"_blank\" rel=\"noopener noreferrer\">documentation officielle Albert API</a>) : <strong>8 à poids ouverts</strong> (3 américains : OpenAI, Google ; 3 chinois : <strong>DeepSeek</strong>, <strong>BAAI</strong> ; 2 français : Mistral AI, <strong>LightOn</strong>) et <strong>2 modèles Mistral classés « Propriétaire »</strong> réservés aux administrations partenaires.", "6 modèles sur 10 proviennent d'éditeurs étrangers (américains et chinois). Grâce aux alias techniques d'Albert API, la DINUM peut remplacer un modèle (ex. passage de Mistral Small 3.2 à Google Gemma 4) sans réécrire les applications ministérielles."],
      ["<strong>L'Assistant des agents publics</strong>", "Utilisé par plus de <strong>80 000 agents</strong> au total, dont environ <strong>40 000 utilisateurs actifs par mois</strong>. Moteur principal actuel : <strong>Mistral Medium 3.5</strong>, modèle commercial utilisé sous contrat et classé « Propriétaire » (<a href=\"https://guides.ia.numerique.gouv.fr/assistant-ia/depannage/faq\" target=\"_blank\" rel=\"noopener noreferrer\">FAQ officielle de L'Assistant</a>).", "L'outil le plus visible de l'État tourne sur un modèle commercial sous contrat, et non sur un modèle ouvert librement réappropriable comme les 8 modèles Apache 2.0 / MIT du catalogue."],
      ["<strong>Absence de modèle de frontière</strong>", "<strong>Zéro modèle de frontière</strong> en production dans l'administration courante : uniquement des modèles de taille légère à intermédiaire réservés aux agents publics (hors défense/cyber).", "Choix inverse de l'État fédéral américain (GSA OneGov, Pentagone), qui achète directement l'accès à ChatGPT, Claude, Gemini et Grok : Washington assume la dépendance privée pour la puissance brute, Paris privilégie la maîtrise des données."],
      ["<strong>Hébergement &amp; SecNumCloud</strong>", "Données de L'Assistant hébergées chez <strong>3DS Outscale</strong> (filiale de <strong>Dassault Systèmes</strong>) ; Albert API chez Outscale, avec <strong>Nubo</strong> (cloud interne de l'État opéré par la <strong>DGFiP</strong>) aussi cité pour le socle ; enregistrements de Transcripts stockés chez <strong>S3NS</strong> (filiale de <strong>Thales</strong> en partenariat avec Google Cloud ; <a href=\"https://github.com/suitenumerique/dictaphone/blob/main/src/frontend/src/locales/fr-FR/legals.json\" target=\"_blank\" rel=\"noopener noreferrer\">mentions légales</a>). Tous en France sur clouds qualifiés SecNumCloud.", "Il faut distinguer trois niveaux souvent confondus : « hébergé en France », « hébergé sur un cloud qualifié SecNumCloud » et « hébergé sur un cloud qui appartient à l'État »."],
      ["<strong>Politique industrielle vs choix d'outils</strong>", "Contrat de services avec Mistral AI estimé à environ <strong>6 M€</strong> pour 2026–2027 selon la presse (<a href=\"https://www.lemonde.fr/pixels/article/2026/09/03/intelligence-artificielle-l-etat-renforce-son-partenariat-avec-mistral-et-lance-de-nouvelles-experimentations-dans-des-ministeres_6764672_4408996.html\" target=\"_blank\" rel=\"noopener noreferrer\">Le Monde / AFP</a>), présenté comme non exclusif ; <a href=\"https://www.numerique.gouv.fr/offre-accompagnement/doctrine-ia-logiciel/\" target=\"_blank\" rel=\"noopener noreferrer\">doctrine IA n° 2 de la DINUM</a> (3 déc. 2026) demandant d'éviter « une dépendance excessive à un modèle (y compris ouvert) ou fournisseur commercial unique ».", "L'adossement financier à Mistral AI (garantie de 114,5 M€, Bpifrance, Campus AI) relève de la politique industrielle ; la doctrine de la DINUM impose au contraire que les outils des ministères restent remplaçables."],
      ["<strong>Deux épisodes qui nuancent le « Made in France »</strong>", "Le 23 juin 2026, la <strong>Direction générale du Trésor</strong> a débranché un test hors ligne du modèle chinois Qwen pour réponses orientées (<a href=\"https://www.lemonde.fr/pixels/article/2026/06/25/ia-le-test-d-un-modele-chinois-a-la-direction-generale-du-tresor-interrompu-a-cause-de-reponses-orientees-ou-biaisees_6715445_4408996.html\" target=\"_blank\" rel=\"noopener noreferrer\">Le Monde / AFP</a>). Début novembre 2026, une intrusion a touché des environnements de test Vibe de Mistral AI, révélée le 27 déc. 2026 (<a href=\"https://www.lefigaro.fr/secteur/high-tech/ia-incident-de-securite-en-novembre-chez-mistral-qui-a-depuis-renforce-sa-plateforme-20261227\" target=\"_blank\" rel=\"noopener noreferrer\">Le Figaro / AFP</a>), sans lien établi avec des données de l'État.", "L'hébergement en France ne supprime pas les biais inscrits dans les poids d'un modèle, et la nationalité française d'un éditeur ne garantit pas à elle seule la sécurité technique."]
    ],
    note: "<strong>Synthèse &amp; lecture complémentaire :</strong> la souveraineté technique de l'État français passe moins par l'origine nationale des modèles que par le contrôle de l'hébergement, des licences et de la réversibilité. Retrouvez l'analyse complète, les classements LMArena / BenchLeader et la comparaison France–États-Unis dans l'article de Pierre Guillou sur Medium : <a href=\"https://medium.com/@pierre_guillou/lia-dans-l-%C3%A9tat-fran%C3%A7ais-le-grand-%C3%A9cart-entre-le-discours-souverainiste-et-la-r%C3%A9alit%C3%A9-86fcf5284f41\" target=\"_blank\" rel=\"noopener noreferrer\"><em>L'IA dans l'État français : le grand écart entre le discours souverainiste et la réalité</em></a> (28 déc. 2026)."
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
      region: "France National · Recherche numérique",
      name: "Inria",
      badge: "Pilote recherche IA",
      points: [
        "Institut national de recherche en sciences et technologies du numérique, au cœur de la stratégie nationale IA.",
        "Joue un rôle moteur dans le transfert technologique et l'essaimage de startups deep tech IA en France."
      ]
    },
    {
      region: "France National · Recherche fondamentale",
      name: "CNRS",
      badge: "PEPR IA · France 2030",
      points: [
        "Centre national de la recherche scientifique, co-pilote du programme prioritaire de recherche (PEPR IA) France 2030.",
        "Opère via l'IDRIS le supercalculateur Jean Zay, dont la puissance IA a été multipliée par 4 en 2025."
      ]
    },
    {
      region: "France Paris · IA-Cluster France 2030",
      name: "Institut PR[AI]RIE-PSAI",
      badge: "75 M€ France 2030",
      points: [
        "Porté par l'ENS-PSL, le CNRS, Inria et l'Université Paris Cité, avec des partenaires industriels internationaux.",
        "Devenu PR[AI]RIE-PSAI (dotation 75 M€) pour former et retenir les chercheurs IA de rang mondial à Paris."
      ]
    },
    {
      region: "France Saclay · Grandes Écoles",
      name: "Institut Polytechnique de Paris (X) & Hi! PARIS",
      badge: "Vivier de fondateurs",
      points: [
        "École polytechnique, ENSAE, Télécom Paris et centre interdisciplinaire Hi! PARIS (avec HEC Paris).",
        "Fournit une part majeure des chercheurs et co-fondateurs des licornes IA françaises et franco-américaines."
      ]
    },
    {
      region: "France Paris 13e · Campus startups",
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
      ["Autorités", "AI Office européen ; en France, aucun texte en vigueur ne désigne encore les autorités nationales au 28 déc. 2026 — la <strong>CNIL</strong> (compétente au titre du RGPD) est pressentie dans le texte adopté par le <a href=\"https://www.senat.fr/amendements/2025-2026/348/Amdt_442.html\" target=\"_blank\" rel=\"noopener noreferrer\">Sénat le 18 fév. 2026</a> (non encore promulgué), et le Gouvernement a déposé le <strong>25 novembre 2026 le projet de loi n° 192</strong>, qui renvoie à une ordonnance une partie de la désignation des autorités de l'AI Act", "Agences fédérales sectorielles", "Gouvernance en cours de définition par le texte"],
      ["Point de vigilance", "Articulation avec le RGPD, dont la CNIL est aussi l'autorité de contrôle", "Compétition entre États et gouvernement fédéral", "Texte encore en discussion fin 2026"]
    ]
  },
  bridgeNote: "<strong>Le pont Silicon Valley ↔ France ↔ Brésil :</strong> la France combine talents mathématiques, électricité bas carbone, soutien industriel à des acteurs européens et une pratique publique pragmatique centrée sur l'hébergement qualifié et la remplaçabilité ; la Silicon Valley par son capital-risque démesuré et sa vitesse d'exécution ; le Brésil par l'échelle de son marché intérieur (<strong>214,2 M d'habitants</strong>, estimation <a href=\"https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-de-noticias/noticias/47878-populacao-estimada-do-pais-chega-a-214-2-milhoes-de-pessoas-em-2026\" target=\"_blank\" rel=\"noopener noreferrer\">IBGE 2026</a>), son adoption mobile massive (WhatsApp, Pix) et ses champions verticaux. Trois modèles complémentaires, aucun n'étant la simple copie d'un autre."
};
