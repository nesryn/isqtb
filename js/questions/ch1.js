// Chapitre 1 — Fondamentaux des tests (30 questions)
window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push(
{id:"1-01",c:1,k:1,lo:"FL-1.1.1",
q:"Lequel des énoncés suivants est un objectif typique des tests ?",
o:["Prouver qu'il ne reste aucun défaut dans l'objet de test","Fournir des informations aux parties prenantes pour leur permettre de prendre des décisions éclairées","Corriger les défauts trouvés pendant l'exécution des tests","Remplacer les activités d'assurance qualité du projet"],
a:1,e:"Fournir de l'information aux parties prenantes (notamment sur le niveau de qualité) pour qu'elles prennent des décisions est un objectif cité par le syllabus. Le test ne prouve jamais l'absence de défauts, et la correction relève du débogage."},

{id:"1-02",c:1,k:2,lo:"FL-1.1.2",
q:"Quelle affirmation décrit le mieux la différence entre le test et le débogage ?",
o:["Le test est réalisé par les développeurs, le débogage par les testeurs","Le test peut déclencher des défaillances causées par des défauts ; le débogage consiste à trouver, analyser et supprimer les causes de ces défaillances","Le débogage précède toujours le test dynamique","Le test et le débogage sont deux noms pour la même activité"],
a:1,e:"Le test (dynamique) peut mettre en évidence des défaillances ; le débogage est l'activité de développement qui reproduit la défaillance, diagnostique (trouve la cause) et corrige le défaut. Un test de confirmation vérifie ensuite la correction."},

{id:"1-03",c:1,k:2,lo:"FL-1.2.3",
q:"Un développeur, fatigué, comprend mal une exigence et code une formule de remise erronée. En production, un client reçoit une facture incorrecte. Comment classer ces éléments ?",
o:["Mauvaise compréhension = défaillance ; formule erronée = erreur ; facture incorrecte = défaut","Mauvaise compréhension = erreur ; formule erronée = défaut ; facture incorrecte = défaillance","Mauvaise compréhension = défaut ; formule erronée = défaillance ; facture incorrecte = erreur","Mauvaise compréhension = cause racine ; formule erronée = défaillance ; facture incorrecte = défaut"],
a:1,e:"Une action humaine (erreur) produit un défaut dans le code ; l'exécution du code défectueux provoque une défaillance observable. La fatigue et l'exigence mal comprise contribuent à la cause racine."},

{id:"1-04",c:1,k:2,lo:"FL-1.2.3",
q:"Lequel des énoncés suivants décrit correctement une cause racine ?",
o:["C'est la défaillance la plus grave observée en production","C'est la raison fondamentale de l'apparition d'un problème, dont l'élimination peut empêcher que des problèmes similaires se reproduisent","C'est le défaut trouvé en premier lors d'une revue","C'est la partie du code qui a été modifiée en dernier"],
a:1,e:"Le syllabus définit la cause racine comme la raison fondamentale d'un problème (par ex. une situation conduisant à une erreur). L'analyse des causes racines vise à prévenir des défauts similaires."},

{id:"1-05",c:1,k:2,lo:"FL-1.2.3",
q:"Laquelle des affirmations suivantes est VRAIE ?",
o:["Toute défaillance est causée par un défaut dans le code","Un défaut présent dans le code provoque forcément une défaillance à chaque exécution","Des défaillances peuvent aussi être causées par des conditions environnementales, comme un rayonnement ou un champ électromagnétique","Les défauts ne peuvent se trouver que dans le code source"],
a:2,e:"Les défaillances peuvent aussi être dues à l'environnement (rayonnements, champs électromagnétiques). Un défaut ne provoque pas toujours de défaillance, et des défauts peuvent exister dans la documentation, les exigences, les scripts de test, etc."},

{id:"1-06",c:1,k:2,lo:"FL-1.2.1",
q:"Laquelle des propositions suivantes illustre le mieux comment le test contribue au succès d'un projet ?",
o:["Des testeurs participent aux revues des exigences, ce qui permet de détecter tôt des ambiguïtés et de réduire le coût des corrections","Les testeurs rédigent le code de production à la place des développeurs","Le test garantit que le produit sera livré dans les délais","Le test permet d'éviter d'écrire des exigences"],
a:0,e:"Impliquer les testeurs dans les revues des exigences aide à détecter tôt les défauts, ce qui réduit le risque et le coût de correction : c'est un exemple de contribution du test au succès."},

{id:"1-07",c:1,k:1,lo:"FL-1.2.2",
q:"Quelle affirmation sur la relation entre le test et l'assurance qualité (AQ) est correcte ?",
o:["Le test est une forme d'assurance qualité orientée processus","L'AQ est orientée produit et corrective ; le test est orienté processus et préventif","Le test est une forme de contrôle qualité (orienté produit, correctif) ; l'AQ est orientée processus et préventive","Le test et l'AQ sont des synonymes"],
a:2,e:"Le test est une forme majeure de contrôle qualité (CQ), approche orientée produit et corrective. L'assurance qualité se concentre sur la mise en œuvre et l'amélioration des processus (approche préventive)."},

{id:"1-08",c:1,k:2,lo:"FL-1.3.1",
q:"Une équipe exécute depuis deux ans exactement la même suite de régression, qui ne détecte plus aucun nouveau défaut. Quel principe du test s'applique ?",
o:["Le test exhaustif est impossible","Les tests s'usent","Regroupement des défauts","Le test dépend du contexte"],
a:1,e:"Le principe « les tests s'usent » (anciennement paradoxe du pesticide) : répéter les mêmes tests les rend de moins en moins efficaces pour trouver de nouveaux défauts. Il faut les modifier ou en écrire de nouveaux."},

{id:"1-09",c:1,k:2,lo:"FL-1.3.1",
q:"Après analyse, 80 % des défauts trouvés en production se situent dans deux modules sur vingt. Quel principe est illustré ?",
o:["Les défauts se regroupent","L'absence de défauts est une illusion","Tester tôt économise du temps et de l'argent","Le test montre la présence de défauts, pas leur absence"],
a:0,e:"Le regroupement des défauts : un petit nombre de composants contient généralement la plupart des défauts (principe de Pareto). C'est une donnée importante pour le test basé sur les risques."},

{id:"1-10",c:1,k:2,lo:"FL-1.3.1",
q:"Un système a passé tous ses tests et ne présente aucun défaut connu, mais les utilisateurs le rejettent car il ne correspond pas à leurs besoins métier. Quel principe est illustré ?",
o:["Le test exhaustif est impossible","L'illusion de l'absence de défauts","Les tests s'usent","Tester tôt économise du temps et de l'argent"],
a:1,e:"L'illusion de l'absence de défauts : vérifier qu'un système est conforme aux spécifications ne suffit pas ; il faut aussi le valider par rapport aux besoins des utilisateurs."},

{id:"1-11",c:1,k:2,lo:"FL-1.3.1",
q:"Un responsable déclare : « Nous allons tester toutes les combinaisons possibles d'entrées pour être certains qu'il n'y a pas de défauts. » Quels DEUX principes contredisent cette affirmation ? (Sélectionnez DEUX réponses)",
o:["Le test exhaustif est impossible","Les défauts se regroupent","Le test montre la présence de défauts, pas leur absence","Le test dépend du contexte","Tester tôt économise du temps et de l'argent"],
a:[0,2],e:"Tester toutes les combinaisons est impossible sauf cas triviaux, et même un grand nombre de tests ne peut prouver l'absence de défauts : il ne fait que réduire la probabilité de défauts non découverts."},

{id:"1-12",c:1,k:2,lo:"FL-1.4.1",
q:"Pendant quelle activité de test les conditions de test sont-elles transformées en cas de test et en autres éléments de testware ?",
o:["Analyse de test","Conception de test","Implémentation de test","Clôture des tests"],
a:1,e:"L'analyse répond à « quoi tester » (conditions de test) ; la conception répond à « comment tester » en élaborant les cas de test, les données de test et en identifiant les éléments de couverture."},

{id:"1-13",c:1,k:2,lo:"FL-1.4.1",
q:"Laquelle des tâches suivantes fait partie de l'implémentation des tests ?",
o:["Identifier et prioriser les conditions de test","Créer les données de test et organiser les procédures de test en suites de test, puis planifier l'exécution","Archiver le testware pour une utilisation future","Comparer les résultats réels aux résultats attendus"],
a:1,e:"L'implémentation consiste à créer ou acquérir le testware nécessaire à l'exécution (données de test, procédures, suites), à construire l'environnement et à établir le calendrier d'exécution."},

{id:"1-14",c:1,k:2,lo:"FL-1.4.1",
q:"Quelle activité est réalisée pendant la clôture des tests ?",
o:["Comparer les résultats réels et attendus","Analyser les leçons apprises et identifier des améliorations pour les itérations ou projets futurs","Définir les critères de sortie","Élaborer les cas de test de haut niveau"],
a:1,e:"La clôture a lieu typiquement aux jalons du projet : archivage du testware, fermeture de l'environnement, identification des leçons apprises (rétrospective) et rapport de clôture."},

{id:"1-15",c:1,k:2,lo:"FL-1.4.1",
q:"Quelle activité consiste à vérifier régulièrement que les critères de sortie sont satisfaits et à prendre des actions si l'avancement s'écarte du plan ?",
o:["Pilotage et contrôle des tests","Analyse de test","Conception des tests","Implémentation des tests"],
a:0,e:"Le pilotage (monitoring) collecte les informations sur l'avancement ; le contrôle utilise ces informations pour décider d'actions correctives afin d'atteindre les objectifs du plan de test."},

{id:"1-16",c:1,k:2,lo:"FL-1.4.2",
q:"Lequel des éléments suivants est un facteur contextuel qui influence la manière dont le test est mené ?",
o:["Le nombre de défauts que l'équipe espère trouver","Les contraintes de temps, budget et ressources, ainsi que le cycle de développement logiciel utilisé","La couleur de l'interface utilisateur","Le nom de l'outil de gestion des tests"],
a:1,e:"Parmi les facteurs contextuels : parties prenantes, membres de l'équipe, domaine métier, facteurs techniques, contraintes projet (budget, délais, ressources), facteurs organisationnels, SDLC, outillage."},

{id:"1-17",c:1,k:2,lo:"FL-1.4.3",
q:"Associez le testware à l'activité qui le produit typiquement. Quelle association est correcte ?",
o:["Registre des risques → exécution des tests","Cas de test → conception des tests","Rapport de défaut → planification des tests","Procédures de test → clôture des tests"],
a:1,e:"Les cas de test (et données de test, éléments de couverture) sont produits en conception. Le registre des risques relève de la planification ; les rapports de défaut de l'exécution ; les procédures de test de l'implémentation."},

{id:"1-18",c:1,k:2,lo:"FL-1.4.3",
q:"Quel produit de travail est typiquement issu de l'analyse de test ?",
o:["Des conditions de test priorisées et des rapports de défauts sur la base de test","Des scripts de test automatisés","Un rapport de clôture de test","Des journaux d'exécution"],
a:0,e:"L'analyse produit des conditions de test (priorisées), éventuellement des critères d'acceptation, et des rapports de défauts sur la base de test (ex. ambiguïtés dans les exigences)."},

{id:"1-19",c:1,k:2,lo:"FL-1.4.4",
q:"Quel est l'un des principaux avantages d'une bonne traçabilité entre la base de test et le testware ?",
o:["Elle réduit le nombre de défauts dans le code","Elle permet d'évaluer la couverture et l'impact des changements","Elle supprime le besoin de test de régression","Elle automatise l'exécution des tests"],
a:1,e:"La traçabilité permet d'évaluer la couverture (par ex. des exigences), de déterminer l'impact des changements, de faciliter les audits et de rendre les rapports compréhensibles pour les parties prenantes."},

{id:"1-20",c:1,k:2,lo:"FL-1.4.4",
q:"Une exigence vient d'être modifiée. Grâce à la traçabilité, l'équipe identifie les cas de test liés à réexécuter. Quel bénéfice de la traçabilité est illustré ?",
o:["L'analyse d'impact des changements","La prévention des défauts","L'estimation de l'effort","La réduction des coûts d'outillage"],
a:0,e:"La traçabilité bidirectionnelle exigences ↔ cas de test permet de déterminer quels tests sont touchés par une modification : c'est l'analyse d'impact."},

{id:"1-21",c:1,k:2,lo:"FL-1.4.5",
q:"Lequel des éléments suivants relève principalement du rôle de gestion des tests plutôt que du rôle de test ?",
o:["Concevoir les cas de test","Exécuter les tests et consigner les résultats","Coordonner la mise en œuvre de la stratégie de test et le plan de test, et piloter l'avancement","Analyser la base de test"],
a:2,e:"Le rôle de gestion des tests est responsable du processus de test, de l'équipe et du pilotage (planification, pilotage, contrôle, clôture). Le rôle de test se concentre sur l'aspect technique : analyse, conception, implémentation, exécution."},

{id:"1-22",c:1,k:2,lo:"FL-1.5.1",
q:"Quelle compétence générique est PARTICULIÈREMENT importante pour un testeur lorsqu'il communique des défauts ?",
o:["La capacité à programmer en plusieurs langages","De bonnes compétences en communication et une communication constructive, car signaler des défauts peut être perçu comme une critique","La connaissance des systèmes de base de données","La capacité à travailler seul sans interaction"],
a:1,e:"Le biais de confirmation et la perception négative des défauts rendent la communication délicate : le testeur doit communiquer de manière constructive, sur les faits, et rappeler l'objectif commun de qualité."},

{id:"1-23",c:1,k:1,lo:"FL-1.5.2",
q:"Qu'est-ce qui caractérise l'approche « équipe entière » (whole team) ?",
o:["Seuls les testeurs sont responsables de la qualité","Tout membre de l'équipe ayant les connaissances et compétences nécessaires peut effectuer n'importe quelle tâche, et tous partagent la responsabilité de la qualité","Les testeurs travaillent dans une équipe séparée pour garantir leur indépendance","Les clients ne participent pas au développement"],
a:1,e:"Dans l'approche équipe entière, chacun peut réaliser toute tâche pour laquelle il a les compétences, et toute l'équipe est responsable de la qualité. Elle améliore la dynamique et la communication."},

{id:"1-24",c:1,k:2,lo:"FL-1.5.3",
q:"Quel est un INCONVÉNIENT possible de l'indépendance du test ?",
o:["Les testeurs indépendants reconnaissent des défaillances différentes de celles vues par les développeurs","Les testeurs indépendants peuvent être isolés de l'équipe de développement, ce qui crée des problèmes de communication","Les testeurs indépendants peuvent remettre en question les hypothèses des parties prenantes","Les testeurs indépendants ont des biais cognitifs différents de ceux des auteurs"],
a:1,e:"L'isolement, le manque de collaboration, le risque de « goulet d'étranglement » ou la perte du sentiment de responsabilité des développeurs pour la qualité sont des inconvénients. Les autres options sont des avantages."},

{id:"1-25",c:1,k:2,lo:"FL-1.5.3",
q:"Classez du MOINS indépendant au PLUS indépendant : (i) tests par l'auteur du code, (ii) tests par une organisation externe, (iii) tests par un autre développeur de la même équipe, (iv) testeurs d'une autre équipe de l'organisation.",
o:["i, iii, iv, ii","iii, i, iv, ii","i, iv, iii, ii","ii, iv, iii, i"],
a:0,e:"Le niveau d'indépendance augmente : aucun (auteur) < faible (collègue de la même équipe) < élevé (testeurs extérieurs à l'équipe, mais dans l'organisation) < très élevé (testeurs externes à l'organisation)."},

{id:"1-26",c:1,k:1,lo:"FL-1.1.1",
q:"Lequel des énoncés suivants N'EST PAS un objectif des tests ?",
o:["Évaluer les produits d'activités tels que les exigences et le code","Réduire le niveau de risque d'une qualité logicielle insuffisante","Vérifier la conformité aux exigences contractuelles, légales et réglementaires","Garantir que le logiciel est entièrement exempt de défauts"],
a:3,e:"Le test ne peut pas garantir l'absence de défauts (principe 1). Les autres propositions sont des objectifs typiques des tests listés par le syllabus."},

{id:"1-27",c:1,k:2,lo:"FL-1.3.1",
q:"Une équipe développe une application de jeu mobile et une autre un logiciel de contrôle de dispositif médical. Elles utilisent des approches de test très différentes. Quel principe cela illustre-t-il ?",
o:["Le test dépend du contexte","Les défauts se regroupent","Les tests s'usent","Le test exhaustif est impossible"],
a:0,e:"Il n'existe pas d'approche de test universelle : le test se fait différemment selon le contexte (criticité, réglementation, domaine)."},

{id:"1-28",c:1,k:2,lo:"FL-1.4.1",
q:"Lors de l'exécution des tests, un écart est constaté entre le résultat réel et le résultat attendu. Quelle est l'action appropriée dans le cadre de cette activité ?",
o:["Modifier immédiatement le résultat attendu pour qu'il corresponde au résultat réel","Analyser l'anomalie pour en identifier les causes probables et la signaler sur la base des défaillances observées","Supprimer le cas de test de la suite","Arrêter toutes les activités de test jusqu'à la livraison suivante"],
a:1,e:"Pendant l'exécution, les anomalies sont analysées pour identifier leurs causes probables (défaut du code, du test, de l'environnement…) puis signalées via des rapports de défaut."},

{id:"1-29",c:1,k:2,lo:"FL-1.2.1",
q:"Pourquoi le test est-il considéré comme nécessaire, même lorsque l'équipe de développement est très compétente ?",
o:["Parce que le test évite d'avoir à écrire des exigences","Parce que les humains font des erreurs et le test aide à détecter les défauts qui en résultent, réduisant le risque de défaillance en exploitation","Parce que le test est toujours exigé par la loi","Parce que le test remplace l'analyse des causes racines"],
a:1,e:"Les humains commettent des erreurs ; le test est un moyen indirect de contribuer à la qualité en détectant des défauts, et peut aussi être nécessaire pour satisfaire des exigences contractuelles ou réglementaires."},

{id:"1-30",c:1,k:2,lo:"FL-1.4.5",
q:"Lequel des énoncés suivants est VRAI concernant le rôle de test et le rôle de gestion des tests ?",
o:["Ils doivent toujours être tenus par deux personnes différentes","Leur répartition varie selon le contexte ; en Agile, certaines tâches de gestion des tests peuvent être prises en charge par l'équipe","Le rôle de gestion des tests réalise l'essentiel de l'exécution des tests","Le rôle de test n'intervient qu'à la fin du projet"],
a:1,e:"Les rôles sont attribués selon le contexte : une même personne peut avoir plusieurs rôles, et en Agile certaines tâches de gestion sont réparties dans l'équipe, d'autres étant assurées par un responsable hors équipe."}
);
