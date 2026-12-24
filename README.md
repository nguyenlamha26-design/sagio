# SAGIO — Les grandes questions « Pourquoi ? »

Une encyclopédie des « pourquoi ? » dans l’esprit des *10 vạn câu hỏi vì sao* : 1 948 questions en 10 catégories
(espace, Terre, météo, océans, animaux, plantes, corps humain, physique, chimie, technologie),
en **français, anglais, vietnamien et espagnol**. Chaque réponse a un fait étonnant (« Le savais-tu ? »)
et un lien vers sa source (NASA, NOAA, Wikipédia…).
Chaque question a une petite animation qui montre la réponse (bouton ⏸ / ▶ pour la mettre en pause).

Les textes sont originaux, écrits pour SAGIO : aucun passage du livre n’est repris.

En ligne : https://nguyenlamha26-design.github.io/sagio/

## Fonctions

- Une illustration animée par question (canvas, sans bibliothèque) : décors et objets courants rendus en 3D avec Blender, en pause si l’appareil demande moins d’animations
- Verre dépoli, mode clair et sombre (suit l’appareil, puis le choix est gardé)
- Langue choisie gardée ; au premier passage, celle du navigateur
- Recherche sans accents (« nui lua » trouve « núi lửa »), touche `/` pour chercher
- Filtre par catégorie, question au hasard, favoris gardés dans le navigateur
- Lien direct vers une question : `…/sagio/#ciel-bleu` ; flèches ← → pour passer d’une question à l’autre

## Lancer en local

```
npx serve sagio
```

Ou, dans l’app Claude, la configuration `sagio` de `.claude/launch.json` (port 8798).

## Décors et objets 3D (Blender)

Les 13 décors (`rendus/fonds/`) et 69 objets (`rendus/objets/`) sont calculés par Blender 4.5 à partir des scripts de
`outils/blender/`. La Terre et le feu sont de vraies animations (bandes d’images). Un emoji sans rendu 3D reste un emoji,
avec une ombre ; si une image manque, l’ancien dessin la remplace.

```
blender -b --factory-startup -P sagio/outils/blender/decors.py -- sagio/rendus/fonds mer desert
blender -b --factory-startup -P sagio/outils/blender/objets.py -- sagio/rendus/objets fusee
```

Sans nom, tout est recalculé. `SAGIO_ESSAI=1` donne un brouillon rapide, `SAGIO_FILS=4` limite le processeur.
Pour un nouvel objet : une fonction et une ligne dans `LISTE` (`objets.py`), puis la même ligne dans `OBJETS` (`illustrations.js`).

## Ajouter des questions

Chaque catégorie a son fichier dans `donnees/` (`espace.js`, …) et des fichiers de suite (`espace-2.js` à `espace-8.js`, …)
qui appellent `SAGIO.ajouter('espace', [ … ])`. Ajouter un bloc dans le dernier fichier de suite :

| Champ | Contenu |
|---|---|
| `id` | identifiant unique, sans espace (sert au lien direct) |
| `q` | la question, en `fr`, `en`, `vi`, `es` |
| `r` | la réponse (3 à 4 phrases) dans les 4 langues |
| `fait` | le fait étonnant dans les 4 langues |
| `source` | `{ titre, url }`, ou `'wp:Titre_de_l_article'` pour une page de Wikipédia en anglais |
| `ill` | l’animation : `{ f: fond, l: [calques] }` (voir l’en-tête de `illustrations.js`) |

Les animations des 60 premières questions sont dans `donnees/illustrations-base.js`.
Un calque est un emoji (`{ e: '🌍', x, y, s, m: 'tourne' }`) ou une forme (`{ t: 'cercle', … }`) ;
`x` et `y` vont de 0 à 1, et `m` donne le mouvement (flotte, tourne, orbite, pluie, va…).

Nouvelle catégorie : copier un fichier de `donnees/`, changer `id`, `emoji`, `couleur` et `nom`,
puis ajouter sa ligne `<script src="donnees/….js">` dans `index.html`.

## Publier

Le dossier est publié dans le dépôt `sagio` (GitHub Pages, branche `main`) :

```
git subtree split --prefix sagio -b sagio-pages
git push sagio sagio-pages:main
```
