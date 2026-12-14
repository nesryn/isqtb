// Chapitre 3 — Test statique (15 questions)
window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push(
{id:"3-01",c:3,k:1,lo:"FL-3.1.1",
q:"Lequel des produits d'activités suivants NE PEUT PAS être examiné efficacement par un test statique ?",
o:["Une spécification d'exigences","Un code source","Un plan de test","Un fichier exécutable tiers dont on n'a pas le code source ni la documentation"],
a:3,e:"Presque tout produit d'activité lisible et compréhensible peut être revu. En revanche, ce qui est difficile à interpréter par un humain et non analysable par un outil (ex. code exécutable tiers sans source, pour des raisons légales) ne se prête pas au test statique."},

{id:"3-02",c:3,k:2,lo:"FL-3.1.2",
q:"Quel est un bénéfice du test statique ?",
o:["Il permet de mesurer directement les performances du système en exécution","Il permet de détecter des défauts dès les premières phases, lorsque leur correction est moins coûteuse","Il remplace le test dynamique","Il ne nécessite aucune participation des parties prenantes"],
a:1,e:"Le test statique détecte des défauts tôt (avant même l'exécution du code), réduisant les coûts de correction ; il améliore la compréhension partagée et peut détecter des défauts difficiles à trouver en dynamique."},

{id:"3-03",c:3,k:2,lo:"FL-3.1.3",
q:"Lequel des défauts suivants est plus facile à détecter par un test statique que par un test dynamique ?",
o:["Un temps de réponse trop long sous charge","Une variable déclarée mais jamais utilisée (code mort) et des écarts par rapport aux normes de codage","Une fuite mémoire apparaissant après plusieurs heures d'exécution","Une défaillance d'interface utilisateur sur un navigateur particulier"],
a:1,e:"Le test statique trouve directement des défauts (variables non utilisées, code inaccessible, non-respect des standards, défauts dans les exigences). Les autres options nécessitent l'exécution du logiciel."},

{id:"3-04",c:3,k:2,lo:"FL-3.1.3",
q:"Quelle affirmation compare correctement le test statique et le test dynamique ?",
o:["Le test statique trouve des défaillances, le test dynamique trouve des défauts","Le test statique trouve directement des défauts ; le test dynamique provoque des défaillances à partir desquelles on identifie les défauts","Les deux ne peuvent être appliqués qu'au code exécutable","Le test statique ne peut mesurer aucune caractéristique de qualité"],
a:1,e:"Le test statique détecte directement des défauts sans exécuter le logiciel ; le test dynamique provoque des défaillances. Le test statique peut aussi évaluer des caractéristiques comme la maintenabilité, et s'appliquer à des produits non exécutables."},

{id:"3-05",c:3,k:1,lo:"FL-3.2.1",
q:"Pourquoi un feedback précoce et fréquent des parties prenantes est-il bénéfique ?",
o:["Il permet de communiquer tôt d'éventuels problèmes de qualité et d'éviter des malentendus sur les exigences","Il permet de supprimer les tests d'acceptation","Il garantit l'absence de changements d'exigences","Il réduit le nombre de parties prenantes nécessaires"],
a:0,e:"Un feedback précoce et fréquent permet de détecter tôt les malentendus sur les exigences et de s'assurer que les changements sont compris et mis en œuvre plus tôt, évitant des retouches coûteuses."},

{id:"3-06",c:3,k:2,lo:"FL-3.2.2",
q:"Dans le processus de revue, pendant quelle activité les anomalies sont-elles analysées, un statut et un responsable leur sont-ils attribués, et une décision est-elle prise sur le produit revu ?",
o:["Planification","Lancement de la revue","Revue individuelle","Communication et analyse"],
a:3,e:"Activités : planification, lancement de la revue, revue individuelle, communication et analyse (discussion des anomalies, statut, propriétaire, décision sur la qualité du produit et les actions de suivi), correction et rapport."},

{id:"3-07",c:3,k:2,lo:"FL-3.2.2",
q:"Pendant quelle activité du processus de revue chaque relecteur évalue-t-il la qualité du produit d'activité et identifie-t-il des anomalies, recommandations et questions ?",
o:["Lancement de la revue","Revue individuelle","Correction et rapport","Planification"],
a:1,e:"Pendant la revue individuelle, chaque relecteur examine le produit à l'aide d'une ou plusieurs techniques de revue (checklist, scénarios…) et consigne anomalies, recommandations et questions."},

{id:"3-08",c:3,k:1,lo:"FL-3.2.3",
q:"Quel rôle dans une revue est responsable de garantir le bon déroulement des réunions de revue (médiation, gestion du temps, environnement sûr) ?",
o:["Le manager","L'auteur","Le modérateur (facilitateur)","Le scribe"],
a:2,e:"Le modérateur/facilitateur assure le bon déroulement des réunions. Le scribe consigne les anomalies et décisions ; le manager décide de ce qui doit être revu et fournit les ressources ; le responsable de la revue (review leader) a la responsabilité globale."},

{id:"3-09",c:3,k:1,lo:"FL-3.2.3",
q:"Quel rôle de revue est responsable de la création et de la correction du produit d'activité revu ?",
o:["L'auteur","Le relecteur","Le scribe","Le responsable de la revue"],
a:0,e:"L'auteur crée et corrige le produit d'activité revu."},

{id:"3-10",c:3,k:2,lo:"FL-3.2.4",
q:"Quel type de revue est le plus formel, suit un processus défini avec des métriques collectées et vise à la fois à trouver le maximum d'anomalies et à améliorer le processus ?",
o:["Revue informelle","Relecture (walkthrough)","Revue technique","Inspection"],
a:3,e:"L'inspection est le type le plus formel : processus générique complet, collecte de métriques, l'auteur ne peut pas être responsable de la revue ni scribe. Objectifs : trouver le maximum d'anomalies et améliorer le processus."},

{id:"3-11",c:3,k:2,lo:"FL-3.2.4",
q:"Une revue est menée par l'auteur du document, qui présente son contenu aux participants afin de les former, de parvenir à un consensus et de recueillir des idées. De quel type de revue s'agit-il ?",
o:["Inspection","Relecture (walkthrough)","Revue technique","Revue informelle"],
a:1,e:"La relecture (walkthrough), menée par l'auteur, peut servir à évaluer la qualité, renforcer la confiance, former les relecteurs, obtenir un consensus, générer des idées et détecter des anomalies."},

{id:"3-12",c:3,k:2,lo:"FL-3.2.4",
q:"Quel type de revue est réalisé par des relecteurs techniquement qualifiés, dirigé par un modérateur, et vise à prendre des décisions sur un problème technique et à envisager des alternatives ?",
o:["Revue informelle","Relecture (walkthrough)","Revue technique","Inspection"],
a:2,e:"La revue technique est réalisée par des pairs techniquement qualifiés et animée par un modérateur ; elle vise à obtenir un consensus et à prendre des décisions sur un problème technique, mais aussi à détecter des anomalies."},

{id:"3-13",c:3,k:1,lo:"FL-3.2.5",
q:"Lequel des éléments suivants est un facteur de succès des revues ?",
o:["Utiliser les résultats de la revue pour évaluer la performance individuelle des participants","Définir des objectifs clairs et des critères de sortie mesurables","Revoir de très gros documents en une seule fois pour gagner du temps","Ne pas former les participants"],
a:1,e:"Facteurs de succès : objectifs clairs et critères de sortie mesurables (l'évaluation des participants ne doit jamais être un objectif), type de revue adapté, revues sur de petits morceaux, feedback aux auteurs, temps de préparation suffisant, soutien du management, culture d'apprentissage, formation, facilitation."},

{id:"3-14",c:3,k:2,lo:"FL-3.1.2",
q:"En quoi le test statique peut-il réduire les coûts globaux du projet ?",
o:["En supprimant le besoin de tests de régression","Les défauts trouvés tôt coûtent généralement beaucoup moins cher à corriger que ceux trouvés plus tard dans le cycle, notamment après la livraison","En éliminant la nécessité de toute documentation","En automatisant automatiquement les tests d'acceptation"],
a:1,e:"Bien que les revues aient un coût, les défauts détectés tôt sont moins coûteux à corriger que les défaillances découvertes en exploitation ; le coût global du projet est donc généralement réduit."},

{id:"3-15",c:3,k:1,lo:"FL-3.1.1",
q:"Quelle affirmation concernant l'analyse statique est correcte ?",
o:["Elle nécessite l'exécution du code","Elle peut être réalisée par des outils sur du code ou d'autres produits ayant une structure formelle, sans exécution, et peut être intégrée dans l'intégration continue","Elle ne peut être réalisée que manuellement","Elle ne permet de détecter que des défauts d'interface utilisateur"],
a:1,e:"L'analyse statique est outillée et s'applique sans exécution à du code ou à des modèles formels ; elle détecte des défauts (ex. variables non initialisées), évalue la maintenabilité et la sécurité, et s'intègre bien à la CI."}
);
