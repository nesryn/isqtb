// Chapitre 4 — Analyse et conception des tests (41 questions)
window.QUESTIONS = window.QUESTIONS || [];
var WF_TABLE = "<table class='qt'><tr><th>État de départ</th><th>Événement</th><th>État d'arrivée</th></tr><tr><td>Brouillon</td><td>soumettre</td><td>En revue</td></tr><tr><td>En revue</td><td>rejeter</td><td>Brouillon</td></tr><tr><td>En revue</td><td>approuver</td><td>Approuvé</td></tr><tr><td>Approuvé</td><td>modifier</td><td>Brouillon</td></tr><tr><td>Approuvé</td><td>publier</td><td>Publié (final)</td></tr><tr><td>Brouillon</td><td>supprimer</td><td>Supprimé (final)</td></tr></table>";
var DT_TABLE = "<table class='qt'><tr><th></th><th>R1</th><th>R2</th><th>R3</th><th>R4</th><th>R5</th></tr><tr><td>C1 : Client fidèle</td><td>O</td><td>O</td><td>O</td><td>N</td><td>N</td></tr><tr><td>C2 : Commande &gt; 50 €</td><td>O</td><td>N</td><td>N</td><td>–</td><td>–</td></tr><tr><td>C3 : Code promo valide</td><td>–</td><td>O</td><td>N</td><td>O</td><td>N</td></tr><tr><td>A1 : Remise</td><td>15 %</td><td>10 %</td><td>5 %</td><td>10 %</td><td>0 %</td></tr></table>";
window.QUESTIONS.push(
{id:"4-01",c:4,k:2,lo:"FL-4.1.1",
q:"Quelle affirmation caractérise les techniques de test boîte noire ?",
o:["Elles sont basées sur la structure interne de l'objet de test","Elles sont basées sur une analyse du comportement spécifié de l'objet de test, sans référence à sa structure interne, et les cas de test restent valables si l'implémentation change sans que le comportement change","Elles s'appuient principalement sur l'expérience des testeurs","Elles ne peuvent être utilisées qu'en test système"],
a:1,e:"Les techniques boîte noire (basées sur les spécifications) analysent le comportement spécifié ; les cas de test sont indépendants de l'implémentation du logiciel."},

{id:"4-02",c:4,k:2,lo:"FL-4.1.1",
q:"Quelle affirmation caractérise les techniques de test basées sur l'expérience ?",
o:["Elles utilisent les connaissances et l'expérience des testeurs pour concevoir et implémenter les cas de test, et peuvent détecter des défauts manqués par les autres techniques","Elles garantissent une couverture mesurable du code","Elles ne peuvent être employées que si les spécifications sont complètes","Elles dérivent les tests uniquement à partir du code source"],
a:0,e:"Les techniques basées sur l'expérience (estimation d'erreurs, test exploratoire, test basé sur des checklists) complètent les techniques boîte noire et boîte blanche ; leur efficacité dépend fortement des compétences du testeur."},

{id:"4-03",c:4,k:3,lo:"FL-4.2.1",
q:"Un champ « Âge » accepte des valeurs entières de 18 à 65 inclus. Toute autre valeur entière est rejetée. Quel est le nombre MINIMAL de cas de test pour atteindre 100 % de couverture des partitions d'équivalence (valides et invalides) ?",
o:["2","3","4","6"],
a:1,e:"Partitions : invalide (≤ 17), valide (18–65), invalide (≥ 66). Une valeur par partition suffit : 3 cas de test (ex. 10, 40, 70)."},

{id:"4-04",c:4,k:3,lo:"FL-4.2.1",
q:"Les frais de port dépendent du poids P (en kg, avec une décimale) : 0 < P ≤ 1 → 5 € ; 1 < P ≤ 5 → 10 € ; P > 5 → 20 €. Un poids ≤ 0 est invalide. Quel ensemble de valeurs couvre TOUTES les partitions d'équivalence avec le minimum de tests ?",
o:["0,5 ; 3,0 ; 7,0","−1,0 ; 0,5 ; 3,0 ; 7,0","0,0 ; 1,0 ; 5,0","−1,0 ; 1,0 ; 5,0 ; 5,1 ; 8,0"],
a:1,e:"Il y a 4 partitions : invalide (≤ 0), 5 € (0,1–1,0), 10 € (1,1–5,0), 20 € (≥ 5,1). L'ensemble −1,0 ; 0,5 ; 3,0 ; 7,0 en couvre une chacune avec 4 tests. L'ensemble −1,0 ; 1,0 ; 5,0 ; 5,1 ; 8,0 couvre aussi tout, mais avec 5 tests (deux dans la partition 20 €)."},

{id:"4-05",c:4,k:3,lo:"FL-4.2.1",
q:"Un formulaire comporte deux champs indépendants : « Mode de paiement » (Carte, PayPal, Virement) et « Type de client » (Standard, Premium). Toutes ces valeurs sont valides. Quel est le nombre MINIMAL de cas de test pour couvrir 100 % des partitions des deux champs (couverture « chaque choix ») ?",
o:["2","3","5","6"],
a:1,e:"Avec la couverture « chaque choix », chaque partition de chaque champ doit être couverte au moins une fois. Le maximum des nombres de partitions (3 et 2) donne 3 tests, ex. (Carte, Standard), (PayPal, Premium), (Virement, Standard). 6 correspondrait à toutes les combinaisons."},

{id:"4-06",c:4,k:3,lo:"FL-4.2.1",
q:"Un objet de test comporte 6 partitions d'équivalence identifiées. Les tests exécutés couvrent 4 de ces partitions. Quelle est la couverture des partitions d'équivalence ?",
o:["40 %","60 %","66,7 %","75 %"],
a:2,e:"Couverture EP = partitions couvertes / partitions identifiées = 4 / 6 ≈ 66,7 %."},

{id:"4-07",c:4,k:3,lo:"FL-4.2.1",
q:"Un champ « Quantité » accepte des entiers de 1 à 10. Les testeurs ont identifié les partitions : invalide (≤ 0), valide (1–10), invalide (≥ 11), ainsi qu'une partition invalide pour les valeurs non numériques. Quel ensemble de tests donne 100 % de couverture des partitions d'équivalence ?",
o:["0 ; 5 ; 11","−3 ; 4 ; 12 ; « abc »","1 ; 10 ; « abc »","0 ; 1 ; 10 ; 11"],
a:1,e:"Il faut couvrir les 4 partitions : ≤ 0 (−3), 1–10 (4), ≥ 11 (12) et non numérique (« abc »). Les autres ensembles oublient au moins une partition."},

{id:"4-08",c:4,k:3,lo:"FL-4.2.2",
q:"Un champ accepte des entiers de 10 à 50 inclus. Quel ensemble de valeurs atteint 100 % de couverture de l'analyse des valeurs limites à 2 valeurs ?",
o:["10 ; 50","9 ; 10 ; 50 ; 51","9 ; 10 ; 11 ; 49 ; 50 ; 51","10 ; 30 ; 50"],
a:1,e:"Avec la BVA à 2 valeurs, pour chaque valeur limite on teste la limite et sa plus proche voisine dans la partition adjacente : 9/10 et 50/51."},

{id:"4-09",c:4,k:3,lo:"FL-4.2.2",
q:"Un champ accepte des entiers de 10 à 50 inclus. Combien de valeurs de test faut-il pour couvrir les deux limites de la partition VALIDE (10 et 50) avec l'analyse des valeurs limites à 3 valeurs ?",
o:["4","5","6","8"],
a:2,e:"BVA à 3 valeurs : pour chaque limite, la limite et ses deux voisins. Limite 10 → 9, 10, 11 ; limite 50 → 49, 50, 51. Total : 6 valeurs distinctes. (Si l'on traitait aussi les limites 9 et 51 des partitions invalides, on ajouterait 8 et 52.)"},

{id:"4-10",c:4,k:3,lo:"FL-4.2.2",
q:"Un mot de passe doit contenir de 8 à 16 caractères. Les tests suivants ont été exécutés avec des longueurs de 8, 12 et 17 caractères. Quelle est la couverture des valeurs limites à 2 valeurs obtenue ?",
o:["25 %","50 %","75 %","100 %"],
a:1,e:"Les éléments de couverture (BVA 2 valeurs) sont 7, 8, 16 et 17. Les tests couvrent 8 et 17 (12 n'est pas une valeur limite) : 2/4 = 50 %."},

{id:"4-11",c:4,k:3,lo:"FL-4.2.2",
q:"Une boutique applique : montant de 0,00 € à 99,99 € → pas de remise ; de 100,00 € à 499,99 € → 5 % ; à partir de 500,00 € → 10 %. Les montants sont exprimés au centime. Quel ensemble de valeurs teste les limites de la partition « 5 % » avec la BVA à 2 valeurs ?",
o:["100,00 ; 499,99","99,99 ; 100,00 ; 499,99 ; 500,00","99,00 ; 100,00 ; 500,00 ; 501,00","100,00 ; 300,00 ; 499,99"],
a:1,e:"Les limites de la partition 5 % sont 100,00 et 499,99 ; leurs voisins les plus proches (au centime) dans les partitions adjacentes sont 99,99 et 500,00."},

{id:"4-12",c:4,k:3,lo:"FL-4.2.2",
q:"Un capteur déclenche une alarme lorsque la température (entier, en °C) est supérieure ou égale à 30. En dessous, aucune alarme. Quelles valeurs faut-il tester pour obtenir 100 % de couverture BVA à 3 valeurs de cette frontière ?",
o:["29 ; 30","28 ; 29 ; 30 ; 31","30 ; 31 ; 32","29 ; 30 ; 31"],
a:1,e:"Les deux valeurs limites sont 29 (max de « pas d'alarme ») et 30 (min de « alarme »). BVA 3 valeurs : 28, 29, 30 pour la limite 29 et 29, 30, 31 pour la limite 30 → ensemble {28, 29, 30, 31}."},

{id:"4-13",c:4,k:3,lo:"FL-4.2.2",
q:"Une note d'examen est un entier de 0 à 20. De 0 à 9 : « Échec » ; de 10 à 20 : « Réussite ». Les valeurs hors de 0–20 sont invalides. Quel est le nombre MINIMAL de tests pour 100 % de couverture BVA à 2 valeurs ?",
o:["4","5","6","8"],
a:2,e:"Valeurs limites : −1 (invalide), 0 et 9 (Échec), 10 et 20 (Réussite), 21 (invalide). Avec la BVA à 2 valeurs, ces 6 valeurs sont les éléments de couverture : 6 tests."},

{id:"4-14",c:4,k:3,lo:"FL-4.2.3",
q:"La livraison est gratuite si le client est membre OU si le montant de la commande dépasse 100 €. Selon une table de décision complète, quel est le résultat attendu pour un client NON membre avec une commande de 150 € ?",
o:["Livraison payante","Livraison gratuite","La combinaison est impossible","Le résultat n'est pas défini"],
a:1,e:"Règle (Membre = N, Montant > 100 = O) → l'une des conditions de la règle « OU » est vraie → livraison gratuite."},

{id:"4-15",c:4,k:3,lo:"FL-4.2.3",
q:"Une table de décision comporte trois conditions booléennes. Combien de colonnes (règles) contient la table complète, avant toute minimisation ?",
o:["3","6","8","9"],
a:2,e:"Le nombre de règles d'une table complète est le produit du nombre de valeurs de chaque condition : 2 × 2 × 2 = 8."},

{id:"4-16",c:4,k:3,lo:"FL-4.2.3",
q:"Une table de décision a trois conditions : C1 « âge < 18 » (O/N), C2 « âge ≥ 65 » (O/N), C3 « étudiant » (O/N). Combien de règles RÉALISABLES contient la table complète ?",
o:["4","6","7","8"],
a:1,e:"La table complète a 8 règles, mais C1 et C2 ne peuvent pas être vraies simultanément : les 2 règles avec C1 = O et C2 = O (C3 = O ou N) sont irréalisables. 8 − 2 = 6."},

{id:"4-17",c:4,k:3,lo:"FL-4.2.3",
q:"Soit la table de décision minimisée suivante (« – » = indifférent) :<table class='qt'><tr><th></th><th>R1</th><th>R2</th><th>R3</th><th>R4</th><th>R5</th></tr><tr><td>C1 : Client fidèle</td><td>O</td><td>O</td><td>O</td><td>N</td><td>N</td></tr><tr><td>C2 : Commande &gt; 50 €</td><td>O</td><td>N</td><td>N</td><td>–</td><td>–</td></tr><tr><td>C3 : Code promo valide</td><td>–</td><td>O</td><td>N</td><td>O</td><td>N</td></tr><tr><td>A1 : Remise</td><td>15 %</td><td>10 %</td><td>5 %</td><td>10 %</td><td>0 %</td></tr></table>Quel est le résultat attendu pour : client NON fidèle, commande de 80 €, code promo valide ?",
o:["0 %","5 %","10 %","15 %"],
a:2,e:"C1 = N et C3 = O → règle R4 (C2 indifférent) → remise de 10 %."},

{id:"4-18",c:4,k:3,lo:"FL-4.2.3",
q:"Soit la table de décision minimisée suivante (« – » = indifférent) :"+DT_TABLE+"Quel est le nombre MINIMAL de cas de test pour atteindre 100 % de couverture de la table de décision ?",
o:["3","5","8","12"],
a:1,e:"La couverture d'une table de décision se mesure par le nombre de colonnes (règles réalisables) exercées. Chaque règle nécessite au moins un test : 5 tests."},

{id:"4-19",c:4,k:2,lo:"FL-4.2.3",
q:"Quel est le principal point fort des tables de décision ?",
o:["Elles permettent de tester les temps de réponse","Elles fournissent une approche systématique pour identifier toutes les combinaisons de conditions, y compris celles qui pourraient être oubliées, et aident à trouver des lacunes ou contradictions dans les exigences","Elles réduisent toujours le nombre de tests à un seul","Elles s'appliquent uniquement aux tests boîte blanche"],
a:1,e:"Les tables de décision sont adaptées à la logique métier combinant des conditions ; elles aident à détecter des combinaisons oubliées et des contradictions dans les exigences. Leur faiblesse : le nombre de règles croît exponentiellement."},

{id:"4-20",c:4,k:3,lo:"FL-4.2.4",
q:"Un workflow documentaire comporte les transitions suivantes :"+WF_TABLE+"Chaque cas de test commence dans l'état Brouillon et se termine dans un état final. Quel est le nombre MINIMAL de cas de test pour atteindre 100 % de couverture des transitions valides ?",
o:["1","2","3","6"],
a:1,e:"Un seul test ne peut se terminer à la fois dans Publié et dans Supprimé. Test 1 : soumettre, rejeter, soumettre, approuver, modifier, soumettre, approuver, publier (5 transitions). Test 2 : supprimer. Minimum : 2."},

{id:"4-21",c:4,k:3,lo:"FL-4.2.4",
q:"Soit le workflow documentaire suivant :"+WF_TABLE+"Un seul test est exécuté : Brouillon –soumettre→ En revue –approuver→ Approuvé –publier→ Publié. Quelle couverture des transitions valides est atteinte ?",
o:["33 %","50 %","67 %","100 %"],
a:1,e:"Il y a 6 transitions valides ; le test en exerce 3 (soumettre, approuver, publier) : 3/6 = 50 %."},

{id:"4-22",c:4,k:3,lo:"FL-4.2.4",
q:"Soit le workflow documentaire suivant :"+WF_TABLE+"Lequel des cas de test suivants teste une transition INVALIDE ?",
o:["Dans l'état En revue, déclencher « rejeter »","Dans l'état Brouillon, déclencher « publier »","Dans l'état Approuvé, déclencher « modifier »","Dans l'état Brouillon, déclencher « supprimer »"],
a:1,e:"Aucune transition « publier » n'est définie depuis Brouillon : c'est une transition invalide. Les tests de transitions invalides vérifient que le système rejette correctement ces événements."},

{id:"4-23",c:4,k:3,lo:"FL-4.2.4",
q:"Soit le workflow documentaire suivant :"+WF_TABLE+"Quel est le nombre MINIMAL de cas de test (débutant dans Brouillon) pour atteindre 100 % de couverture de tous les états ?",
o:["1","2","3","5"],
a:1,e:"États : Brouillon, En revue, Approuvé, Publié, Supprimé. Test 1 : Brouillon → En revue → Approuvé → Publié (4 états). Supprimé est final et ne peut être atteint dans le même test : test 2 = Brouillon → Supprimé. Minimum : 2."},

{id:"4-24",c:4,k:2,lo:"FL-4.2.4",
q:"Quelle affirmation sur les critères de couverture du test de transition d'états est correcte ?",
o:["La couverture de tous les états garantit la couverture de toutes les transitions valides","La couverture de toutes les transitions valides garantit la couverture de tous les états","La couverture de toutes les transitions (valides et invalides) n'exige aucun test de transitions invalides","La couverture des états est plus forte que celle des transitions"],
a:1,e:"Couvrir toutes les transitions valides implique de visiter tous les états (atteignables). La réciproque est fausse. La couverture de toutes les transitions inclut aussi les transitions invalides et est la plus forte."},

{id:"4-25",c:4,k:2,lo:"FL-4.3.1",
q:"Voici un pseudo-code :<pre>lire(a)\nsi a &gt; 10 alors\n    afficher(\"grand\")\nfin si\nafficher(\"fin\")</pre>Un seul test est exécuté avec a = 15. Quelles couvertures sont atteintes ?",
o:["100 % des instructions et 100 % des branches","100 % des instructions et 50 % des branches","50 % des instructions et 50 % des branches","50 % des instructions et 100 % des branches"],
a:1,e:"Avec a = 15, toutes les instructions sont exécutées (100 % des instructions). La décision « a > 10 » a deux issues ; seule l'issue VRAI est exercée : 50 % de couverture des branches de décision."},

{id:"4-26",c:4,k:2,lo:"FL-4.3.2",
q:"Voici un pseudo-code :<pre>si a &gt; 0 alors\n    x = 1\nfin si\nsi b &gt; 0 alors\n    y = 1\nfin si</pre>Quel est le nombre minimal de tests pour atteindre 100 % de couverture des instructions, puis 100 % de couverture des branches ?",
o:["Instructions : 1 ; branches : 2","Instructions : 2 ; branches : 2","Instructions : 2 ; branches : 4","Instructions : 1 ; branches : 4"],
a:0,e:"Un test avec a > 0 et b > 0 exécute toutes les instructions. Pour les branches, il faut aussi les issues FAUX des deux décisions : un deuxième test avec a ≤ 0 et b ≤ 0 suffit. Donc 1 et 2."},

{id:"4-27",c:4,k:2,lo:"FL-4.3.2",
q:"Voici un pseudo-code :<pre>si x &gt; 0 alors\n    si y &gt; 0 alors\n        A\n    sinon\n        B\n    fin si\nsinon\n    C\nfin si</pre>Quel est le nombre minimal de tests pour atteindre 100 % de couverture des branches ?",
o:["2","3","4","6"],
a:1,e:"Trois chemins distincts sont nécessaires : (x > 0, y > 0) → A ; (x > 0, y ≤ 0) → B ; (x ≤ 0) → C. Ces 3 tests couvrent toutes les issues des deux décisions."},

{id:"4-28",c:4,k:2,lo:"FL-4.3.2",
q:"Un composant contient deux décisions, soit quatre issues de décision (branches conditionnelles). Les tests exécutés ont exercé trois de ces issues. Quelle est la couverture des branches conditionnelles ?",
o:["50 %","66 %","75 %","100 %"],
a:2,e:"Couverture = branches exercées / branches totales = 3/4 = 75 %."},

{id:"4-29",c:4,k:2,lo:"FL-4.3.2",
q:"Quelle affirmation sur les couvertures des instructions et des branches est correcte ?",
o:["100 % de couverture des instructions garantit 100 % de couverture des branches","100 % de couverture des branches garantit 100 % de couverture des instructions","Les deux couvertures sont toujours identiques","La couverture des branches ne s'applique qu'aux boucles"],
a:1,e:"La couverture des branches subsume celle des instructions : atteindre 100 % des branches implique 100 % des instructions, mais pas l'inverse (ex. un « si » sans « sinon »)."},

{id:"4-30",c:4,k:2,lo:"FL-4.3.3",
q:"Quelle est une limite importante des techniques de test boîte blanche ?",
o:["Elles ne peuvent pas mesurer de couverture","Elles ne peuvent pas détecter les défauts d'omission, c'est-à-dire des exigences non implémentées","Elles ne peuvent être utilisées qu'en test d'acceptation","Elles ne tiennent pas compte du code"],
a:1,e:"Le test boîte blanche se base sur ce qui est implémenté ; il ne peut donc pas révéler les fonctionnalités manquantes. Sa force : prendre en compte toute l'implémentation et être utile même si les spécifications sont vagues ou obsolètes."},

{id:"4-31",c:4,k:2,lo:"FL-4.4.1",
q:"Un testeur s'appuie sur des défaillances survenues dans des applications similaires et sur des erreurs typiques des développeurs (division par zéro, champ vide…) pour concevoir ses tests. Quelle technique utilise-t-il ?",
o:["Partitions d'équivalence","Estimation d'erreurs (error guessing)","Test de transition d'états","Test basé sur des checklists"],
a:1,e:"L'estimation d'erreurs anticipe les erreurs, défauts et défaillances à partir de l'expérience : fonctionnement passé de l'application, erreurs typiques des développeurs, défaillances d'applications similaires. Une approche méthodique est l'attaque de fautes."},

{id:"4-32",c:4,k:2,lo:"FL-4.4.2",
q:"Dans le test exploratoire basé sur des sessions, à quoi sert une charte de test ?",
o:["À définir les critères de sortie du projet","À fixer l'objectif de la session dans un temps limité, et guider le testeur","À lister tous les cas de test détaillés à exécuter","À documenter les défauts trouvés en production"],
a:1,e:"En test exploratoire basé sur des sessions, chaque session a une durée définie et une charte contenant les objectifs ; elle est suivie d'un débriefing entre testeur et parties prenantes."},

{id:"4-33",c:4,k:2,lo:"FL-4.4.2",
q:"Dans quelle situation le test exploratoire est-il particulièrement utile ?",
o:["Quand les spécifications sont détaillées et complètes, et que le temps est illimité","Quand les spécifications sont rares ou inadéquates, ou en cas de forte pression sur les délais","Uniquement pour le test de composant","Quand l'équipe ne dispose d'aucun testeur expérimenté"],
a:1,e:"Le test exploratoire est utile en cas de spécifications insuffisantes, de forte pression temporelle, ou pour compléter des techniques formelles. Son efficacité dépend de l'expérience et des compétences analytiques du testeur."},

{id:"4-34",c:4,k:2,lo:"FL-4.4.3",
q:"Quelle affirmation sur le test basé sur des checklists est correcte ?",
o:["Les éléments de la checklist doivent être formulés comme des questions vérifiables séparément et directement","Une checklist ne doit jamais être mise à jour","Les checklists remplacent toutes les autres techniques","Les éléments doivent être très généraux et vagues"],
a:0,e:"Les éléments de checklist sont souvent des questions, chacune vérifiable séparément et directement. Les checklists doivent être mises à jour régulièrement, à partir de l'analyse des défauts, et ne pas être trop longues."},

{id:"4-35",c:4,k:2,lo:"FL-4.4.3",
q:"Quel est un inconvénient possible du test basé sur des checklists de haut niveau ?",
o:["Une couverture totalement identique d'une exécution à l'autre","Une moindre répétabilité, car les testeurs peuvent interpréter les éléments différemment","L'impossibilité de les utiliser en test non fonctionnel","Ils ne peuvent pas être utilisés sans automatisation"],
a:1,e:"En l'absence de cas de test détaillés, les checklists apportent une certaine cohérence, mais les checklists de haut niveau conduisent à de la variabilité (moindre répétabilité, mais meilleure couverture potentielle)."},

{id:"4-36",c:4,k:2,lo:"FL-4.5.1",
q:"À quoi correspondent les « 3C » d'une user story ?",
o:["Code, Couverture, Contrôle","Carte, Conversation, Confirmation","Client, Contrat, Calendrier","Conception, Codage, Clôture"],
a:1,e:"Carte (support décrivant la story), Conversation (explication de l'usage du logiciel, documentée ou orale), Confirmation (critères d'acceptation)."},

{id:"4-37",c:4,k:2,lo:"FL-4.5.1",
q:"Selon le modèle INVEST, une bonne user story doit être :",
o:["Indépendante, Négociable, Valorisable, Estimable, Small (petite), Testable","Intégrée, Normalisée, Vérifiée, Exhaustive, Stable, Technique","Indépendante, Non modifiable, Validée, Exacte, Spécifique, Traçable","Itérative, Négociable, Visible, Exécutable, Simple, Testable"],
a:0,e:"INVEST : Independent, Negotiable, Valuable, Estimable, Small, Testable. Si les parties prenantes ne savent pas comment tester une story, c'est souvent qu'elle manque de clarté ou de valeur."},

{id:"4-38",c:4,k:2,lo:"FL-4.5.2",
q:"Quels sont les deux formats les plus courants de rédaction des critères d'acceptation ?",
o:["Orienté scénario (ex. Étant donné/Lorsque/Alors) et orienté règles (ex. liste à puces, tables d'entrées-sorties)","Orienté code et orienté base de données","Diagramme de Gantt et matrice RACI","Plan de test et rapport d'avancement"],
a:0,e:"Le syllabus cite le format orienté scénario (Given/When/Then du BDD) et le format orienté règles (liste de vérification à puces, tableau de correspondance entrées-sorties)."},

{id:"4-39",c:4,k:2,lo:"FL-4.5.2",
q:"Lequel des énoncés suivants N'EST PAS un objectif des critères d'acceptation ?",
o:["Définir la portée de la user story","Parvenir à un consensus entre les parties prenantes","Décrire les scénarios positifs et négatifs","Remplacer toute forme de test de régression"],
a:3,e:"Les critères d'acceptation servent à définir la portée, obtenir un consensus, décrire les scénarios positifs et négatifs, servir de base au test d'acceptation et permettre une planification et une estimation précises."},

{id:"4-40",c:4,k:3,lo:"FL-4.5.3",
q:"User story : « En tant que client, je veux appliquer un code promo à ma commande afin d'obtenir une réduction. » Critères d'acceptation : (1) un code valide applique 10 % de réduction ; (2) un code expiré affiche le message « Code expiré » sans réduction ; (3) un seul code par commande. Lequel des tests suivants est le plus approprié pour le critère (3), selon l'approche ATDD ?",
o:["Étant donné une commande de 100 €, lorsque j'applique le code valide PROMO10, alors le total est de 90 €","Étant donné une commande à laquelle le code PROMO10 a déjà été appliqué, lorsque j'applique un second code valide, alors le second code est refusé et la réduction reste de 10 %","Étant donné le code expiré OLD5, lorsque je l'applique, alors le message « Code expiré » s'affiche","Étant donné un panier vide, lorsque je clique sur Payer, alors une erreur s'affiche"],
a:1,e:"Le critère (3) porte sur l'interdiction de cumuler les codes : le test doit appliquer un deuxième code et vérifier qu'il est refusé. Le test « total de 90 € » vise le critère (1), celui du code expiré OLD5 le critère (2), et celui du panier vide est hors périmètre."},

{id:"4-41",c:4,k:2,lo:"FL-4.5.3",
q:"Dans l'approche ATDD, dans quel ordre les cas de test sont-ils généralement rédigés après l'atelier de spécification ?",
o:["D'abord les tests non fonctionnels, puis les tests fonctionnels","D'abord les tests positifs (comportement correct sans erreur), puis les tests négatifs, puis éventuellement les caractéristiques non fonctionnelles","Uniquement des tests négatifs","Les tests sont rédigés après l'implémentation par les développeurs"],
a:1,e:"En ATDD, après l'atelier de spécification, on écrit d'abord les tests positifs (flux nominal), puis les tests négatifs, puis les tests non fonctionnels le cas échéant. Les tests sont écrits avant l'implémentation, en langage compréhensible par les parties prenantes."}
);
