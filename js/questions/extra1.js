// Questions supplémentaires — chapitres 1 à 3 (série X)
window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push(
// ---------- Chapitre 1 ----------
{id:"X1-01",c:1,lo:"FL-1.4.3",
q:"Lequel des produits d'activités suivants est typiquement produit pendant l'IMPLÉMENTATION des tests ?",
o:["Des conditions de test priorisées","Des cas de test de haut niveau et des éléments de couverture","Des procédures de test, des scripts de test automatisés, des suites de test et un calendrier d'exécution","Un rapport de clôture des tests et les leçons apprises"],
a:2,e:"L'implémentation produit le testware nécessaire à l'exécution : procédures, scripts automatisés, suites de test, données de test, calendrier d'exécution et éléments d'environnement. Les conditions viennent de l'analyse, les cas de test de la conception, le rapport de clôture de la clôture."},

{id:"X1-02",c:1,lo:"FL-1.4.3",
q:"Quel testware est typiquement produit pendant la CLÔTURE des tests ?",
o:["Des journaux de test","Un rapport de clôture des tests, des actions d'amélioration pour les projets ou itérations suivants et des demandes de changement","Des conditions de test","Des données de test et des environnements de test"],
a:1,e:"La clôture produit le rapport de clôture, les actions d'amélioration, les leçons apprises documentées et des demandes de changement (par ex. sous forme d'éléments de backlog)."},

{id:"X1-03",c:1,h:1,lo:"FL-1.2.1",
q:"Pourquoi le syllabus considère-t-il que les testeurs représentent indirectement les utilisateurs dans un projet ?",
o:["Parce que les testeurs sont toujours d'anciens utilisateurs du système","Parce qu'ils veillent à ce que leur compréhension des besoins des utilisateurs soit prise en compte tout au long du cycle de développement, l'implication d'utilisateurs représentatifs n'étant pas toujours possible","Parce que les testeurs remplacent le test d'acceptation utilisateur","Parce que les utilisateurs ne doivent jamais participer au projet"],
a:1,e:"Les testeurs apportent un moyen indirect de représenter les utilisateurs, car impliquer des utilisateurs représentatifs coûte cher et n'est pas toujours possible."},

{id:"X1-04",c:1,lo:"FL-1.3.1",
q:"Après trois mois de test sans trouver un seul défaut, un manager déclare : « Le logiciel est donc exempt de défauts. » Quel principe contredit cette conclusion ?",
o:["Le test montre la présence de défauts, pas leur absence","Les défauts se regroupent","Le test dépend du contexte","Tester tôt économise du temps et de l'argent"],
a:0,e:"Le test peut montrer que des défauts sont présents, mais ne peut pas prouver qu'il n'y en a pas : il réduit seulement la probabilité de défauts non découverts."},

{id:"X1-05",c:1,lo:"FL-1.5.1",
q:"Laquelle des propositions suivantes N'EST PAS une compétence générique importante pour un testeur selon le syllabus ?",
o:["Des connaissances en test, pour appliquer efficacement les techniques de test","La rigueur, la curiosité, l'attention aux détails et une approche méthodique","De bonnes compétences en communication et l'esprit d'équipe","La capacité à corriger soi-même les défauts dans le code de production"],
a:3,e:"Le syllabus cite les connaissances en test, la rigueur et la curiosité, la communication et l'écoute, la pensée analytique et créative, les connaissances techniques et la connaissance du domaine. Corriger les défauts relève du débogage par les développeurs."},

{id:"X1-06",c:1,lo:"FL-1.5.1",
q:"Quel biais cognitif peut rendre difficile pour un développeur d'accepter que son code contient des défauts ?",
o:["L'effet de halo","Le biais de confirmation","Le biais du survivant","L'effet de récence"],
a:1,e:"Le syllabus mentionne le biais de confirmation, qui peut rendre difficile l'acceptation d'informations en désaccord avec les croyances actuelles. Les testeurs doivent donc communiquer les défauts de manière constructive."},

{id:"X1-07",c:1,lo:"FL-1.1.2",
q:"Après qu'un test dynamique a déclenché une défaillance, quelle est la séquence typique du débogage ?",
o:["Corriger le code, puis reproduire la défaillance, puis diagnostiquer","Reproduire la défaillance, diagnostiquer (trouver la cause racine), puis corriger la cause","Écrire un rapport de clôture, puis corriger le code","Diagnostiquer, puis exécuter le test de régression, puis reproduire la défaillance"],
a:1,e:"Le débogage comprend la reproduction de la défaillance, le diagnostic (trouver la cause) et la correction. Un test de confirmation puis un test de régression suivent ensuite."},

{id:"X1-08",c:1,h:1,lo:"FL-1.2.3",
q:"Lesquelles des affirmations suivantes sont VRAIES ? (Sélectionnez DEUX réponses)",
o:["Une erreur humaine peut produire un défaut, qui peut à son tour provoquer une défaillance","Une défaillance peut survenir sans défaut dans le code, par exemple à cause de conditions environnementales","Toute erreur humaine produit nécessairement un défaut","Un défaut dans le code provoque toujours une défaillance lors de chaque exécution","Une défaillance est une action humaine qui produit un résultat incorrect"],
a:[0,1],e:"La chaîne erreur → défaut → défaillance est possible mais pas systématique : toutes les erreurs ne produisent pas de défaut, tous les défauts ne provoquent pas de défaillance, et l'environnement peut aussi provoquer des défaillances. Une erreur est une action humaine, une défaillance un écart observable."},

{id:"X1-09",c:1,h:1,lo:"FL-1.4.1",
q:"Laquelle des tâches suivantes fait partie de la PLANIFICATION des tests ?",
o:["Définir les objectifs de test, puis choisir une approche qui permet de les atteindre en respectant les contraintes du contexte","Vérifier régulièrement l'avancement par rapport au plan","Identifier les caractéristiques testables dans la base de test","Concevoir les données de test"],
a:0,e:"La planification consiste à définir les objectifs de test et l'approche pour les atteindre dans les contraintes du contexte. Le suivi de l'avancement relève du pilotage, les caractéristiques testables de l'analyse, les données de test de la conception."},

{id:"X1-10",c:1,lo:"FL-1.4.4",
q:"Lequel des énoncés suivants N'EST PAS un bénéfice d'une bonne traçabilité ?",
o:["Évaluer la couverture des tests","Déterminer l'impact des changements","Faciliter les audits de test","Garantir que le code ne contient aucun défaut"],
a:3,e:"La traçabilité aide à évaluer la couverture, à analyser l'impact des changements, à faciliter les audits, à satisfaire des critères de gouvernance et à rendre les rapports plus compréhensibles. Rien ne garantit l'absence de défauts."},

// ---------- Chapitre 2 ----------
{id:"X2-01",c:2,h:1,lo:"FL-2.1.1",
q:"Lequel des effets suivants est typique d'un développement Agile sur le test ?",
o:["Une documentation de test très détaillée, rédigée avant tout développement","Une documentation légère et une automatisation poussée des tests, pour faciliter le test de régression face à des changements fréquents","L'interdiction du test manuel","L'absence totale de planification des tests"],
a:1,e:"En Agile, on s'attend à des changements tout au long du projet : on privilégie une documentation légère et une automatisation étendue des tests de régression. Le test manuel utilise souvent des techniques basées sur l'expérience."},

{id:"X2-02",c:2,h:1,lo:"FL-2.1.4",
q:"Dans un contexte DevOps avec une forte automatisation, quelle affirmation est VRAIE ?",
o:["Le test manuel n'est plus du tout nécessaire","Le test manuel reste nécessaire, notamment pour évaluer le système du point de vue de l'utilisateur","Les tests automatisés suffisent à garantir l'absence de défauts","Les testeurs ne participent plus au projet"],
a:1,e:"Le syllabus précise que des tests manuels seront toujours nécessaires, en particulier du point de vue de l'utilisateur, même avec un pipeline DevOps très automatisé."},

{id:"X2-03",c:2,h:1,lo:"FL-2.1.6",
q:"Où les résultats d'une rétrospective sont-ils généralement consignés ?",
o:["Dans le plan de test initial","Dans le rapport de clôture des tests","Dans le code source","Dans les rapports de défauts"],
a:1,e:"Les résultats des rétrospectives sont généralement consignés et font normalement partie du rapport de clôture des tests."},

{id:"X2-04",c:2,lo:"FL-2.2.1",
q:"Laquelle des affirmations suivantes sur le test de composant est VRAIE ?",
o:["Il est généralement réalisé par une équipe de test indépendante dans un environnement de production","Il nécessite souvent un support spécifique, comme des harnais de test ou des frameworks de test unitaire, et est généralement réalisé par les développeurs","Il porte sur les interfaces avec des systèmes externes","Il vise à démontrer que le système est prêt à être déployé"],
a:1,e:"Le test de composant (test unitaire) teste les composants isolément ; il est généralement réalisé par les développeurs dans leur environnement, avec des harnais ou des frameworks de test unitaire."},

{id:"X2-05",c:2,lo:"FL-2.2.1",
q:"De quoi le test d'intégration de systèmes a-t-il particulièrement besoin ?",
o:["D'aucun environnement particulier","D'environnements de test appropriés, de préférence semblables à l'environnement opérationnel","Uniquement de l'accès au code source","Uniquement de bouchons (stubs) pour tous les composants internes"],
a:1,e:"Le test d'intégration de systèmes porte sur les interfaces avec d'autres systèmes et services externes ; il nécessite des environnements proches de l'environnement opérationnel."},

{id:"X2-06",c:2,lo:"FL-2.2.1",
q:"Quel est l'objectif principal du test d'acceptation ?",
o:["Trouver le plus grand nombre possible de défauts dans les composants","Valider et démontrer que le système est prêt à être déployé, c'est-à-dire qu'il répond aux besoins métier de l'utilisateur","Mesurer la couverture des branches","Vérifier les interfaces entre composants"],
a:1,e:"Le test d'acceptation vise la validation et la démonstration de l'aptitude au déploiement. Idéalement, il est réalisé par les utilisateurs visés."},

{id:"X2-07",c:2,h:1,lo:"FL-2.2.2",
q:"Pourquoi est-il recommandé de commencer le test non fonctionnel tôt dans le cycle de vie ?",
o:["Parce que les défauts non fonctionnels découverts tard peuvent menacer gravement le succès du projet","Parce que le test non fonctionnel ne peut être fait qu'en test de composant","Parce que le test fonctionnel devient inutile ensuite","Parce que les caractéristiques non fonctionnelles ne changent jamais"],
a:0,e:"La découverte tardive de défauts non fonctionnels peut menacer le projet. De plus, certains tests non fonctionnels exigent des environnements très spécifiques (par ex. un laboratoire d'utilisabilité), qu'il faut prévoir."},

{id:"X2-08",c:2,h:1,lo:"FL-2.2.3",
q:"Un défaut critique du module de facturation est corrigé juste avant une livraison. Quelle combinaison de tests est la PLUS appropriée ?",
o:["Uniquement un test de confirmation du défaut corrigé","Uniquement un test de régression complet, sans réexécuter le test qui avait échoué","Un test de confirmation du défaut, puis un test de régression ciblé sur la facturation et les modules qui en dépendent, guidé par une analyse d'impact","Aucun test, car la correction a été revue"],
a:2,e:"On confirme d'abord la correction, puis on vérifie l'absence d'effets de bord. L'analyse d'impact aide à cibler la régression sur les zones touchées."},

{id:"X2-09",c:2,lo:"FL-2.3.1",
q:"Qu'est-ce que l'analyse d'impact dans le contexte de la maintenance ?",
o:["L'évaluation de la performance de l'équipe de maintenance","L'évaluation des conséquences d'une modification sur les autres parties du système, qui peut aider à décider si la modification doit être faite","Le calcul du nombre de défauts corrigés","La mesure du temps de réponse après une mise à jour"],
a:1,e:"L'analyse d'impact peut être réalisée avant une modification pour aider à décider si elle doit être faite, en fonction de ses conséquences possibles sur d'autres zones du système."},

{id:"X2-10",c:2,lo:"FL-2.1.3",
q:"Quelle est la séquence de travail typique en développement piloté par les tests (TDD) ?",
o:["Écrire le code, puis les tests, puis refactoriser","Écrire un test qui échoue, écrire le code pour le faire passer, puis refactoriser le code et les tests","Écrire les critères d'acceptation, puis un scénario Étant donné/Lorsque/Alors","Refactoriser, puis écrire le code, puis écrire les tests"],
a:1,e:"En TDD, le codage est guidé par des tests de composant écrits en premier : test qui échoue, code minimal pour le faire passer, puis refactorisation."},

// ---------- Chapitre 3 ----------
{id:"X3-01",c:3,lo:"FL-3.1.1",
q:"Lequel des éléments suivants N'EST PAS évaluable par l'analyse statique ?",
o:["La maintenabilité du code","Certaines vulnérabilités de sécurité","Le respect des normes de codage","Le temps de réponse du système sous charge"],
a:3,e:"L'analyse statique s'effectue sans exécution : elle peut évaluer la maintenabilité, la sécurité et le respect des normes. Le temps de réponse sous charge nécessite une exécution (test dynamique)."},

{id:"X3-02",c:3,lo:"FL-3.1.2",
q:"Lequel des bénéfices suivants est propre au test statique et n'est PAS offert par le test dynamique ?",
o:["Il peut être appliqué à des produits d'activités non exécutables, comme des exigences ou des user stories","Il permet de mesurer les performances réelles du système","Il permet d'observer le comportement du système en exploitation","Il garantit l'absence de défaillances en production"],
a:0,e:"Le test statique peut s'appliquer à des produits non exécutables (exigences, conception, plans…), ce que le test dynamique ne peut pas faire."},

{id:"X3-03",c:3,lo:"FL-3.1.2",
q:"Comment les revues améliorent-elles la communication dans un projet ?",
o:["En remplaçant toutes les réunions du projet","En créant une compréhension partagée entre les parties prenantes impliquées","En évitant toute discussion entre développeurs et testeurs","En limitant le nombre de parties prenantes"],
a:1,e:"Le test statique, et en particulier les revues, crée une compréhension partagée entre les participants et améliore la communication."},

{id:"X3-04",c:3,lo:"FL-3.2.1",
q:"Quel risque survient lorsque les parties prenantes ne donnent pas de retours fréquents pendant le développement ?",
o:["Le produit risque de ne pas correspondre à leur vision initiale ou actuelle, avec des retouches coûteuses, des délais manqués et des reproches","Le nombre de tests de régression diminue","Le produit sera forcément livré plus tôt","Le test statique devient impossible"],
a:0,e:"Sans feedback fréquent, le produit développé peut s'éloigner de ce que veulent les parties prenantes, entraînant retouches, retards et perte de confiance."},

{id:"X3-05",c:3,lo:"FL-3.2.2",
q:"Pendant quelle activité du processus de revue s'assure-t-on que chaque participant a accès au produit d'activité, comprend son rôle et dispose de ce dont il a besoin ?",
o:["Planification","Lancement de la revue","Revue individuelle","Correction et rapport"],
a:1,e:"Le lancement de la revue vise à préparer les participants : accès au produit, compréhension des rôles et responsabilités, et tout ce qui est nécessaire pour la revue."},

{id:"X3-06",c:3,lo:"FL-3.2.2",
q:"Quelle activité du processus de revue comprend la création de rapports de défauts pour les anomalies, afin que les actions correctives soient suivies, et l'acceptation du produit une fois les critères de sortie atteints ?",
o:["Communication et analyse","Correction et rapport","Lancement de la revue","Planification"],
a:1,e:"Pendant « correction et rapport », un rapport de défaut est créé pour chaque défaut afin de suivre les actions correctives ; une fois les critères de sortie atteints, le produit peut être accepté et les résultats de la revue sont communiqués."},

{id:"X3-07",c:3,lo:"FL-3.2.3",
q:"Quel rôle de revue consigne les informations de revue, comme les décisions et les nouvelles anomalies trouvées pendant la réunion ?",
o:["Le scribe (ou enregistreur)","Le modérateur","Le manager","L'auteur"],
a:0,e:"Le scribe rassemble les anomalies des relecteurs et consigne les informations de revue, comme les décisions et les nouvelles anomalies trouvées pendant la réunion."},

{id:"X3-08",c:3,lo:"FL-3.2.4",
q:"Quelle affirmation sur la revue informelle est VRAIE ?",
o:["Elle suit un processus défini et produit obligatoirement un rapport formel","Elle ne suit pas de processus défini et ne nécessite pas de résultat documenté formel ; son objectif principal est de détecter des anomalies","Elle est toujours dirigée par un modérateur formé","Elle exige la collecte de métriques"],
a:1,e:"La revue informelle ne suit pas de processus défini et ne requiert pas de résultat formel documenté. Son objectif principal est de détecter des anomalies."},

{id:"X3-09",c:3,h:1,lo:"FL-3.2.4",
q:"Lesquelles des affirmations suivantes sur les types de revue sont VRAIES ? (Sélectionnez DEUX réponses)",
o:["Un même produit d'activité peut faire l'objet de plusieurs types de revue","Le choix du type de revue dépend notamment des besoins du projet, des ressources disponibles, du type de produit et des risques","L'inspection est toujours le type de revue le plus approprié","Une revue technique est toujours dirigée par l'auteur","Une relecture (walkthrough) ne peut pas détecter d'anomalies"],
a:[0,1],e:"Le type de revue se choisit selon le contexte, et un même produit peut être revu de plusieurs façons (par ex. revue informelle puis revue technique). La revue technique est dirigée par un modérateur, et la relecture peut détecter des anomalies."},

{id:"X3-10",c:3,lo:"FL-3.2.5",
q:"Une organisation veut rendre ses revues plus efficaces. Laquelle des pratiques suivantes est un facteur de succès des revues ?",
o:["Fournir un retour adéquat aux auteurs, pour qu'ils puissent améliorer le produit et leurs activités","Éviter de former les participants pour gagner du temps","Utiliser les résultats de la revue pour classer les développeurs","Limiter le temps de préparation au minimum"],
a:0,e:"Le syllabus cite notamment : fournir un retour adéquat aux auteurs, prévoir un temps de préparation suffisant, former les participants et ne jamais utiliser la revue pour évaluer les participants."}
);
