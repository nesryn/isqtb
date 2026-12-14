// Chapitre 2 — Tester tout au long du cycle de vie du développement logiciel (23 questions)
window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push(
{id:"2-01",c:2,k:2,lo:"FL-2.1.1",
q:"Dans un cycle de développement séquentiel (cycle en V), quel est l'effet typique sur les activités de test ?",
o:["Le test dynamique ne peut commencer qu'à la fin du projet, et aucun test statique n'est possible","Les testeurs participent tôt aux revues des exigences et à la conception des tests, tandis que le test dynamique a lieu plus tard car le code n'est pas disponible au début","Toutes les activités de test sont automatisées","Les tests sont exclusivement exploratoires"],
a:1,e:"En séquentiel, les testeurs participent aux revues, à l'analyse et à la conception dès les premières phases ; le test dynamique intervient plus tard, une fois le code disponible."},

{id:"2-02",c:2,k:2,lo:"FL-2.1.1",
q:"Dans un développement itératif et incrémental, quel effet sur le test est le plus probable ?",
o:["Le test de régression devient moins important","Le test statique et dynamique peut être réalisé à chaque itération, et un test de régression fréquent est nécessaire","Les niveaux de test n'existent plus","La documentation de test est obligatoirement très détaillée"],
a:1,e:"Chaque itération livre un prototype ou un incrément de produit testable ; on peut donc réaliser test statique et dynamique à chaque itération, ce qui exige un test de régression fréquent et rapide (souvent automatisé)."},

{id:"2-03",c:2,k:1,lo:"FL-2.1.2",
q:"Laquelle des propositions suivantes est une bonne pratique de test applicable à TOUS les cycles de vie ?",
o:["Pour chaque activité de développement, il existe une activité de test correspondante","Les testeurs commencent à travailler uniquement quand le code est terminé","Chaque niveau de test doit avoir les mêmes objectifs","Seuls les testeurs examinent les documents de conception"],
a:0,e:"Bonnes pratiques : activité de test correspondante pour chaque activité de développement, objectifs spécifiques par niveau de test, analyse et conception démarrant pendant la phase correspondante, testeurs impliqués dans les revues dès les premiers brouillons."},

{id:"2-04",c:2,k:1,lo:"FL-2.1.3",
q:"Quelle approche « test first » consiste à écrire des tests exprimés dans un format en langage naturel du type Étant donné / Lorsque / Alors ?",
o:["Développement piloté par les tests (TDD)","Développement piloté par les tests d'acceptation (ATDD)","Développement piloté par le comportement (BDD)","Test exploratoire"],
a:2,e:"Le BDD exprime le comportement souhaité via des scénarios Given/When/Then (Étant donné/Lorsque/Alors), compréhensibles par les parties prenantes, puis traduits en tests exécutables."},

{id:"2-05",c:2,k:1,lo:"FL-2.1.3",
q:"Quelle affirmation décrit correctement le TDD (Test-Driven Development) ?",
o:["Les tests d'acceptation sont écrits par les clients après le développement","Le codage est guidé par des cas de test (souvent des tests de composant) écrits avant le code ; on écrit le test, puis le code, puis on refactorise","Les tests sont écrits après la mise en production","C'est une technique de revue statique"],
a:1,e:"En TDD, on écrit d'abord un test (qui échoue), puis le code minimal pour le faire passer, puis on refactorise. Les tests sont typiquement de niveau composant et sont automatisés."},

{id:"2-06",c:2,k:2,lo:"FL-2.1.4",
q:"Lequel des énoncés suivants est un AVANTAGE de DevOps du point de vue du test ?",
o:["Il élimine le besoin de tests manuels","Un retour rapide sur la qualité du code et l'impact des changements sur le code existant, grâce à l'intégration continue","Il supprime le besoin d'environnements de test","Il réduit la nécessité de tests de régression"],
a:1,e:"Avantages de DevOps cités : feedback rapide, shift left via l'intégration continue, processus automatisés (CI/CD) favorisant des environnements de test stables, meilleure vue sur les caractéristiques non fonctionnelles, moins de tests manuels répétitifs."},

{id:"2-07",c:2,k:2,lo:"FL-2.1.4",
q:"Lequel des énoncés suivants est un RISQUE ou un défi lié à DevOps ?",
o:["Le feedback sur la qualité arrive trop tard","Le pipeline de livraison DevOps doit être défini et mis en place, et les outils CI/CD doivent être introduits et maintenus","DevOps interdit l'automatisation des tests","DevOps rend impossible le test non fonctionnel"],
a:1,e:"Défis : définir et mettre en place le pipeline, introduire et maintenir les outils CI/CD, l'automatisation demande des ressources supplémentaires et peut être difficile à établir et maintenir. Le test manuel reste nécessaire."},

{id:"2-08",c:2,k:2,lo:"FL-2.1.5",
q:"Laquelle des pratiques suivantes est un exemple d'approche « shift left » ?",
o:["Exécuter les tests d'acceptation uniquement après la mise en production","Revoir les spécifications du point de vue du test et écrire les cas de test avant que le code soit écrit","Reporter les tests non fonctionnels à la fin du projet","Retarder l'analyse statique jusqu'au test système"],
a:1,e:"Le shift left consiste à réaliser les tests plus tôt dans le cycle : revue des spécifications, écriture des tests avant le code (TDD/ATDD), intégration continue, analyse statique avant le test dynamique, tests non fonctionnels dès le niveau composant."},

{id:"2-09",c:2,k:2,lo:"FL-2.1.6",
q:"Quel est l'un des bénéfices des rétrospectives pour le test ?",
o:["Elles remplacent les revues de code","Elles permettent d'augmenter l'efficacité et l'efficience des tests en mettant en œuvre des suggestions d'amélioration des processus","Elles servent à attribuer les responsabilités des défauts aux personnes","Elles fixent les critères de sortie de l'itération suivante"],
a:1,e:"Les rétrospectives aident à identifier ce qui a fonctionné, ce qui doit être amélioré et comment ; leurs bénéfices : efficacité/efficience accrues du test, meilleure qualité du testware, cohésion et apprentissage de l'équipe, meilleure qualité de la base de test, collaboration dev/test."},

{id:"2-10",c:2,k:2,lo:"FL-2.2.1",
q:"Quel niveau de test se concentre sur les interactions et interfaces entre des composants ?",
o:["Test de composant","Test d'intégration de composants","Test système","Test d'acceptation"],
a:1,e:"Le test d'intégration de composants (test d'intégration unitaire) cible les interactions et interfaces entre composants. Le test d'intégration de systèmes cible les interfaces avec d'autres systèmes et services externes."},

{id:"2-11",c:2,k:2,lo:"FL-2.2.1",
q:"Une équipe teste les interfaces entre son application de réservation et le service de paiement externe d'une banque. De quel niveau de test s'agit-il ?",
o:["Test de composant","Test d'intégration de composants","Test d'intégration de systèmes","Test d'acceptation opérationnelle"],
a:2,e:"Les interfaces avec d'autres systèmes et services externes relèvent du test d'intégration de systèmes, qui nécessite des environnements proches de la production."},

{id:"2-12",c:2,k:2,lo:"FL-2.2.1",
q:"Lequel des tests suivants est un exemple de test d'acceptation opérationnelle (OAT) ?",
o:["Vérifier que l'utilisateur final peut saisir une commande via l'interface","Tester les procédures de sauvegarde et de restauration ainsi que la reprise après sinistre","Vérifier la conformité aux clauses d'un contrat de sous-traitance","Faire tester le produit par des utilisateurs sur leur propre site avant la sortie"],
a:1,e:"L'OAT vérifie l'aptitude opérationnelle : sauvegarde/restauration, reprise après sinistre, installation, gestion des utilisateurs, maintenance, sécurité, performance. Faire tester le produit par des utilisateurs sur leur propre site correspond au bêta-test."},

{id:"2-13",c:2,k:2,lo:"FL-2.2.1",
q:"Quelle est la différence entre le test alpha et le test bêta ?",
o:["Le test alpha est réalisé par les développeurs, le test bêta par les testeurs","Le test alpha est réalisé sur le site de l'organisation de développement ; le test bêta est réalisé par les clients ou utilisateurs sur leurs propres sites","Le test alpha concerne le non fonctionnel, le test bêta le fonctionnel","Il n'y a aucune différence"],
a:1,e:"Les deux sont réalisés par des clients/utilisateurs (potentiels) ou des testeurs indépendants ; le test alpha se fait sur le site de l'organisation de développement, le bêta chez les utilisateurs."},

{id:"2-14",c:2,k:2,lo:"FL-2.2.2",
q:"Lequel des exemples suivants est un test NON fonctionnel ?",
o:["Vérifier que le calcul de la TVA est correct","Vérifier que le site répond en moins de 2 secondes avec 1 000 utilisateurs simultanés","Vérifier que l'utilisateur peut réinitialiser son mot de passe","Vérifier que le panier affiche le bon total"],
a:1,e:"Le temps de réponse sous charge relève de l'efficacité de la performance (caractéristique non fonctionnelle de l'ISO 25010). Les autres options vérifient ce que fait le système (fonctionnel)."},

{id:"2-15",c:2,k:2,lo:"FL-2.2.2",
q:"Quelle affirmation sur le test boîte blanche est correcte ?",
o:["Il ne peut être réalisé qu'au niveau composant","Il est basé sur la structure ou l'implémentation interne du système et peut être utilisé à tous les niveaux de test","Il est basé uniquement sur les spécifications","Il ne concerne que les caractéristiques non fonctionnelles"],
a:1,e:"Le test boîte blanche dérive les tests de la structure interne (code, architecture, flux de travail, flux de données) et peut s'appliquer à tous les niveaux de test."},

{id:"2-16",c:2,k:2,lo:"FL-2.2.2",
q:"Laquelle des caractéristiques suivantes N'EST PAS une caractéristique de qualité non fonctionnelle selon l'ISO/IEC 25010 ?",
o:["Utilisabilité","Sécurité","Portabilité","Complétude fonctionnelle"],
a:3,e:"La complétude fonctionnelle fait partie de l'adéquation fonctionnelle (test fonctionnel). Efficacité de la performance, compatibilité, utilisabilité, fiabilité, sécurité, maintenabilité, portabilité et sûreté sont non fonctionnelles."},

{id:"2-17",c:2,k:2,lo:"FL-2.2.3",
q:"Un défaut a été corrigé. L'équipe réexécute le cas de test qui avait échoué pour vérifier la correction. De quel type de test s'agit-il ?",
o:["Test de régression","Test de confirmation","Test de maintenance","Test d'acceptation"],
a:1,e:"Le test de confirmation vérifie que le défaut d'origine a bien été corrigé, en réexécutant les tests ayant échoué (ou de nouveaux tests couvrant les modifications)."},

{id:"2-18",c:2,k:2,lo:"FL-2.2.3",
q:"Quel est l'objectif du test de régression ?",
o:["Vérifier qu'un défaut corrigé l'a été correctement","Confirmer qu'aucun effet indésirable n'a été causé par une modification, y compris une correction déjà testée en confirmation","Valider que le système satisfait les besoins métier","Mesurer la couverture des branches"],
a:1,e:"Le test de régression vérifie qu'un changement n'a pas introduit d'effets de bord négatifs dans des parties non modifiées (même composant, autres composants, systèmes connectés, environnement). Il est un bon candidat à l'automatisation."},

{id:"2-19",c:2,k:2,lo:"FL-2.2.3",
q:"Pourquoi les suites de test de régression sont-elles de bonnes candidates à l'automatisation ?",
o:["Parce qu'elles ne sont exécutées qu'une seule fois","Parce qu'elles sont exécutées de nombreuses fois et que leur nombre augmente avec chaque itération ou version","Parce qu'elles ne nécessitent pas de résultats attendus","Parce qu'elles remplacent le test de confirmation"],
a:1,e:"Les tests de régression sont réexécutés souvent et leur nombre croît au fil des versions : l'automatisation est donc rentable, en particulier dans un pipeline d'intégration continue."},

{id:"2-20",c:2,k:2,lo:"FL-2.3.1",
q:"Lequel des événements suivants est un déclencheur typique du test de maintenance ?",
o:["La rédaction initiale des exigences","La migration du système d'une plateforme vers une autre","La première revue de conception","L'embauche d'un nouveau testeur"],
a:1,e:"Déclencheurs de la maintenance : modifications (améliorations planifiées, corrections correctives/urgentes), mises à niveau ou migrations de l'environnement opérationnel, et retrait (mise hors service) d'une application."},

{id:"2-21",c:2,k:2,lo:"FL-2.3.1",
q:"Une application va être mise hors service. Quel test de maintenance peut être requis ?",
o:["Aucun test, puisque l'application ne sera plus utilisée","Le test de la migration ou de l'archivage des données, ainsi que des procédures de restauration/récupération si les données doivent être conservées longtemps","Uniquement un test de performance","Uniquement un test de composant"],
a:1,e:"Lors du retrait d'un système, il peut être nécessaire de tester l'archivage ou la migration des données, ainsi que les procédures de restauration et de récupération après archivage."},

{id:"2-22",c:2,k:2,lo:"FL-2.3.1",
q:"De quoi dépendent principalement la portée et l'ampleur du test de maintenance ?",
o:["Du nombre de testeurs disponibles uniquement","Du niveau de risque du changement, de la taille du système existant et de la taille du changement","De l'outil de gestion des tests utilisé","Exclusivement du budget initial du projet"],
a:1,e:"La portée du test de maintenance dépend du degré de risque du changement, de la taille du système existant et de la taille de la modification. Une analyse d'impact aide à déterminer cette portée."},

{id:"2-23",c:2,k:2,lo:"FL-2.2.1",
q:"Quel niveau de test se concentre sur le comportement global et les capacités de bout en bout d'un système complet, souvent par une équipe de test indépendante ?",
o:["Test de composant","Test d'intégration de composants","Test système","Test d'acceptation contractuelle"],
a:2,e:"Le test système évalue le comportement et les capacités de l'ensemble du système (fonctionnel et non fonctionnel), souvent dans un environnement représentatif et par une équipe indépendante, sur la base des spécifications."}
);
