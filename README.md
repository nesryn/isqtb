# Simulateur d'examen ISTQB® CTFL v4.0 (français)

Site statique de préparation à l'examen **ISTQB® Certified Tester Foundation Level v4.0**.

- **271 questions originales en français**, dont **81 questions difficiles et pièges**, avec explication pour chaque réponse
- **Examen blanc** : 40 questions, **60 minutes** (ou 75 min avec le temps supplémentaire de 25 %), seuil de réussite **26/40 (65 %)**
- Tirage aléatoire qui respecte la structure officielle par chapitre **et** par niveau K, dans un **ordre d'apparition aléatoire** :

  | Chapitre | K1 | K2 | K3 | Total |
  |---|---|---|---|---|
  | 1 | 2 | 6 | – | 8 |
  | 2 | 2 | 4 | – | 6 |
  | 3 | 2 | 2 | – | 4 |
  | 4 | – | 6 | 5 | 11 |
  | 5 | 1 | 5 | 3 | 9 |
  | 6 | 1 | 1 | – | 2 |
  | **Total** | **8** | **24** | **8** | **40** |

- Deux niveaux d'examen : **Standard** (toute la banque) ou **Difficile** (questions pièges en priorité)
- Le niveau K de chaque question est déduit de son objectif d'apprentissage (FL-x.y.z)
- Navigation libre, marquage des questions pour révision, récapitulatif avant soumission, soumission automatique à la fin du temps
- Résultats par chapitre et par niveau K, correction détaillée (filtres : toutes / fausses / marquées)
- **Révision par chapitre** : choisissez un ou plusieurs chapitres (boutons Tout / Aucun), avec correction immédiate ou en **mini-examen chronométré** (1,5 min par question). La sélection est mémorisée.
- Historique des examens et reprise d'un examen en cours (stockés dans le navigateur)
- Raccourcis clavier : `a`–`d` ou `1`–`4` pour répondre, `←` `→` pour naviguer, `m` pour marquer

## Répartition de la banque

| Chapitre | Thème | Questions | dont difficiles |
|---|---|---|---|
| 1 | Fondamentaux des tests | 52 | 15 |
| 2 | Tester tout au long du cycle de vie | 42 | 14 |
| 3 | Test statique | 31 | 7 |
| 4 | Analyse et conception des tests | 70 | 22 |
| 5 | Gestion des activités de test | 58 | 17 |
| 6 | Outils de test | 18 | 6 |
| **Total** | | **271** | **81** |

## Publication avec GitHub Pages

1. **Settings → Pages**
2. *Source* : **Deploy from a branch**, branche `main`, dossier `/ (root)` → **Save**
3. Après une minute, le site est disponible sur `https://<utilisateur>.github.io/<repo>/`

> GitHub Pages sur un dépôt **privé** nécessite un compte GitHub Pro/Team. Sinon, rendez le dépôt public.

## Ajouter des questions

Les questions se trouvent dans `js/questions/chN.js` :

```js
{id:"4-42", c:4, h:1, lo:"FL-4.2.1",   // h:1 = question difficile ; le niveau K vient de lo
 q:"Énoncé (HTML autorisé : <pre>, <table class='qt'>)",
 o:["option 1","option 2","option 3","option 4"],
 a:1,            // index de la bonne réponse, ou [0,2] pour « Sélectionnez DEUX réponses »
 e:"Explication affichée dans la correction"}
```

Les options sont mélangées à chaque tirage : n'écrivez pas d'options du type « a et b », et ne faites pas référence à la position d'une option dans l'explication.

---
Outil de révision non officiel. ISTQB® est une marque déposée de l'International Software Testing Qualifications Board. Les questions sont originales et ne reproduisent pas les examens officiels.
