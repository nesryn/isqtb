// Questions supplémentaires — chapitres 4 à 6 (série X)
window.QUESTIONS = window.QUESTIONS || [];
var MAX_CODE = "<pre>si a &gt; b alors\n    max = a\nsinon\n    max = b\nfin si\nretourner max</pre>";
var LAMP_TABLE = "<table class='qt'><tr><th>État de départ</th><th>Événement</th><th>État d'arrivée</th></tr><tr><td>Éteinte</td><td>bouton</td><td>Allumée</td></tr><tr><td>Allumée</td><td>bouton</td><td>Éteinte</td></tr><tr><td>Allumée</td><td>minuterie</td><td>Veille</td></tr><tr><td>Veille</td><td>bouton</td><td>Allumée</td></tr></table>";
var QTY_RULE = "Une quantité commandée est un nombre entier. De 1 à 4 : pas de remise. De 5 à 9 : 10 %. De 10 à 49 : 20 %. Toute valeur ≤ 0 ou ≥ 50 est refusée.";
window.QUESTIONS.push(
// ---------- Chapitre 4 ----------
{id:"X4-01",c:4,lo:"FL-4.2.1",
q:QTY_RULE+" Quel ensemble de valeurs atteint 100 % de couverture des partitions d'équivalence avec le MINIMUM de tests ?",
o:["0 ; 3 ; 7 ; 20 ; 60","3 ; 7 ; 20","0 ; 4 ; 5 ; 9 ; 10 ; 49 ; 50","−1 ; 3 ; 20 ; 60"],
a:0,e:"Il y a 5 partitions : ≤ 0, 1–4, 5–9, 10–49, ≥ 50. L'ensemble 0 ; 3 ; 7 ; 20 ; 60 en couvre une chacune. L'ensemble à 7 valeurs couvre aussi tout, mais avec plus de tests ; « 3 ; 7 ; 20 » oublie les partitions invalides ; « −1 ; 3 ; 20 ; 60 » oublie la partition 5–9."},

{id:"X4-02",c:4,lo:"FL-4.2.2",
q:QTY_RULE+" Quelles valeurs testent les limites de la partition « 10 % » avec l'analyse des valeurs limites à 2 valeurs ?",
o:["5 ; 9","4 ; 5 ; 9 ; 10","5 ; 6 ; 8 ; 9","4 ; 5 ; 6 ; 8 ; 9 ; 10"],
a:1,e:"Les limites de la partition 5–9 sont 5 et 9 ; en BVA à 2 valeurs, on ajoute leurs plus proches voisins dans les partitions adjacentes : 4 et 10."},

{id:"X4-03",c:4,h:1,lo:"FL-4.2.2",
q:"Un champ accepte des montants de 10,00 € à 99,99 €, saisis au centime près. Quel ensemble atteint 100 % de couverture BVA à 2 valeurs ?",
o:["10,00 ; 99,99","9,00 ; 10,00 ; 99,99 ; 100,99","9,99 ; 10,00 ; 99,99 ; 100,00","9,99 ; 10,01 ; 99,98 ; 100,00"],
a:2,e:"Avec une précision au centime, le plus proche voisin de 10,00 est 9,99 et celui de 99,99 est 100,00. Piège : utiliser un pas d'un euro au lieu d'un centime."},

{id:"X4-04",c:4,h:1,lo:"FL-4.2.3",
q:"Une table de décision complète comporte deux conditions booléennes (C1 et C2), donc 4 règles. Les tests exécutés utilisent les combinaisons (C1 = O, C2 = O), (C1 = O, C2 = O) et (C1 = N, C2 = N). Quelle couverture de la table de décision est atteinte ?",
o:["25 %","50 %","75 %","100 %"],
a:1,e:"Les deux premiers tests exercent la même règle. Seules 2 règles distinctes sur 4 sont couvertes : 50 %. Piège : compter 3 tests comme 3 règles."},

{id:"X4-05",c:4,h:1,lo:"FL-4.2.4",
q:"Une lampe a 3 états et 2 événements (bouton, minuterie). Ses transitions valides sont :"+LAMP_TABLE+"Un seul test exécute : Éteinte –bouton→ Allumée –minuterie→ Veille –bouton→ Allumée –bouton→ Éteinte. Aucune transition invalide n'est testée. Quelle couverture de TOUTES les transitions (valides et invalides) est atteinte ?",
o:["50 %","66,7 %","80 %","100 %"],
a:1,e:"La table d'états complète a 3 × 2 = 6 combinaisons : 4 valides et 2 invalides (minuterie dans Éteinte, minuterie dans Veille). Le test couvre les 4 transitions valides mais aucune invalide : 4/6 ≈ 66,7 %. La couverture des transitions valides, elle, serait de 100 %."},

{id:"X4-06",c:4,lo:"FL-4.2.4",
q:"Une lampe a les transitions valides suivantes :"+LAMP_TABLE+"Lequel des tests suivants teste une transition INVALIDE ?",
o:["Dans l'état Veille, déclencher « bouton »","Dans l'état Veille, déclencher « minuterie »","Dans l'état Allumée, déclencher « minuterie »","Dans l'état Éteinte, déclencher « bouton »"],
a:1,e:"Aucune transition « minuterie » n'est définie depuis Veille : c'est une transition invalide. Les trois autres événements sont définis dans la table."},

{id:"X4-07",c:4,lo:"FL-4.3.1",
q:"Voici un pseudo-code :"+MAX_CODE+"Quel ensemble de tests (a, b) atteint 100 % de couverture des instructions ?",
o:["(5, 3)","(5, 3) et (2, 8)","(5, 3) et (7, 1)","(4, 4)"],
a:1,e:"Il faut exécuter « max = a » (a > b) et « max = b » (a ≤ b). (5, 3) et (2, 8) le font. (5, 3) et (7, 1) passent deux fois par la même branche ; (4, 4) n'exécute que « max = b »."},

{id:"X4-08",c:4,lo:"FL-4.3.2",
q:"Voici un pseudo-code :"+MAX_CODE+"Les tests (5, 3) et (9, 1) sont exécutés. Quelle couverture des branches est atteinte ?",
o:["0 %","50 %","75 %","100 %"],
a:1,e:"Les deux tests ont a > b : seule l'issue VRAI de la décision est exercée. 1 issue sur 2 : 50 %."},

{id:"X4-09",c:4,lo:"FL-4.4.3",
q:"Sur quoi les éléments d'une checklist de test sont-ils typiquement fondés ?",
o:["Uniquement sur le code source","Sur l'expérience, la connaissance de ce qui est important pour l'utilisateur et la compréhension de pourquoi et comment les logiciels échouent","Sur la liste des développeurs du projet","Sur le budget restant du projet"],
a:1,e:"Les checklists se fondent sur l'expérience, les connaissances sur ce qui compte pour l'utilisateur et la compréhension des causes et modes de défaillance des logiciels."},

{id:"X4-10",c:4,lo:"FL-4.4.2",
q:"Dans quelles conditions le test exploratoire est-il le plus efficace ?",
o:["Lorsque le testeur débute et ne connaît pas le domaine","Lorsque le testeur est expérimenté, connaît le domaine et possède de solides compétences analytiques, de la curiosité et de la créativité","Lorsque les tests sont entièrement automatisés","Lorsque les spécifications sont complètes et qu'il n'y a aucune contrainte de temps"],
a:1,e:"L'efficacité du test exploratoire dépend fortement de l'expérience, de la connaissance du domaine et des compétences du testeur (analyse, curiosité, créativité)."},

{id:"X4-11",c:4,h:1,lo:"FL-4.5.3",
q:"Critère d'acceptation : « Un compte est bloqué après 3 tentatives de connexion échouées consécutives. » Lequel des scénarios suivants vérifie le MIEUX ce critère ?",
o:["Étant donné un compte actif sans tentative échouée, lorsque l'utilisateur saisit le bon mot de passe, alors il est connecté","Étant donné un compte actif avec 2 tentatives échouées consécutives, lorsque l'utilisateur saisit un mauvais mot de passe, alors le compte est bloqué","Étant donné un compte avec 3 tentatives échouées, lorsque l'utilisateur saisit le bon mot de passe, alors il est connecté","Lorsque l'utilisateur clique sur « Mot de passe oublié », alors un e-mail est envoyé"],
a:1,e:"Le scénario avec 2 échecs puis un troisième échec teste exactement la règle de blocage. Le scénario de connexion réussie sans échec concerne un autre comportement, celui avec 3 échecs puis connexion contredit le critère, et le mot de passe oublié est hors périmètre."},

{id:"X4-12",c:4,h:1,lo:"FL-4.1.1",
q:"Un testeur dispose de spécifications vagues et de très peu de temps, mais il a une grande expérience du domaine et des défaillances fréquentes. Quelle catégorie de techniques est la PLUS appropriée en complément ?",
o:["Les techniques boîte blanche, car elles ne dépendent pas des spécifications","Les techniques basées sur l'expérience","Les techniques boîte noire formelles, car elles ne nécessitent aucune spécification","Aucune technique : il faut attendre des spécifications complètes"],
a:1,e:"Les techniques basées sur l'expérience (estimation d'erreurs, test exploratoire, checklists) sont adaptées quand les spécifications sont pauvres et le temps limité, et elles exploitent l'expérience du testeur. Les techniques boîte noire, elles, s'appuient sur les spécifications."},

// ---------- Chapitre 5 ----------
{id:"X5-01",c:5,lo:"FL-5.1.1",
q:"Pourquoi la planification des tests est-elle utile, au-delà du document de plan lui-même ?",
o:["Elle garantit que le projet sera livré sans défaut","Elle oblige les testeurs à anticiper les défis à venir liés aux risques, aux plannings, aux personnes, aux outils, aux coûts et à l'effort","Elle supprime le besoin de pilotage et de contrôle des tests","Elle remplace la stratégie de test de l'organisation"],
a:1,e:"Le syllabus souligne que le processus de planification guide la réflexion des testeurs et les oblige à affronter les défis futurs (risques, planning, personnes, outils, coûts, effort)."},

{id:"X5-02",c:5,lo:"FL-5.1.4",
q:"Dans un projet précédent, l'équipe a consacré 120 personnes-jours de test à 40 user stories. Un nouveau projet comparable comporte 55 user stories. Avec une estimation basée sur les ratios, quel est l'effort de test estimé ?",
o:["135 personnes-jours","150 personnes-jours","165 personnes-jours","180 personnes-jours"],
a:2,e:"Ratio : 120 / 40 = 3 personnes-jours par story. Pour 55 stories : 55 × 3 = 165 personnes-jours."},

{id:"X5-03",c:5,h:1,lo:"FL-5.1.4",
q:"Estimation à trois points : a = 8, m = 14, b = 26 jours. Avec E = (a + 4m + b) / 6 et SD = (b − a) / 6, dans quel intervalle se situe l'estimation à plus ou moins un écart type ?",
o:["De 11 à 17 jours","De 12 à 18 jours","De 14 à 20 jours","De 8 à 26 jours"],
a:1,e:"E = (8 + 56 + 26) / 6 = 90 / 6 = 15. SD = (26 − 8) / 6 = 3. Intervalle : 15 ± 3, soit de 12 à 18 jours."},

{id:"X5-04",c:5,h:1,lo:"FL-5.1.5",
q:"Avec une priorisation basée sur les risques (le niveau de risque le plus élevé en premier), dans quel ordre exécuter les tests suivants en respectant les dépendances ?<table class='qt'><tr><th>Test</th><th>Niveau de risque</th><th>Dépend de</th></tr><tr><td>T1</td><td>20</td><td>T3</td></tr><tr><td>T2</td><td>12</td><td>–</td></tr><tr><td>T3</td><td>4</td><td>–</td></tr><tr><td>T4</td><td>16</td><td>–</td></tr></table>",
o:["T1, T4, T2, T3","T3, T1, T4, T2","T4, T3, T1, T2","T3, T4, T1, T2"],
a:1,e:"T1 a le risque le plus élevé mais dépend de T3, qui doit donc passer d'abord malgré son faible risque. On poursuit ensuite par risque décroissant : T4 (16), puis T2 (12)."},

{id:"X5-05",c:5,lo:"FL-5.1.5",
q:"Priorisation basée sur la couverture TOTALE. Couverture des instructions de chaque test : TA = 60 %, TB = 30 %, TC = 45 %, TD = 80 %. Quel est l'ordre d'exécution ?",
o:["TD, TA, TC, TB","TA, TB, TC, TD","TB, TC, TA, TD","TD, TC, TA, TB"],
a:0,e:"La priorisation par couverture totale exécute d'abord les tests qui couvrent le plus : TD (80 %), TA (60 %), TC (45 %), TB (30 %)."},

{id:"X5-06",c:5,h:1,lo:"FL-5.2.3",
q:"Quelles sont les deux activités de l'analyse des risques produit ?",
o:["L'atténuation et la surveillance des risques","L'identification et l'évaluation des risques","L'acceptation et le transfert des risques","L'estimation et la planification"],
a:1,e:"L'analyse des risques comprend l'identification et l'évaluation des risques. L'atténuation et la surveillance relèvent du contrôle des risques. Piège classique."},

{id:"X5-07",c:5,lo:"FL-5.2.4",
q:"Que comprend le contrôle des risques produit ?",
o:["L'identification et l'évaluation des risques","L'atténuation des risques et la surveillance des risques","Uniquement l'acceptation des risques","Uniquement le calcul du niveau de risque"],
a:1,e:"Le contrôle des risques regroupe les mesures prises en réponse aux risques analysés : l'atténuation et la surveillance (vérifier que les mesures sont efficaces, détecter les risques émergents)."},

{id:"X5-08",c:5,lo:"FL-5.2.1",
q:"Comment le syllabus définit-il un risque ?",
o:["Un défaut déjà trouvé dans le produit","Un événement, un danger, une menace ou une situation potentiels dont l'occurrence provoquerait un effet négatif","Une tâche de test en retard","Un écart entre le résultat attendu et le résultat réel"],
a:1,e:"Un risque est un événement potentiel aux conséquences négatives ; il est caractérisé par sa probabilité et son impact."},

{id:"X5-09",c:5,lo:"FL-5.3.1",
q:"Laquelle des métriques suivantes est une métrique de COUVERTURE ?",
o:["Le nombre de défauts trouvés","Le coût du test","Le pourcentage d'exigences couvertes par des tests","Le nombre de cas de test implémentés"],
a:2,e:"Les métriques de couverture mesurent par ex. la couverture des exigences, des risques ou du code. Les autres sont des métriques de défauts, de coût et d'avancement."},

{id:"X5-10",c:5,h:1,lo:"FL-5.3.3",
q:"Une équipe est répartie sur plusieurs fuseaux horaires. Que suggère le syllabus pour communiquer le statut des tests ?",
o:["Uniquement des échanges oraux informels","Une communication plus formelle peut être nécessaire","Aucune communication du statut n'est nécessaire","Uniquement des rapports annuels"],
a:1,e:"Le syllabus indique que des équipes distribuées, par exemple sur plusieurs fuseaux horaires, peuvent nécessiter une communication plus formelle."},

{id:"X5-11",c:5,lo:"FL-5.5.1",
q:"Lequel des titres suivants est le PLUS approprié pour un rapport de défaut ?",
o:["Bug !!!","Le paiement ne marche pas","Erreur 500 à la validation d'un panier contenant un article en promotion (v2.4, Chrome)","Le développeur a cassé le paiement"],
a:2,e:"Un bon titre est un résumé court, factuel et précis du problème, avec le contexte utile. Il ne met jamais en cause une personne."},

{id:"X5-12",c:5,lo:"FL-5.1.3",
q:"Lequel des éléments suivants est un exemple typique de Definition of Ready (critère d'entrée) pour une user story ?",
o:["La story a été testée et déployée en production","La story a des critères d'acceptation testables et elle a été estimée par l'équipe","Tous les défauts de la story sont corrigés","Le test de régression de la story est automatisé"],
a:1,e:"La Definition of Ready décrit les conditions pour qu'une story puisse démarrer : par ex. des critères d'acceptation testables et une estimation. Les autres propositions relèvent de la Definition of Done."},

// ---------- Chapitre 6 ----------
{id:"X6-01",c:6,lo:"FL-6.1.1",
q:"Quel type d'outil exécute les tests automatisés et mesure la couverture atteinte ?",
o:["Outils de gestion","Outils d'exécution des tests et de couverture","Outils de test statique","Outils de collaboration"],
a:1,e:"Les outils d'exécution et de couverture facilitent l'exécution automatisée des tests et la mesure de la couverture."},

{id:"X6-02",c:6,h:1,lo:"FL-6.1.1",
q:"Dans la classification des outils de test du syllabus, où se rangent des outils comme les tableurs et les environnements de développement (IDE) utilisés pour le test ?",
o:["Dans les outils de test statique","Dans les autres outils (outils généralistes) qui facilitent le test","Dans les outils DevOps","Ils ne sont pas considérés comme des outils de test"],
a:1,e:"Le syllabus cite aussi « tout autre outil qui aide au test », comme un tableur, dans la catégorie des autres outils."},

{id:"X6-03",c:6,lo:"FL-6.2.1",
q:"Lequel des énoncés suivants est un AVANTAGE de l'automatisation des tests ?",
o:["Prévenir des erreurs humaines simples grâce à une plus grande cohérence et répétabilité (par ex. tests exécutés dans le même ordre et à la même fréquence)","Ne plus avoir besoin de maintenir les scripts","Ne plus avoir besoin d'esprit critique humain","Garantir l'absence de défauts"],
a:0,e:"Cohérence et répétabilité sont des avantages cités : tests dérivés de manière cohérente, données créées systématiquement, exécution dans le même ordre et à la même fréquence."},

{id:"X6-04",c:6,lo:"FL-6.2.1",
q:"Une équipe vient d'automatiser toute sa suite de régression. Lequel des énoncés suivants est un RISQUE à surveiller ?",
o:["Une évaluation plus objective","Trop dépendre de l'outil, par exemple en négligeant le besoin d'esprit critique humain","Des temps d'exécution réduits","Un accès facilité aux informations de test"],
a:1,e:"Le syllabus cite le risque de dépendre trop de l'outil, par exemple en ignorant le besoin de réflexion critique humaine. Les autres propositions sont des avantages."},

{id:"X6-05",c:6,h:1,lo:"FL-6.2.1",
q:"Une entreprise utilise un outil commercial dont le fournisseur cesse son activité. Quel risque de l'automatisation s'est concrétisé ?",
o:["Des attentes irréalistes","Une dépendance vis-à-vis du fournisseur, qui peut cesser son activité, retirer l'outil ou le vendre à un autre fournisseur","Une évaluation trop objective","Une meilleure répétabilité"],
a:1,e:"La dépendance au fournisseur est un risque : il peut cesser ses activités, retirer l'outil, le vendre ou fournir un support insuffisant."},

{id:"X6-06",c:6,lo:"FL-6.1.1",
q:"Pourquoi utiliser un outil de test non fonctionnel pour un test de charge ?",
o:["Parce qu'il permet de réaliser des tests difficiles, voire impossibles à réaliser manuellement, comme simuler des milliers d'utilisateurs simultanés","Parce qu'il remplace l'analyse des risques","Parce qu'il évite d'écrire des critères d'acceptation","Parce qu'il garantit que le système supportera toute charge"],
a:0,e:"Les outils de test non fonctionnel permettent des tests difficiles ou impossibles à faire manuellement, comme la génération de charge."}
);
