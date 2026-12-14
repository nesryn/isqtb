# Simulateur d'examen ISTQB® CTFL v4.0 (français)

Site statique de préparation à l'examen **ISTQB® Certified Tester Foundation Level v4.0**.

- **150 questions originales en français**, rédigées dans le style de l'examen, avec explication pour chaque réponse
- **Examen blanc** : 40 questions, **60 minutes** (ou 75 min avec le temps supplémentaire de 25 %), seuil de réussite **26/40 (65 %)**
- Tirage aléatoire réparti par chapitre comme l'examen officiel : Ch.1 = 8, Ch.2 = 6, Ch.3 = 4, Ch.4 = 11, Ch.5 = 9, Ch.6 = 2
- Navigation libre, marquage des questions pour révision, récapitulatif avant soumission, soumission automatique à la fin du temps
- Résultats par chapitre et par niveau K, correction détaillée (filtres : toutes / fausses / marquées)
- **Mode entraînement** par chapitre avec correction immédiate
- Historique des examens et reprise d'un examen en cours (stockés dans le navigateur)
- Raccourcis clavier : `a`–`d` ou `1`–`4` pour répondre, `←` `→` pour naviguer, `m` pour marquer

## Répartition de la banque

| Chapitre | Thème | Questions |
|---|---|---|
| 1 | Fondamentaux des tests | 30 |
| 2 | Tester tout au long du cycle de vie | 23 |
| 3 | Test statique | 15 |
| 4 | Analyse et conception des tests | 41 |
| 5 | Gestion des activités de test | 33 |
| 6 | Outils de test | 8 |

## Publication avec GitHub Pages

1. **Settings → Pages**
2. *Source* : **Deploy from a branch**, branche `main`, dossier `/ (root)` → **Save**
3. Après une minute, le site est disponible sur `https://<utilisateur>.github.io/<repo>/`

> GitHub Pages sur un dépôt **privé** nécessite un compte GitHub Pro/Team. Sinon, rendez le dépôt public.

## Ajouter des questions

Les questions se trouvent dans `js/questions/chN.js` :

```js
{id:"4-42", c:4, k:3, lo:"FL-4.2.1",
 q:"Énoncé (HTML autorisé : <pre>, <table class='qt'>)",
 o:["option 1","option 2","option 3","option 4"],
 a:1,            // index de la bonne réponse, ou [0,2] pour « Sélectionnez DEUX réponses »
 e:"Explication affichée dans la correction"}
```

Les options sont mélangées à chaque tirage : n'écrivez pas d'options du type « a et b ».

---
Outil de révision non officiel. ISTQB® est une marque déposée de l'International Software Testing Qualifications Board. Les questions sont originales et ne reproduisent pas les examens officiels.
