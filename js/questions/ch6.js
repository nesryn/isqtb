// Chapitre 6 — Outils de test (8 questions)
window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push(
{id:"6-01",c:6,k:2,lo:"FL-6.1.1",
q:"Quel type d'outil aide à gérer les exigences, les tests, les défauts et la configuration ?",
o:["Outils de test statique","Outils de gestion (management tools)","Outils de test non fonctionnel","Outils de conteneurisation"],
a:1,e:"Les outils de gestion augmentent l'efficacité du processus de test en facilitant la gestion du cycle de vie, des exigences, des tests, des défauts et de la configuration."},

{id:"6-02",c:6,k:2,lo:"FL-6.1.1",
q:"Quel type d'outil soutient le testeur dans la réalisation des revues et de l'analyse statique ?",
o:["Outils de test statique","Outils d'exécution des tests et de couverture","Outils DevOps","Outils de collaboration"],
a:0,e:"Les outils de test statique soutiennent les revues et l'analyse statique (ex. analyseurs de code)."},

{id:"6-03",c:6,k:2,lo:"FL-6.1.1",
q:"Un outil permet d'exécuter des tests de charge en simulant des milliers d'utilisateurs simultanés. De quelle catégorie d'outil s'agit-il ?",
o:["Outil de conception et d'implémentation des tests","Outil de test non fonctionnel","Outil de gestion","Outil de test statique"],
a:1,e:"Les outils de test non fonctionnel permettent de réaliser des tests difficiles ou impossibles manuellement, comme la génération de charge pour le test de performance."},

{id:"6-04",c:6,k:2,lo:"FL-6.1.1",
q:"Quel type d'outil soutient le pipeline de livraison DevOps, le suivi des flux de travail, les processus de build automatisés et l'intégration/livraison continues ?",
o:["Outils DevOps","Outils de test statique","Outils de conception de tests","Outils de virtualisation de données"],
a:0,e:"Les outils DevOps soutiennent le pipeline de livraison, le suivi du workflow, le build automatisé et CI/CD."},

{id:"6-05",c:6,k:1,lo:"FL-6.2.1",
q:"Lequel des énoncés suivants est un AVANTAGE potentiel de l'automatisation des tests ?",
o:["Elle supprime le besoin de compétences en test","Gain de temps en réduisant le travail manuel répétitif (ex. exécution des tests de régression) et plus grande cohérence et répétabilité","Elle garantit qu'aucun défaut ne sera livré","Elle ne nécessite aucune maintenance"],
a:1,e:"Avantages : gain de temps sur les tâches répétitives, prévention d'erreurs humaines simples grâce à la cohérence et la répétabilité, évaluation plus objective, accès facilité aux informations sur le test, temps d'exécution réduit, plus de temps pour concevoir des tests plus approfondis."},

{id:"6-06",c:6,k:1,lo:"FL-6.2.1",
q:"Lequel des énoncés suivants est un RISQUE de l'automatisation des tests ?",
o:["Une meilleure répétabilité des tests","Des attentes irréalistes quant aux bénéfices de l'outil, ainsi qu'une sous-estimation du temps, des coûts et de l'effort nécessaires pour l'introduire et maintenir les scripts","Un feedback plus rapide sur la qualité","Des mesures de couverture plus faciles à obtenir"],
a:1,e:"Risques : attentes irréalistes, estimations inexactes (temps, coûts, effort d'introduction et de maintenance), utiliser l'outil quand un test manuel est plus approprié, trop dépendre de l'outil, dépendance au fournisseur, projet open source abandonné, incompatibilité avec la plateforme, non-conformité réglementaire."},

{id:"6-07",c:6,k:1,lo:"FL-6.2.1",
q:"Une équipe choisit un outil open source dont le développement est arrêté un an plus tard ; les mises à jour nécessaires ne sont plus disponibles. Quel risque de l'automatisation s'est concrétisé ?",
o:["Des attentes irréalistes","Le projet open source peut être abandonné, rendant les mises à jour indisponibles ou nécessitant une maintenance interne","Une évaluation trop objective","Un temps d'exécution trop court"],
a:1,e:"Le syllabus cite le risque qu'un projet open source soit abandonné : plus de mises à jour, ou nécessité de maintenir l'outil en interne."},

{id:"6-08",c:6,k:2,lo:"FL-6.1.1",
q:"Quel type d'outil facilite la communication entre les membres de l'équipe et les parties prenantes ?",
o:["Outils de collaboration","Outils de couverture","Outils de test statique","Outils de génération de données de test"],
a:0,e:"Les outils de collaboration facilitent la communication. On cite aussi les outils de virtualisation et conteneurisation, de conception/implémentation, d'exécution et couverture, et les outils généralistes (tableurs, IDE…)."}
);
