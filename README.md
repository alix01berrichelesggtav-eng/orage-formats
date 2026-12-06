# orage-formats

Catalogue public de formats de hooks lu par l'app OrageStudio au démarrage : nouveaux hooks et nouvelles phrases sans recompiler l'app.
Aucune donnée personnelle ici : seulement des formats (dessin, effets, sons, phrases).

- `formats.json` : le catalogue (`hooks` : nouveaux hooks ; `phrases` : phrases en plus pour des groupes existants).
- `validate.js` : `node validate.js` vérifie le fichier avant chaque mise à jour. L'app vérifie aussi tout ce qu'elle lit et ignore ce qu'elle ne connaît pas.
- `inbox/` : liens de vidéos virales envoyés depuis l'app, analysés par la veille hebdomadaire.
