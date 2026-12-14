// Questions DIFFICILES / PIÈGES — chapitres 4 à 6 (h:1)
window.QUESTIONS = window.QUESTIONS || [];
var LOOP_CODE = "<pre>lire(n)\ntotal = 0\ntant que n &gt; 0 faire\n    total = total + n\n    n = n - 1\nfin tant que\nsi total &gt; 10 alors\n    afficher(\"élevé\")\nfin si\nafficher(total)</pre>";
var RENTAL = "Une durée de location est un nombre entier de jours. De 1 à 7 jours : tarif journalier. De 8 à 30 jours : tarif hebdomadaire. Toute valeur ≤ 0 ou ≥ 31 est invalide.";
var ORDER_TABLE = "<table class='qt'><tr><th>État de départ</th><th>Événement</th><th>État d'arrivée</th></tr><tr><td>Créée</td><td>payer</td><td>Payée</td></tr><tr><td>Créée</td><td>annuler</td><td>Annulée (final)</td></tr><tr><td>Payée</td><td>annuler</td><td>Annulée (final)</td></tr><tr><td>Payée</td><td>expédier</td><td>Expédiée</td></tr><tr><td>Expédiée</td><td>livrer</td><td>Livrée (final)</td></tr></table>";
window.QUESTIONS.push(
// ---------- Chapitre 4 — K2 ----------
{id:"H4-01",c:4,h:1,lo:"FL-4.3.1",
q:"Voici un pseudo-code :"+LOOP_CODE+"Un seul test est exécuté avec n = 5. Quelle affirmation est vraie ?",
o:["100 % de couverture des instructions, mais pas 100 % de couverture des branches","100 % de couverture des instructions et 100 % de couverture des branches","Moins de 100 % de couverture des instructions","100 % de couverture des branches, mais pas 100 % de couverture des instructions"],
a:0,e:"Avec n = 5, la boucle s'exécute (VRAI) puis se termine (FAUX), et total = 15 > 10 donc l'affichage « élevé » est exécuté : toutes les instructions sont couvertes. Mais l'issue FAUX de « total > 10 » n'est pas exercée. Piège : la boucle couvre bien ses deux issues. Avoir 100 % des branches sans 100 % des instructions est impossible ici."},

{id:"H4-02",c:4,h:1,lo:"FL-4.3.2",
q:"Voici un pseudo-code :"+LOOP_CODE+"Quel est le nombre MINIMAL de tests pour atteindre 100 % de couverture des branches ?",
o:["1","2","3","4"],
a:1,e:"Il faut que « total > 10 » soit VRAI et FAUX, ce qui est impossible dans une seule exécution. n = 5 couvre la boucle (VRAI et FAUX) et l'issue VRAI ; n = 0 couvre l'issue FAUX. Minimum : 2."},

{id:"H4-03",c:4,h:1,lo:"FL-4.3.3",
q:"Laquelle des affirmations suivantes sur le test boîte blanche est VRAIE ?",
o:["100 % de couverture des branches garantit qu'il ne reste aucun défaut de logique","100 % de couverture des instructions garantit que toutes les issues des décisions ont été testées","Même avec 100 % de couverture des instructions, un défaut qui ne se manifeste que pour certaines valeurs de données (par ex. une division par zéro) peut ne pas être détecté","Les techniques boîte blanche ne peuvent pas être utilisées en test statique"],
a:2,e:"La couverture du code ne garantit pas la détection des défauts dépendant des données. Les techniques boîte blanche peuvent aussi être utilisées en test statique (par ex. exécution à blanc du code)."},

{id:"H4-04",c:4,h:1,lo:"FL-4.4.1",
q:"En quoi consiste l'attaque de fautes (fault attack), approche méthodique de l'estimation d'erreurs ?",
o:["Exécuter des sessions de test limitées dans le temps, guidées par une charte","Créer ou obtenir une liste d'erreurs, de défauts et de défaillances possibles, puis concevoir des tests pour identifier les défauts associés ou provoquer ces défaillances","Mesurer la couverture des branches atteinte par les tests existants","Dériver des tests à partir des critères d'acceptation"],
a:1,e:"L'attaque de fautes s'appuie sur une liste (issue de l'expérience, des données de défauts, des connaissances communes) pour concevoir des tests ciblés. Les sessions limitées dans le temps guidées par une charte décrivent le test exploratoire basé sur des sessions."},

{id:"H4-05",c:4,h:1,lo:"FL-4.4.2",
q:"Laquelle des affirmations suivantes sur le test exploratoire est VRAIE ?",
o:["Il ne peut pas être structuré","Il est incompatible avec les autres techniques de test","Pendant une session, le testeur peut utiliser d'autres techniques, comme les partitions d'équivalence","Ses résultats ne sont jamais documentés"],
a:2,e:"Le test exploratoire peut être structuré (sessions, chartes, débriefing), il peut intégrer d'autres techniques, et ses résultats sont consignés (feuilles de session, défauts, notes)."},

{id:"H4-06",c:4,h:1,lo:"FL-4.5.1",
q:"Laquelle des pratiques suivantes N'EST PAS conforme à l'écriture collaborative des user stories ?",
o:["Les testeurs posent des questions sur les cas limites et la testabilité pendant les discussions","L'équipe utilise des techniques comme le brainstorming ou les cartes mentales","Le product owner rédige seul la story et ses critères d'acceptation, puis les transmet aux testeurs uniquement pour validation finale","Le métier, les développeurs et les testeurs construisent une vision partagée de la fonctionnalité"],
a:2,e:"L'écriture collaborative implique le métier, le développement et le test ensemble pour créer une vision partagée. Une rédaction isolée suivie d'une simple validation va à l'encontre de cette approche."},

{id:"H4-07",c:4,h:1,lo:"FL-4.5.2",
q:"Lequel des exemples suivants est un critère d'acceptation au format ORIENTÉ RÈGLES ?",
o:["Étant donné un utilisateur connecté, lorsqu'il modifie son mot de passe, alors un e-mail de confirmation est envoyé","Le mot de passe doit contenir au moins 8 caractères ; il doit inclure au moins un chiffre ; il ne peut pas être identique aux 3 précédents","En tant qu'utilisateur, je veux modifier mon mot de passe afin de sécuriser mon compte","Étape 1 : ouvrir la page Profil ; étape 2 : cliquer sur Modifier ; étape 3 : vérifier le message"],
a:1,e:"Le format orienté règles prend la forme d'une liste à puces de vérifications ou d'un tableau entrées/sorties. Le format Étant donné/Lorsque/Alors est orienté scénario, « En tant que… je veux… » est une user story, et la suite d'étapes est une procédure de test."},

{id:"H4-08",c:4,h:1,lo:"FL-4.1.1",
q:"Laquelle des affirmations suivantes sur les techniques boîte noire est VRAIE ?",
o:["La couverture se mesure par rapport aux éléments de couverture dérivés de la base de test (partitions, limites, règles…), et non par rapport au code","Si l'implémentation change sans que le comportement requis change, les cas de test boîte noire doivent être réécrits","Elles ne peuvent pas détecter des fonctionnalités manquantes","Elles nécessitent l'accès au code source"],
a:0,e:"Les techniques boîte noire s'appuient sur le comportement spécifié : les tests restent valables si seule l'implémentation change. Comme elles se basent sur les spécifications, elles peuvent révéler des fonctionnalités manquantes."},

// ---------- Chapitre 4 — K3 ----------
{id:"H4-09",c:4,h:1,lo:"FL-4.2.1",
q:RENTAL+" Les tests exécutés utilisent les valeurs 0, 5, 7 et 31. Quelle couverture des partitions d'équivalence est atteinte ?",
o:["50 %","75 %","100 %","80 %"],
a:1,e:"4 partitions : invalide (≤ 0), journalier (1–7), hebdomadaire (8–30), invalide (≥ 31). Les valeurs 5 et 7 tombent dans la même partition ; la partition hebdomadaire n'est pas couverte : 3/4 = 75 %. Piège : 4 tests ne signifient pas 4 partitions."},

{id:"H4-10",c:4,h:1,lo:"FL-4.2.2",
q:RENTAL+" Les tests exécutés utilisent les valeurs 1, 7, 8 et 30. Quelle couverture de l'analyse des valeurs limites à 2 valeurs est atteinte (en considérant les limites de toutes les partitions, valides et invalides) ?",
o:["50 %","66,7 %","80 %","100 %"],
a:1,e:"Valeurs limites : 0 (max de la partition invalide basse), 1 et 7, 8 et 30, 31 (min de la partition invalide haute) : 6 éléments de couverture. Les tests en couvrent 4 : 4/6 ≈ 66,7 %. Les valeurs 0 et 31 manquent."},

{id:"H4-11",c:4,h:1,lo:"FL-4.2.2",
q:RENTAL+" En considérant TOUTES les valeurs limites de toutes les partitions (valides et invalides), combien de valeurs de test distinctes faut-il pour 100 % de couverture de l'analyse des valeurs limites à 3 valeurs ?",
o:["6","8","10","12"],
a:3,e:"Valeurs limites : 0, 1, 7, 8, 30, 31. En BVA à 3 valeurs, chaque limite et ses deux voisins : {−1, 0, 1}, {0, 1, 2}, {6, 7, 8}, {7, 8, 9}, {29, 30, 31}, {30, 31, 32}. Valeurs distinctes : −1, 0, 1, 2, 6, 7, 8, 9, 29, 30, 31, 32 = 12."},

{id:"H4-12",c:4,h:1,lo:"FL-4.2.3",
q:"Un testeur vérifie la table de décision suivante (« – » = indifférent) :<table class='qt'><tr><th></th><th>R1</th><th>R2</th><th>R3</th><th>R4</th><th>R5</th></tr><tr><td>C1 : Abonné premium</td><td>O</td><td>O</td><td>N</td><td>N</td><td>N</td></tr><tr><td>C2 : Nouvel utilisateur</td><td>O</td><td>N</td><td>O</td><td>O</td><td>N</td></tr><tr><td>C3 : Paiement annuel</td><td>–</td><td>O</td><td>O</td><td>N</td><td>–</td></tr></table>Quelle combinaison de conditions n'est couverte par AUCUNE règle (lacune dans les exigences) ?",
o:["C1 = O, C2 = N, C3 = N","C1 = O, C2 = O, C3 = N","C1 = N, C2 = N, C3 = O","C1 = N, C2 = O, C3 = N"],
a:0,e:"R1 couvre (O,O,O) et (O,O,N) ; R2 couvre (O,N,O) ; R3 (N,O,O) ; R4 (N,O,N) ; R5 (N,N,O) et (N,N,N). Seule (O,N,N) n'est couverte par aucune règle. Les tables de décision aident justement à trouver ces lacunes."},

{id:"H4-13",c:4,h:1,lo:"FL-4.2.3",
q:"Une remise dépend de trois conditions : le type de carte (Or, Argent ou Standard), l'ancienneté du client supérieure à 2 ans (O/N) et un montant supérieur à 1 000 € (O/N). Combien de règles contient la table de décision COMPLÈTE ?",
o:["6","7","8","12"],
a:3,e:"Le nombre de règles d'une table complète est le produit des nombres de valeurs : 3 × 2 × 2 = 12. Piège : 2³ = 8 ne vaut que si toutes les conditions sont booléennes."},

{id:"H4-14",c:4,h:1,lo:"FL-4.2.4",
q:"Le cycle de vie d'une commande est le suivant :"+ORDER_TABLE+"Chaque test commence dans l'état Créée et se termine dans un état final. Quel est le nombre MINIMAL de tests pour 100 % de couverture des transitions valides ?",
o:["2","3","4","5"],
a:1,e:"Il n'y a aucune boucle : chaque test suit un seul chemin jusqu'à un état final. Chemins nécessaires : payer→expédier→livrer ; annuler (depuis Créée) ; payer→annuler (depuis Payée). Les deux transitions « annuler » partent d'états différents : 3 tests. Piège : 2 semble suffire car il n'y a que deux états finaux."},

{id:"H4-15",c:4,h:1,lo:"FL-4.2.4",
q:"Le cycle de vie d'une commande est le suivant :"+ORDER_TABLE+"Dans la table d'états complète (5 états × 4 événements), combien de transitions INVALIDES y a-t-il ?",
o:["10","12","15","20"],
a:2,e:"La table d'états complète contient 5 × 4 = 20 combinaisons état/événement. 5 sont valides, donc 20 − 5 = 15 sont invalides. Les états finaux comptent aussi : tout événement y est invalide."},

{id:"H4-16",c:4,h:1,lo:"FL-4.5.3",
q:"User story : « En tant que client, je veux virer de l'argent entre mes comptes. » Critères d'acceptation : (1) le montant d'un virement est compris entre 1 € et 5 000 € ; (2) le solde du compte débité doit être suffisant ; (3) les deux comptes appartiennent au même titulaire. Lequel des tests suivants est un test NÉGATIF pour le critère (2) ?",
o:["Virer 100 € depuis un compte ayant un solde de 500 € : le virement est accepté","Virer 600 € depuis un compte ayant un solde de 500 € : le virement est refusé pour solde insuffisant","Virer 6 000 € depuis un compte ayant un solde de 10 000 € : le virement est refusé","Virer 50 € vers le compte d'un autre client : le virement est refusé"],
a:1,e:"Seul le virement de 600 € avec un solde de 500 € vise le solde insuffisant. Le virement de 100 € accepté est un test positif ; celui de 6 000 € est un test négatif pour la limite de montant (critère 1) ; celui vers un autre client vise le titulaire (critère 3)."},

{id:"H4-17",c:4,h:1,lo:"FL-4.2.1",
q:"Un formulaire contient deux champs : « Pays » (France, Belgique, Suisse valides ; tout autre pays invalide) et « Âge » (18 à 99 valide ; < 18 invalide ; > 99 invalide). Règle de l'équipe : chaque test contient au plus UNE valeur invalide, pour éviter le masquage de défauts. Quel est le nombre MINIMAL de tests pour couvrir toutes les partitions ?",
o:["4","5","6","9"],
a:2,e:"Partitions valides : 3 pays + 1 âge → 3 tests valides (chaque pays avec un âge valide). Partitions invalides : autre pays, < 18, > 99 → chacune dans son propre test avec des valeurs valides ailleurs : 3 tests. Total : 6."},

// ---------- Chapitre 5 ----------
{id:"H5-01",c:5,h:1,lo:"FL-5.1.6",
q:"Laquelle des affirmations suivantes sur la pyramide des tests est CORRECTE ?",
o:["Le nombre et le nom des couches sont fixés : unitaire, service, IHM","Plus on monte dans la pyramide, plus les tests sont isolés et rapides","Plus on monte dans la pyramide, moins les tests sont isolés, plus ils sont lents, et moins ils sont nombreux","Les tests du haut de la pyramide sont les plus nombreux"],
a:2,e:"Les couches basses ont de nombreux tests petits, isolés et rapides ; les couches hautes, des tests de bout en bout moins nombreux et plus lents. Le nombre et le nom des couches varient selon les modèles."},

{id:"H5-02",c:5,h:1,lo:"FL-5.1.2",
q:"Laquelle des propositions suivantes est une contribution typique du testeur à la planification de RELEASE ?",
o:["Fixer seul la date de mise en production","Participer à l'écriture de user stories testables et de critères d'acceptation, et aux analyses des risques projet et qualité","Décomposer chaque user story en tâches de développement à la place des développeurs","Approuver le budget du projet"],
a:1,e:"En planification de release, les testeurs contribuent à écrire des stories testables et des critères d'acceptation, aux analyses de risques, à l'estimation de l'effort de test et à la définition de l'approche de test."},

{id:"H5-03",c:5,h:1,lo:"FL-5.2.2",
q:"Lequel des énoncés suivants est un risque PROJET ?",
o:["Les données de production anonymisées nécessaires au test risquent de ne pas être disponibles à temps, ce qui retarderait le test","Le calcul des intérêts risque d'être erroné","Le temps de réponse risque de dépasser 3 secondes","L'application risque de planter sur une ancienne version d'Android"],
a:0,e:"Un problème de disponibilité de données ou de ressources concerne la gestion du projet (risque projet). Les trois autres concernent la qualité du produit (risques produit)."},

{id:"H5-04",c:5,h:1,lo:"FL-5.2.4",
q:"Un risque produit élevé a été identifié pour le module de paiement. Laquelle des mesures suivantes N'EST PAS une atténuation appropriée par le test ?",
o:["Confier le test du module à des testeurs expérimentés","Augmenter le niveau d'indépendance du test de ce module","Appliquer des techniques de test plus rigoureuses avec un niveau de couverture plus élevé","Réduire la couverture des tests du module pour terminer plus vite"],
a:3,e:"Pour un risque élevé, on augmente la rigueur, l'expérience et l'indépendance. Réduire la couverture augmente le risque résiduel."},

{id:"H5-05",c:5,h:1,lo:"FL-5.1.7",
q:"Quel quadrant de test contient les tests fonctionnels, les exemples, les tests de user story, les prototypes d'expérience utilisateur et les simulations ?",
o:["Q1 — orienté technologie, soutien à l'équipe","Q2 — orienté métier, soutien à l'équipe","Q3 — orienté métier, critique du produit","Q4 — orienté technologie, critique du produit"],
a:1,e:"Q2 est orienté métier et soutient l'équipe. Pièges : le test exploratoire et l'utilisabilité sont en Q3, le test de composant en Q1, le test de performance en Q4."},

{id:"H5-06",c:5,h:1,lo:"FL-5.3.2",
q:"Quel élément figure typiquement dans un rapport de CLÔTURE des tests, mais PAS dans un rapport d'avancement ?",
o:["Des métriques de test","Les obstacles rencontrés et leurs contournements","Le test prévu pour la période suivante","Les leçons apprises"],
a:3,e:"Les leçons apprises font partie du rapport de clôture. Le test prévu pour la période suivante est propre au rapport d'avancement ; les métriques et obstacles peuvent apparaître dans les deux."},

{id:"H5-07",c:5,h:1,lo:"FL-5.4.1",
q:"Laquelle des affirmations suivantes sur la gestion de configuration est VRAIE ?",
o:["Elle ne concerne que le code source","Elle permet d'identifier de manière unique et de versionner tous les éléments de configuration, y compris le testware, et d'établir des baselines","Une baseline ne peut jamais être modifiée","Elle est inutile dans un contexte DevOps"],
a:1,e:"La gestion de configuration couvre aussi le testware et l'environnement. Une baseline ne peut être modifiée que par un processus formel de contrôle des changements. En DevOps, elle est souvent automatisée dans le pipeline."},

{id:"H5-08",c:5,h:1,lo:"FL-5.1.3",
q:"Les critères de sortie ne sont pas tous atteints, mais le budget de test est épuisé. Que dit le syllabus à ce sujet ?",
o:["Le test doit obligatoirement continuer jusqu'à ce que tous les critères soient atteints","L'épuisement du temps ou du budget peut aussi être considéré comme un critère de sortie valide, si les parties prenantes ont examiné et accepté le risque de livrer sans tests supplémentaires","Le produit doit être abandonné","Les critères de sortie doivent être modifiés a posteriori pour qu'ils paraissent atteints"],
a:1,e:"Le syllabus reconnaît que manquer de temps ou de budget peut constituer un critère de sortie valide, à condition que les parties prenantes acceptent le risque de la mise en production."},

{id:"H5-09",c:5,h:1,lo:"FL-5.1.4",
q:"Estimation à trois points : optimiste a = 12, plus probable m = 15, pessimiste b = 30 jours. Avec E = (a + 4m + b) / 6 et SD = (b − a) / 6, quel est le résultat ?",
o:["15 ± 3 jours","17 ± 3 jours","19 ± 3 jours","17 ± 6 jours"],
a:1,e:"E = (12 + 60 + 30) / 6 = 102 / 6 = 17. SD = (30 − 12) / 6 = 3. Pièges : 15 est la valeur la plus probable seule ; 19 est la moyenne simple (12 + 15 + 30) / 3."},

{id:"H5-10",c:5,h:1,lo:"FL-5.1.4",
q:"Dans les projets précédents, le test représentait 25 % de l'effort TOTAL du projet, le développement représentant le reste. Pour le nouveau projet, l'effort de développement est estimé à 900 personnes-jours. Quel est l'effort de test estimé ?",
o:["225 personnes-jours","300 personnes-jours","675 personnes-jours","1 200 personnes-jours"],
a:1,e:"Le développement représente 75 % du total : total = 900 / 0,75 = 1 200, donc test = 1 200 × 25 % = 300. Piège : 25 % de 900 = 225 applique le ratio au mauvais total."},

{id:"H5-11",c:5,h:1,lo:"FL-5.1.5",
q:"Priorité : 1 = la plus haute. Les cas de test doivent être exécutés par priorité, en respectant les dépendances :<table class='qt'><tr><th>Cas</th><th>Priorité</th><th>Dépend de</th></tr><tr><td>TA</td><td>3</td><td>TC</td></tr><tr><td>TB</td><td>1</td><td>TA</td></tr><tr><td>TC</td><td>5</td><td>–</td></tr><tr><td>TD</td><td>2</td><td>–</td></tr><tr><td>TE</td><td>4</td><td>–</td></tr></table>Quel est l'ordre d'exécution correct ?",
o:["TB, TD, TA, TE, TC","TC, TA, TB, TD, TE","TD, TC, TA, TB, TE","TC, TA, TB, TE, TD"],
a:1,e:"TB (priorité 1) dépend de TA, qui dépend de TC : la chaîne TC → TA → TB doit passer en premier. On poursuit ensuite par priorité : TD (2), puis TE (4)."},

{id:"H5-12",c:5,h:1,lo:"FL-5.1.5",
q:"Priorisation basée sur la couverture ADDITIONNELLE des exigences. T1 couvre R1, R2, R3, R4, R5 ; T2 couvre R1, R2, R3, R4 ; T3 couvre R6, R7, R8 ; T4 couvre R5, R6. Quel test est exécuté en DEUXIÈME position ?",
o:["T1","T2","T3","T4"],
a:2,e:"T1 passe en premier (5 exigences). Couverture additionnelle ensuite : T2 n'ajoute rien, T3 ajoute R6, R7 et R8 (3), T4 ajoute seulement R6 (1). T3 passe donc en deuxième. Piège : T2 serait deuxième avec une priorisation par couverture totale."},

{id:"H5-13",c:5,h:1,lo:"FL-5.5.1",
q:"La veille d'une campagne marketing majeure, un testeur constate que le nom de l'entreprise est mal orthographié sur la page d'accueil. Le site fonctionne parfaitement par ailleurs. Comment ce défaut doit-il être classé dans le rapport ?",
o:["Gravité élevée, priorité élevée","Gravité faible, priorité faible","Gravité faible, priorité élevée","Gravité élevée, priorité faible"],
a:2,e:"La gravité mesure l'impact sur le système (ici faible : aucune fonctionnalité touchée). La priorité mesure l'urgence de correction (ici élevée : image de marque avant la campagne). Gravité et priorité sont indépendantes."},

// ---------- Chapitre 6 ----------
{id:"H6-01",c:6,h:1,lo:"FL-6.2.1",
q:"Lequel des énoncés suivants est un RISQUE de l'automatisation des tests ?",
o:["Une évaluation plus objective, par exemple de la couverture","Une plus grande cohérence et répétabilité des tests","Utiliser un outil alors que le test manuel serait plus approprié, par exemple pour évaluer l'utilisabilité","Des temps d'exécution des tests réduits"],
a:2,e:"Utiliser un outil là où le test manuel est plus adapté est un risque cité par le syllabus. Les trois autres propositions sont des avantages."},

{id:"H6-02",c:6,h:1,lo:"FL-6.2.1",
q:"Lequel des énoncés suivants est un AVANTAGE de l'automatisation des tests, et non un risque ?",
o:["Une dépendance vis-à-vis du fournisseur de l'outil","Un accès plus facile aux informations sur le test pour soutenir la gestion et le reporting (statistiques, graphiques, données agrégées)","Une incompatibilité de l'outil avec la plateforme de développement","Une sous-estimation de l'effort de maintenance des scripts"],
a:1,e:"Un accès facilité aux informations de test est un avantage. La dépendance au fournisseur, l'incompatibilité et la sous-estimation de l'effort sont des risques."},

{id:"H6-03",c:6,h:1,lo:"FL-6.1.1",
q:"Un outil permet de créer à la demande des environnements de test isolés et reproductibles. À quelle catégorie appartient-il ?",
o:["Outils DevOps","Outils de virtualisation et de conteneurisation","Outils de gestion","Outils de test statique"],
a:1,e:"Les outils de virtualisation et de conteneurisation permettent de mettre à disposition des ressources virtualisées et des environnements isolés. Piège : les outils DevOps soutiennent le pipeline de livraison et CI/CD."},

{id:"H6-04",c:6,h:1,lo:"FL-6.1.1",
q:"Un outil génère des cas de test et des données de test à partir d'un modèle du système. À quelle catégorie appartient-il ?",
o:["Outils de conception et d'implémentation des tests","Outils d'exécution des tests et de couverture","Outils de collaboration","Outils de test non fonctionnel"],
a:0,e:"La génération de cas de test, de données et de procédures relève des outils de conception et d'implémentation. Les outils d'exécution et de couverture exécutent les tests automatisés et mesurent la couverture."}
);
