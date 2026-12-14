// Chapitre 5 — Gestion des activités de test (33 questions)
window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push(
{id:"5-01",c:5,k:2,lo:"FL-5.1.1",
q:"Lequel des éléments suivants fait typiquement partie du contenu d'un plan de test ?",
o:["Le code source des composants testés","Le contexte du test (portée, objectifs, base de test), les hypothèses et contraintes, les parties prenantes, la communication, le registre des risques, l'approche de test, le budget et le calendrier","La liste détaillée des défauts trouvés en production","Les journaux d'exécution des tests"],
a:1,e:"Le plan de test décrit les objectifs, ressources et processus d'un projet de test : contexte, hypothèses et contraintes, parties prenantes, communication, registre des risques, approche de test, budget et calendrier."},

{id:"5-02",c:5,k:2,lo:"FL-5.1.1",
q:"Quelle est l'une des finalités d'un plan de test ?",
o:["Garantir l'absence de défauts","Documenter les moyens et le calendrier pour atteindre les objectifs de test, et aider à s'assurer que les activités de test respecteront les critères établis","Remplacer la stratégie de test de l'organisation","Servir uniquement de document contractuel avec le client"],
a:1,e:"Le plan de test documente les moyens et le calendrier pour atteindre les objectifs, aide à garantir que les activités respectent les critères, sert de moyen de communication et démontre l'adhésion à la politique et à la stratégie de test."},

{id:"5-03",c:5,k:1,lo:"FL-5.1.2",
q:"Comment un testeur contribue-t-il typiquement à la planification d'une itération ?",
o:["En fixant seul la date de livraison","En participant à l'analyse détaillée des risques des user stories, en déterminant leur testabilité, en décomposant les stories en tâches (notamment de test) et en estimant l'effort de test","En rédigeant le code des user stories","En approuvant le budget du projet"],
a:1,e:"En planification d'itération, le testeur participe à l'analyse des risques des stories, à l'évaluation de la testabilité, à la décomposition en tâches de test, à l'estimation de l'effort et à l'identification des aspects fonctionnels et non fonctionnels à tester."},

{id:"5-04",c:5,k:2,lo:"FL-5.1.3",
q:"Lequel des éléments suivants est un exemple typique de critère de SORTIE ?",
o:["La disponibilité de l'environnement de test","La disponibilité des testeurs et du budget","Un niveau de couverture atteint (ex. 100 % des exigences couvertes) et aucun défaut critique non résolu","La disponibilité de la base de test"],
a:2,e:"Les critères de sortie mesurent l'atteinte des objectifs : mesures d'exhaustivité (couverture, défauts non résolus, densité de défauts, tests échoués) et critères de complétion (tests planifiés exécutés…). Les autres options sont des critères d'entrée (disponibilité des ressources)."},

{id:"5-05",c:5,k:2,lo:"FL-5.1.3",
q:"En développement Agile, comment appelle-t-on couramment les critères de sortie et les critères d'entrée d'une user story ?",
o:["Critères de sortie = Definition of Done ; critères d'entrée = Definition of Ready","Critères de sortie = Definition of Ready ; critères d'entrée = Definition of Done","Critères de sortie = Backlog ; critères d'entrée = Burndown","Il n'existe pas de tels critères en Agile"],
a:0,e:"En Agile, les critères de sortie sont souvent appelés Definition of Done (DoD) et les critères d'entrée qu'une story doit remplir pour démarrer, Definition of Ready (DoR)."},

{id:"5-06",c:5,k:3,lo:"FL-5.1.4",
q:"Pour estimer l'effort de test, une équipe utilise l'estimation à trois points : optimiste a = 6 jours, plus probable m = 9 jours, pessimiste b = 18 jours. Avec la formule E = (a + 4m + b) / 6, quelle est l'estimation ?",
o:["9 jours","10 jours","11 jours","12 jours"],
a:1,e:"E = (6 + 4×9 + 18) / 6 = (6 + 36 + 18) / 6 = 60 / 6 = 10 jours. L'écart type est SD = (b − a) / 6 = (18 − 6) / 6 = 2 jours, soit 10 ± 2 jours."},

{id:"5-07",c:5,k:3,lo:"FL-5.1.4",
q:"Dans l'estimation à trois points, l'écart type est SD = (b − a) / 6. Avec a = 2, m = 8 et b = 20 personnes-jours, quelle est l'estimation finale exprimée avec son écart type ?",
o:["8 ± 3 personnes-jours","9 ± 3 personnes-jours","11 ± 3 personnes-jours","9 ± 6 personnes-jours"],
a:1,e:"E = (2 + 4×8 + 20) / 6 = (2 + 32 + 20) / 6 = 54 / 6 = 9. SD = (20 − 2) / 6 = 3. Résultat : 9 ± 3 personnes-jours."},

{id:"5-08",c:5,k:3,lo:"FL-5.1.4",
q:"Dans les projets précédents de l'organisation, le ratio effort de développement / effort de test était de 3:2. Le nouveau projet est estimé à 600 personnes-jours de développement. Avec l'estimation basée sur les ratios, quel est l'effort de test estimé ?",
o:["200 personnes-jours","300 personnes-jours","400 personnes-jours","900 personnes-jours"],
a:2,e:"Ratio dev:test = 3:2 → test = 600 × 2/3 = 400 personnes-jours."},

{id:"5-09",c:5,k:3,lo:"FL-5.1.4",
q:"Une équipe a mesuré l'effort de test sur les trois dernières itérations : 20, 22 et 24 personnes-jours. Elle prévoit l'effort de la prochaine itération en se basant sur ces mesures. Quelle technique d'estimation est utilisée ?",
o:["Wideband Delphi","Estimation à trois points","Extrapolation","Planning poker"],
a:2,e:"L'extrapolation utilise des mesures effectuées le plus tôt possible dans le projet en cours pour estimer la suite (ici, par ex. la moyenne des dernières itérations, ≈ 22)."},

{id:"5-10",c:5,k:2,lo:"FL-5.1.4",
q:"Dans quelle technique d'estimation des experts font-ils des estimations individuelles, de manière itérative, jusqu'à atteindre un consensus, les écarts importants étant discutés ?",
o:["Estimation basée sur les ratios","Wideband Delphi","Extrapolation","Estimation à trois points"],
a:1,e:"Wideband Delphi est une technique itérative basée sur l'expertise : chacun estime isolément, les résultats sont collectés, les écarts discutés, puis on recommence jusqu'au consensus. Le planning poker en est une variante agile."},

{id:"5-11",c:5,k:3,lo:"FL-5.1.5",
q:"Priorité : 1 = la plus haute. Les cas de test suivants doivent être exécutés selon leur priorité tout en respectant les dépendances :<table class='qt'><tr><th>Cas</th><th>Priorité</th><th>Dépend de</th></tr><tr><td>TC1</td><td>4</td><td>–</td></tr><tr><td>TC2</td><td>1</td><td>TC4</td></tr><tr><td>TC3</td><td>3</td><td>–</td></tr><tr><td>TC4</td><td>5</td><td>–</td></tr><tr><td>TC5</td><td>2</td><td>–</td></tr></table>Quel est l'ordre d'exécution correct ?",
o:["TC2, TC5, TC3, TC1, TC4","TC4, TC2, TC5, TC3, TC1","TC5, TC4, TC2, TC3, TC1","TC4, TC5, TC2, TC3, TC1"],
a:1,e:"TC2 a la plus haute priorité mais dépend de TC4 : TC4 doit donc être exécuté en premier, puis TC2. On continue ensuite par priorité : TC5 (2), TC3 (3), TC1 (4)."},

{id:"5-12",c:5,k:3,lo:"FL-5.1.5",
q:"Une équipe utilise la priorisation basée sur la couverture additionnelle des exigences. Les cas de test couvrent : TA → R1, R2, R3 ; TB → R3, R4, R6 ; TC → R1, R5 ; TD → R2. Quel est l'ordre d'exécution ?",
o:["TA, TB, TC, TD","TB, TA, TC, TD","TA, TC, TB, TD","TD, TC, TB, TA"],
a:0,e:"TA couvre le plus d'exigences (3). Ensuite, couverture additionnelle : TB ajoute R4 et R6 (2), TC ajoute R5 (1), TD n'ajoute rien. Ordre : TA, TB, TC, TD."},

{id:"5-13",c:5,k:3,lo:"FL-5.1.5",
q:"Les risques sont notés selon niveau de risque = probabilité × impact (échelle 1 à 5). Avec une priorisation basée sur les risques, quel test doit être exécuté EN PREMIER ?<table class='qt'><tr><th>Test</th><th>Probabilité</th><th>Impact</th></tr><tr><td>T1</td><td>2</td><td>5</td></tr><tr><td>T2</td><td>4</td><td>4</td></tr><tr><td>T3</td><td>5</td><td>2</td></tr><tr><td>T4</td><td>3</td><td>3</td></tr></table>",
o:["T1","T2","T3","T4"],
a:1,e:"Niveaux de risque : T1 = 10, T2 = 16, T3 = 10, T4 = 9. T2 a le niveau le plus élevé et doit être exécuté en premier."},

{id:"5-14",c:5,k:1,lo:"FL-5.1.6",
q:"Que représente la pyramide des tests ?",
o:["Le nombre de testeurs nécessaires à chaque niveau hiérarchique","Le fait que les tests peuvent avoir des granularités différentes : beaucoup de tests de bas niveau, petits, rapides et isolés en bas, et moins de tests de haut niveau, plus lents et plus complexes en haut","L'ordre chronologique des niveaux de test","La répartition du budget de test par phase"],
a:1,e:"La pyramide des tests est un modèle : les couches basses comportent de nombreux tests petits, isolés et rapides (ex. tests unitaires) ; les couches hautes moins de tests, de bout en bout, plus lents. Elle soutient l'automatisation des tests et l'allocation de l'effort."},

{id:"5-15",c:5,k:2,lo:"FL-5.1.7",
q:"Dans les quadrants de test, à quel quadrant appartiennent les tests de composant et d'intégration de composants (orientés technologie, en soutien à l'équipe) ?",
o:["Q1","Q2","Q3","Q4"],
a:0,e:"Q1 : orienté technologie, soutien à l'équipe (tests de composant, d'intégration de composants, automatisés, souvent en CI). Q2 : orienté métier, soutien à l'équipe. Q3 : orienté métier, critique du produit. Q4 : orienté technologie, critique du produit."},

{id:"5-16",c:5,k:2,lo:"FL-5.1.7",
q:"Le test exploratoire, le test d'utilisabilité et le test d'acceptation utilisateur appartiennent à quel quadrant de test ?",
o:["Q1 — orienté technologie, soutien à l'équipe","Q2 — orienté métier, soutien à l'équipe","Q3 — orienté métier, critique du produit","Q4 — orienté technologie, critique du produit"],
a:2,e:"Q3 (orienté métier, critique du produit) contient le test exploratoire, le test d'utilisabilité et le test d'acceptation utilisateur, souvent manuels et centrés sur l'utilisateur."},

{id:"5-17",c:5,k:2,lo:"FL-5.1.7",
q:"Les tests de performance, de charge et de sécurité, souvent automatisés, appartiennent à quel quadrant ?",
o:["Q1","Q2","Q3","Q4"],
a:3,e:"Q4 (orienté technologie, critique du produit) contient les tests de fumée et les tests non fonctionnels (sauf l'utilisabilité), souvent automatisés : performance, charge, stress, sécurité…"},

{id:"5-18",c:5,k:1,lo:"FL-5.2.1",
q:"Comment le niveau de risque est-il déterminé ?",
o:["Par le nombre de cas de test associés","Par la probabilité du risque et son impact","Uniquement par le coût du projet","Par le nombre de défauts déjà trouvés"],
a:1,e:"Un risque est caractérisé par deux facteurs : la probabilité (likelihood) de son occurrence et son impact (dommage). Ensemble, ils déterminent le niveau de risque."},

{id:"5-19",c:5,k:2,lo:"FL-5.2.2",
q:"Lequel des éléments suivants est un risque PROJET ?",
o:["Le système pourrait calculer de manière incorrecte les intérêts d'un prêt","Le temps de réponse pourrait être trop long en période de pointe","Un fournisseur pourrait livrer un composant en retard, retardant le début des tests","L'interface pourrait être difficile à utiliser pour les personnes âgées"],
a:2,e:"Les risques projet concernent la gestion et le contrôle du projet (problèmes organisationnels, humains, techniques, fournisseurs). Les autres options sont des risques produit (qualité du produit)."},

{id:"5-20",c:5,k:2,lo:"FL-5.2.2",
q:"Lesquels des énoncés suivants sont des risques PRODUIT ? (Sélectionnez DEUX réponses)",
o:["Une fuite de données personnelles en raison d'une faille de sécurité","Des compétences insuffisantes dans l'équipe de test","Un calcul erroné des frais de livraison","Un retard dans la livraison de l'environnement de test","Une réduction du budget du projet"],
a:[0,2],e:"Les risques produit sont liés aux caractéristiques de qualité du produit (sécurité, fonctionnalité…). Les compétences, retards d'environnement et réductions budgétaires sont des risques projet."},

{id:"5-21",c:5,k:2,lo:"FL-5.2.3",
q:"Quel est l'objectif de l'analyse des risques produit ?",
o:["Éliminer tous les risques produit","Fournir une connaissance des risques produit afin de concentrer l'effort de test de manière à minimiser le niveau de risque résiduel","Remplacer la stratégie de test","Évaluer la performance des développeurs"],
a:1,e:"L'analyse des risques produit (identification + évaluation) vise à orienter l'effort de test pour réduire le risque résiduel. Elle peut influencer la portée, les niveaux et types de test, les techniques, l'effort et la priorisation."},

{id:"5-22",c:5,k:2,lo:"FL-5.2.3",
q:"Comment le résultat de l'analyse des risques produit peut-il influencer le test ?",
o:["Il détermine le langage de programmation à utiliser","Il peut déterminer la portée du test, les niveaux et types de test, les techniques de test, l'effort de test et la priorisation des tests","Il fixe le salaire des testeurs","Il n'a aucune influence sur le test"],
a:1,e:"L'analyse des risques peut influencer : l'étendue du test, les niveaux et types de test, les techniques et la couverture, l'effort pour chaque tâche, la priorisation, et d'autres activités que le test pour réduire les risques."},

{id:"5-23",c:5,k:2,lo:"FL-5.2.4",
q:"Lequel des éléments suivants est une mesure d'atténuation des risques produit par le test ?",
o:["Transférer le risque à une compagnie d'assurance","Choisir des testeurs avec le bon niveau d'expérience et de compétence, et adapter le niveau d'indépendance, les techniques et la couverture au niveau de risque","Ignorer le risque car sa probabilité est faible","Annuler le projet"],
a:1,e:"Mesures d'atténuation par le test : testeurs expérimentés adaptés au risque, niveau d'indépendance adapté, revues et analyse statique, techniques de test et niveaux de couverture appropriés, types de test pertinents, test dynamique incluant la régression."},

{id:"5-24",c:5,k:2,lo:"FL-5.2.4",
q:"Une équipe décide de ne prendre aucune mesure pour un risque de très faible niveau, en le surveillant simplement. Quel type de réponse au risque est-ce ?",
o:["Atténuation","Acceptation du risque","Transfert du risque","Plan de contingence"],
a:1,e:"Les réponses aux risques analysés incluent : l'atténuation par le test, l'acceptation, le transfert et le plan de contingence. Accepter consiste à ne pas agir (souvent pour un risque faible)."},

{id:"5-25",c:5,k:1,lo:"FL-5.3.1",
q:"Laquelle des métriques suivantes est une métrique de DÉFAUTS typique ?",
o:["Le nombre de cas de test implémentés","Le nombre de défauts trouvés et corrigés, la densité de défauts et le pourcentage de détection des défauts","Le coût des outils de test","La couverture des exigences"],
a:1,e:"Les métriques de défauts incluent le nombre et la priorité des défauts trouvés/corrigés, la densité de défauts et le pourcentage de détection des défauts (DDP). Les autres options sont des métriques d'avancement, de coût ou de couverture."},

{id:"5-26",c:5,k:2,lo:"FL-5.3.2",
q:"Quelle est la différence principale entre un rapport d'avancement des tests et un rapport de clôture des tests ?",
o:["Le rapport d'avancement est produit uniquement à la fin du projet","Le rapport d'avancement est produit régulièrement pendant le test (ex. quotidiennement ou par itération) pour piloter ; le rapport de clôture résume une activité de test (niveau, itération, projet) une fois les critères de sortie atteints","Le rapport de clôture n'est jamais communiqué aux parties prenantes","Il n'y a aucune différence"],
a:1,e:"Les rapports d'avancement soutiennent le contrôle continu et sont produits régulièrement ; le rapport de clôture est préparé à la fin d'une phase de test (critères de sortie atteints) et résume le test, les écarts, les risques résiduels et les leçons apprises."},

{id:"5-27",c:5,k:2,lo:"FL-5.3.2",
q:"Lequel des éléments suivants est typiquement inclus dans un rapport d'avancement des tests ?",
o:["Le code source des composants","La période couverte, l'avancement par rapport au plan, les obstacles et leurs solutions, les métriques, les risques nouveaux ou modifiés et le test prévu pour la période suivante","Les fiches de paie de l'équipe","Le contrat avec le client"],
a:1,e:"Contenu typique : période, avancement (en avance/en retard) et écarts notables, obstacles et contournements, métriques de test, risques nouveaux et modifiés, test planifié pour la période suivante."},

{id:"5-28",c:5,k:2,lo:"FL-5.3.3",
q:"Quelle option décrit le mieux le choix du moyen de communication du statut des tests ?",
o:["Il faut toujours utiliser un rapport écrit formel","Le moyen dépend des préoccupations, attentes et besoins des parties prenantes ; il peut s'agir de communications verbales, tableaux de bord, canaux électroniques, documentation en ligne ou rapports formels","Seul le chef de projet doit être informé","La communication du statut n'est pas nécessaire en Agile"],
a:1,e:"Les options incluent la communication verbale, les tableaux de bord (CI/CD, tableaux de tâches, burndown), les canaux électroniques, la documentation en ligne et les rapports formels. Le choix dépend des parties prenantes ; une équipe distribuée peut nécessiter plus de formalisme."},

{id:"5-29",c:5,k:2,lo:"FL-5.4.1",
q:"Comment la gestion de configuration soutient-elle le test ?",
o:["Elle garantit l'absence de défauts dans le code","Elle permet d'identifier, de contrôler et de suivre les éléments (objets de test, testware, environnement) et leurs versions, afin d'assurer la traçabilité et la reproductibilité","Elle remplace la gestion des défauts","Elle sert uniquement à gérer les licences d'outils"],
a:1,e:"La gestion de configuration identifie de manière unique, contrôle les versions et suit les changements des éléments de configuration (testware, objets de test, environnement), permettant la traçabilité et la reproductibilité des résultats."},

{id:"5-30",c:5,k:3,lo:"FL-5.5.1",
q:"Un testeur rédige ce rapport : « Titre : Erreur paiement. Description : quand je paie, ça ne marche pas. Gravité : Haute. » Quelle information MANQUE le plus pour permettre au développeur de reproduire et corriger le défaut ?",
o:["Le nom du chef de projet","Les étapes de reproduction, les résultats attendus et réels, ainsi que l'environnement de test et la version de l'objet de test","La date de création du projet","La liste de tous les cas de test réussis"],
a:1,e:"Un rapport de défaut doit permettre la reproduction : identification de l'objet de test et de l'environnement (versions), contexte, description de la défaillance avec étapes de reproduction, résultats attendus et réels, gravité, priorité, statut, références."},

{id:"5-31",c:5,k:3,lo:"FL-5.5.1",
q:"Lequel des énoncés suivants est un objectif d'un rapport de défaut ?",
o:["Identifier le développeur responsable afin de le sanctionner","Fournir aux personnes chargées de traiter et de résoudre le défaut suffisamment d'informations pour résoudre le problème, et permettre de suivre la qualité du produit","Augmenter le nombre de défauts signalés pour atteindre un objectif","Remplacer le plan de test"],
a:1,e:"Objectifs : fournir assez d'informations pour résoudre le défaut, permettre le suivi de la qualité du produit, et fournir des idées d'amélioration du processus de développement et de test."},

{id:"5-32",c:5,k:3,lo:"FL-5.5.1",
q:"Un testeur observe : sur l'écran de connexion (version 2.3.1, Chrome 120), après avoir saisi un e-mail valide et un mot de passe correct puis cliqué sur « Se connecter », la page reste blanche au lieu d'afficher le tableau de bord. Le problème bloque toute utilisation de l'application. Comment le défaut doit-il être classé ?",
o:["Gravité faible, priorité faible","Gravité élevée, priorité élevée","Gravité faible, priorité élevée","Il ne doit pas être signalé car il s'agit sans doute d'un problème d'environnement"],
a:1,e:"La défaillance empêche toute utilisation (impact élevé → gravité élevée) et doit être corrigée rapidement (priorité élevée). Le rapport inclut version, navigateur, étapes, résultat attendu (tableau de bord) et réel (page blanche)."},

{id:"5-33",c:5,k:2,lo:"FL-5.1.3",
q:"Lequel des éléments suivants est un critère d'ENTRÉE typique ?",
o:["Aucun défaut critique ouvert","La disponibilité des ressources (personnes, outils, environnements, données de test, budget, temps) et du testware, ainsi qu'un niveau de qualité initial de l'objet de test (ex. tests de fumée réussis)","100 % de couverture des branches","La production du rapport de clôture"],
a:1,e:"Les critères d'entrée définissent les préconditions pour entreprendre une activité : disponibilité des ressources et du testware, niveau de qualité initial de l'objet de test (ex. smoke tests réussis)."}
);
