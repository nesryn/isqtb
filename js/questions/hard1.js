// Questions DIFFICILES / PIÈGES — chapitres 1 à 3 (h:1)
window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push(
// ---------- Chapitre 1 ----------
{id:"H1-01",c:1,h:1,lo:"FL-1.1.1",
q:"Quelle affirmation sur les objectifs des tests est CORRECTE ?",
o:["Les objectifs des tests sont identiques pour tous les projets et tous les niveaux de test","Les objectifs des tests peuvent varier selon le contexte : le produit testé, le niveau de test, les risques, le cycle de développement suivi et les facteurs liés au contexte métier","L'objectif principal du test d'acceptation est de trouver le plus grand nombre possible de défauts","L'objectif principal du test de composant est de valider que le système répond aux besoins des utilisateurs"],
a:1,e:"Le syllabus indique que les objectifs varient selon le contexte. Piège : le test d'acceptation vise surtout à valider et à donner confiance, pas à trouver un maximum de défauts ; la validation des besoins utilisateurs n'est pas l'objectif du test de composant."},

{id:"H1-02",c:1,h:1,lo:"FL-1.2.2",
q:"Comment les résultats des tests sont-ils utilisés par l'assurance qualité (AQ) et le contrôle qualité (CQ) ?",
o:["Uniquement par le CQ, pour corriger les défauts","Par le CQ pour corriger les défauts, et par l'AQ pour fournir un retour sur la qualité des processus de développement et de test","Uniquement par l'AQ, pour auditer les testeurs","Ni par l'AQ ni par le CQ, car les résultats de test ne servent qu'aux développeurs"],
a:1,e:"Les résultats de test servent aux deux : en CQ pour corriger les défauts, en AQ comme retour sur la performance des processus de développement et de test."},

{id:"H1-03",c:1,h:1,lo:"FL-1.5.2",
q:"Laquelle des affirmations suivantes sur l'approche « équipe entière » est VRAIE ?",
o:["Elle est appropriée dans tous les contextes, sans exception","Dans certains contextes, comme les applications critiques pour la sûreté, un niveau élevé d'indépendance du test peut être nécessaire, ce qui peut limiter cette approche","Elle exige que tous les membres de l'équipe aient exactement les mêmes compétences","Elle interdit aux testeurs de collaborer directement avec les représentants métier"],
a:1,e:"Le syllabus précise que l'approche équipe entière n'est pas toujours appropriée : un haut niveau d'indépendance peut être requis, par exemple pour les applications critiques pour la sûreté. Elle ne demande pas des compétences identiques."},

{id:"H1-04",c:1,h:1,lo:"FL-1.2.3",
q:"Un test échoue. Après analyse, on découvre que le résultat attendu écrit dans le cas de test était faux et que l'objet de test se comporte correctement. Comment qualifier cette situation ?",
o:["Une défaillance de l'objet de test","Un faux positif, causé par un défaut dans le testware","Un faux négatif, causé par un défaut dans le code","Une erreur d'environnement qui doit être ignorée"],
a:1,e:"Un faux positif : le test signale un problème qui n'existe pas dans l'objet de test. Le défaut se trouve dans le testware (le cas de test). Un faux négatif est un test qui ne détecte pas un défaut réellement présent."},

{id:"H1-05",c:1,h:1,lo:"FL-1.3.1",
q:"Quelle interprétation du principe « tester tôt économise du temps et de l'argent » est CORRECTE ?",
o:["Il faut exécuter les tests dynamiques avant d'écrire le code","Les défauts éliminés tôt ne provoquent pas de défauts dans les produits d'activité dérivés, ce qui réduit le coût de la qualité et le nombre de défaillances plus tard","Tester tôt permet de supprimer les tests de régression","Tester tôt garantit que le projet sera livré sans défauts"],
a:1,e:"Un défaut retiré tôt (par ex. dans les exigences) n'engendre pas de défauts en aval (conception, code). Piège : le test dynamique nécessite du code exécutable ; tester tôt passe surtout par le test statique et la conception précoce des tests."},

{id:"H1-06",c:1,h:1,lo:"FL-1.3.1",
q:"Comment le principe « les défauts se regroupent » est-il exploité correctement dans la pratique ?",
o:["En arrêtant de tester les modules où aucun défaut n'a encore été trouvé","Comme donnée d'entrée du test basé sur les risques, en concentrant l'effort sur les zones où les défauts sont prédits ou observés","En répartissant l'effort de test de manière strictement égale entre tous les modules","En considérant qu'un module ayant beaucoup de défauts est prêt pour la production"],
a:1,e:"Les regroupements de défauts prédits et observés sont une donnée importante pour le test basé sur les risques. Piège : cela ne justifie pas d'arrêter de tester les autres zones."},

{id:"H1-07",c:1,h:1,lo:"FL-1.4.1",
q:"Quelle affirmation sur le processus de test est CORRECTE ?",
o:["Les activités de test doivent toujours être réalisées de manière strictement séquentielle","En test exploratoire, l'analyse, la conception, l'implémentation et l'exécution des tests peuvent avoir lieu simultanément","La planification des tests n'a lieu qu'une seule fois, au début du projet","La clôture des tests a lieu uniquement à la fin du projet"],
a:1,e:"Les activités sont souvent itératives ou parallèles. En test exploratoire, elles peuvent se faire en même temps. La clôture a lieu aux jalons (fin d'itération, release, projet terminé)."},

{id:"H1-08",c:1,h:1,lo:"FL-1.4.1",
q:"Laquelle des tâches suivantes fait partie de la CONCEPTION des tests, et non de l'ANALYSE des tests ?",
o:["Identifier les éléments de couverture","Identifier les caractéristiques testables","Évaluer la testabilité de la base de test","Définir et prioriser les conditions de test"],
a:0,e:"L'identification des éléments de couverture (et l'élaboration des cas de test) relève de la conception. Les trois autres tâches relèvent de l'analyse (« quoi tester »)."},

{id:"H1-09",c:1,h:1,lo:"FL-1.4.2",
q:"Lesquels des éléments suivants sont des facteurs contextuels qui influencent le test ? (Sélectionnez DEUX réponses)",
o:["Les contraintes de budget et de délai du projet","Le domaine métier de l'objet de test","Le nombre de défauts que le client souhaite voir trouvés, fixé à l'avance","Le principe selon lequel le test exhaustif est possible pour les petits projets","L'obligation pour les testeurs de corriger eux-mêmes les défauts"],
a:[0,1],e:"Facteurs contextuels : parties prenantes, membres de l'équipe, domaine métier, facteurs techniques, contraintes projet (budget, délai, ressources), facteurs organisationnels, cycle de vie, outils. Les autres propositions sont fausses."},

{id:"H1-10",c:1,h:1,lo:"FL-1.4.4",
q:"Quelle forme de traçabilité aide à évaluer le niveau de risque RÉSIDUEL d'un objet de test ?",
o:["La traçabilité entre les cas de test et le code source","La traçabilité entre les résultats de test et les risques","La traçabilité entre les rapports de défaut et les développeurs","La traçabilité entre les outils de test et les licences"],
a:1,e:"Selon le syllabus, tracer les cas de test vers les exigences vérifie la couverture, et tracer les résultats de test vers les risques permet d'évaluer le niveau de risque résiduel."},

{id:"H1-11",c:1,h:1,lo:"FL-1.5.3",
q:"Laquelle des affirmations suivantes sur l'indépendance du test est VRAIE ?",
o:["Les développeurs ne doivent jamais tester leur propre code","Un niveau élevé d'indépendance supprime la nécessité des tests réalisés par les développeurs","Les développeurs peuvent trouver efficacement de nombreux défauts dans leur propre code, mais leur familiarité avec ce code peut les empêcher d'en voir certains","L'indépendance garantit que davantage de défauts seront trouvés"],
a:2,e:"L'indépendance n'est pas un remplacement de la familiarité : les auteurs trouvent efficacement de nombreux défauts. Les testeurs indépendants apportent des perspectives différentes, sans garantie de résultat."},

{id:"H1-12",c:1,h:1,lo:"FL-1.1.2",
q:"Lorsqu'un défaut est identifié par un test STATIQUE, en quoi le débogage diffère-t-il de celui qui suit un test dynamique ?",
o:["Il faut d'abord reproduire la défaillance, comme pour le test dynamique","Le débogage consiste à supprimer le défaut : la reproduction et le diagnostic ne sont pas nécessaires, car le test statique trouve directement les défauts et ne provoque pas de défaillances","Le test statique ne peut pas identifier de défauts","Aucun débogage n'est nécessaire"],
a:1,e:"Le test statique trouve directement des défauts sans provoquer de défaillance : le débogage se limite alors à supprimer le défaut."},

// ---------- Chapitre 2 ----------
{id:"H2-01",c:2,h:1,lo:"FL-2.1.3",
q:"Dans quelle approche les tests sont-ils dérivés des critères d'acceptation dans le cadre du processus de conception du système, avant le développement de la partie concernée ?",
o:["TDD","ATDD","BDD","Test basé sur des checklists"],
a:1,e:"En ATDD, les tests sont dérivés des critères d'acceptation et écrits avant le développement de la partie de l'application concernée. Le BDD exprime le comportement en Étant donné/Lorsque/Alors ; le TDD guide le codage par des tests de composant."},

{id:"H2-02",c:2,h:1,lo:"FL-2.1.2",
q:"Laquelle des propositions suivantes N'EST PAS une bonne pratique de test applicable à tous les cycles de vie ?",
o:["Pour chaque activité de développement, il existe une activité de test correspondante","Chaque niveau de test a des objectifs de test spécifiques","L'analyse et la conception des tests d'un niveau commencent pendant la phase de test de ce niveau, une fois le code disponible","Les testeurs participent aux revues des produits d'activité dès que des brouillons sont disponibles"],
a:2,e:"La bonne pratique est inverse : l'analyse et la conception des tests d'un niveau commencent pendant la phase de développement correspondante, pour appliquer le principe du test précoce."},

{id:"H2-03",c:2,h:1,lo:"FL-2.1.3",
q:"Qu'ont en commun TDD, ATDD et BDD ?",
o:["Ils utilisent tous le format Étant donné/Lorsque/Alors","Les tests sont définis avant l'écriture du code, ce qui met en œuvre le principe du test précoce (shift left)","Ils exigent tous que les tests d'acceptation soient réalisés par le client","Ce sont des techniques de revue statique"],
a:1,e:"Ces trois approches « test first » définissent les tests avant le code et appliquent le shift left ; les tests peuvent ensuite être conservés comme tests automatisés. Seul le BDD utilise typiquement Étant donné/Lorsque/Alors."},

{id:"H2-04",c:2,h:1,lo:"FL-2.2.2",
q:"Laquelle des affirmations suivantes sur les niveaux et les types de test est VRAIE ?",
o:["Le test non fonctionnel ne peut être réalisé qu'au niveau du test système","Le test boîte blanche ne peut être réalisé qu'au niveau du test de composant","Il est possible de réaliser n'importe quel type de test à n'importe quel niveau de test","Le test fonctionnel ne peut être réalisé qu'au niveau du test d'acceptation"],
a:2,e:"Le syllabus précise que tous les types de test peuvent être appliqués à tous les niveaux, même si l'accent varie selon le niveau."},

{id:"H2-05",c:2,h:1,lo:"FL-2.2.3",
q:"Après la correction d'un défaut, l'équipe réexécute uniquement le cas de test qui avait échoué ; il passe. Quel risque n'est PAS couvert ?",
o:["Le risque que le défaut d'origine ne soit pas corrigé","Le risque que la correction ait provoqué des effets de bord indésirables dans d'autres parties du système","Le risque que le cas de test ne soit pas documenté","Aucun risque : le test de confirmation suffit toujours"],
a:1,e:"Le test de confirmation vérifie la correction. Seul le test de régression permet de détecter les effets indésirables du changement ailleurs dans le système."},

{id:"H2-06",c:2,h:1,lo:"FL-2.2.1",
q:"Une équipe vérifie la conformité d'un système aux réglementations gouvernementales, légales ou de sûreté applicables. De quelle forme de test d'acceptation s'agit-il ?",
o:["Test d'acceptation contractuelle","Test d'acceptation réglementaire","Test d'acceptation opérationnelle","Test d'acceptation utilisateur"],
a:1,e:"Le test d'acceptation réglementaire vérifie la conformité aux réglementations. Piège : le test contractuel vérifie les critères d'acceptation définis dans un contrat, même si un contrat peut citer des réglementations."},

{id:"H2-07",c:2,h:1,lo:"FL-2.3.1",
q:"Lequel des événements suivants N'EST PAS un déclencheur du test de maintenance ?",
o:["Un correctif d'urgence (hotfix) déployé en production","La mise à niveau du système d'exploitation de la plateforme de production","La rédaction des exigences initiales d'un nouveau système qui n'est pas encore développé","Le retrait d'une application nécessitant l'archivage des données"],
a:2,e:"Le test de maintenance concerne un système déjà en exploitation : modifications, mises à niveau ou migrations de l'environnement, retrait. Un nouveau système non développé n'en relève pas."},

{id:"H2-08",c:2,h:1,lo:"FL-2.1.5",
q:"Laquelle des pratiques suivantes N'EST PAS un exemple d'approche « shift left » ?",
o:["Écrire les cas de test avant le code et exécuter le code dans un harnais de test pendant son implémentation","Réaliser une analyse statique du code avant le test dynamique","Commencer le test non fonctionnel dès le niveau du test de composant","Exécuter les tests de performance uniquement en pré-production, après la fin du test système"],
a:3,e:"Repousser le test de performance à la fin est l'inverse du shift left. Le syllabus cite notamment le test non fonctionnel dès le niveau composant comme pratique shift left."},

{id:"H2-09",c:2,h:1,lo:"FL-2.2.2",
q:"Laquelle des affirmations suivantes est VRAIE ?",
o:["Le test fonctionnel est toujours un test boîte noire","Les techniques boîte noire peuvent servir à la fois au test fonctionnel et au test non fonctionnel","Le test boîte blanche ne peut couvrir que des caractéristiques non fonctionnelles","Le test non fonctionnel ne doit jamais commencer avant la fin du test fonctionnel"],
a:1,e:"Les types (fonctionnel/non fonctionnel) et les approches (boîte noire/boîte blanche) sont indépendants. Le syllabus recommande même de commencer le test non fonctionnel tôt."},

// ---------- Chapitre 3 ----------
{id:"H3-01",c:3,h:1,lo:"FL-3.2.3",
q:"Dans une revue, quel rôle décide de ce qui doit être revu et fournit les ressources, comme le personnel et le temps ?",
o:["Le responsable de la revue","Le manager","Le modérateur","L'auteur"],
a:1,e:"Le manager décide de ce qui est revu et fournit les ressources. Piège : le responsable de la revue a la responsabilité globale, décide qui participe et organise où et quand la revue a lieu."},

{id:"H3-02",c:3,h:1,lo:"FL-3.2.5",
q:"Lequel des éléments suivants N'EST PAS un facteur de succès des revues ?",
o:["Prévoir un temps de préparation suffisant pour les participants","Revoir un grand produit d'activité en une seule session pour conserver une vision d'ensemble","Bénéficier du soutien du management","Intégrer les revues à la culture de l'organisation pour favoriser l'apprentissage et l'amélioration des processus"],
a:1,e:"Le syllabus recommande de revoir de petits morceaux, pour que les relecteurs ne perdent pas leur concentration. Les trois autres propositions sont des facteurs de succès."},

{id:"H3-03",c:3,h:1,lo:"FL-3.1.1",
q:"Lesquels des éléments suivants peuvent faire l'objet d'un test statique ? (Sélectionnez DEUX réponses)",
o:["Un contrat","Un modèle de conception, comme un diagramme d'activités","Le temps de réponse du serveur en production","La consommation mémoire d'une application en cours d'exécution","Le comportement du système sous une charge de 1 000 utilisateurs"],
a:[0,1],e:"Tout produit d'activité lisible et compréhensible (spécifications, code, plans, contrats, modèles…) peut être examiné. Les temps de réponse, la consommation mémoire et le comportement sous charge exigent une exécution (test dynamique)."},

{id:"H3-04",c:3,h:1,lo:"FL-3.1.3",
q:"Lequel des défauts suivants est le PLUS susceptible d'être trouvé par une revue des exigences plutôt que par du test dynamique ?",
o:["Une fuite mémoire après plusieurs heures d'exécution","Deux exigences qui se contredisent","Un temps de réponse trop long sous charge","Un plantage dû à un pilote de carte graphique"],
a:1,e:"Les incohérences, ambiguïtés, contradictions et omissions dans les exigences sont typiquement détectées plus facilement et à moindre coût par le test statique."},

{id:"H3-05",c:3,h:1,lo:"FL-3.2.4",
q:"Laquelle des affirmations suivantes sur l'inspection est VRAIE ?",
o:["L'auteur dirige généralement la réunion d'inspection","L'auteur ne peut pas jouer le rôle de responsable de la revue ni de scribe","Aucune métrique n'est collectée lors d'une inspection","L'inspection ne nécessite pas de revue individuelle"],
a:1,e:"L'inspection est le type de revue le plus formel : processus générique complet, métriques collectées, et l'auteur ne peut être ni responsable de la revue ni scribe. C'est la relecture (walkthrough) qui est menée par l'auteur."},

{id:"H3-06",c:3,h:1,lo:"FL-3.2.2",
q:"Pendant quelle activité du processus de revue définit-on la portée de la revue, son objectif, le produit d'activité à revoir, les caractéristiques de qualité à évaluer et les critères de sortie ?",
o:["Lancement de la revue","Planification","Revue individuelle","Communication et analyse"],
a:1,e:"Tout cela est défini pendant la planification. Piège : le lancement vise à s'assurer que chacun est prêt, a accès au produit et comprend son rôle."}
);
