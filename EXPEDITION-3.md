# L’Ascension Sauvage — Expédition 3

- Gravité du mode expédition renforcée (125 unités/s²), impulsions de bosses réduites et contrôles aériens ajustés. Sauts de ravins calibrés sur leur largeur et la vitesse d'approche. Les autres circuits conservent leur physique.
- Deux ponts suspendus en bois (tablier, câbles et limites de collision), deux gués (adhérence et résistance), trois forêts étroites et quatre éboulements dynamiques avec collisions. Rendu WebGL et secours 2D.
- Sauts réussis récompensés : 5 pièces pour les bosses, 12 pour les ravins. Une récompense par obstacle et par course, créditée à l'arrivée.
- Trail 4×4 (4 étoiles cumulées), Boulder Pickup (8 étoiles cumulées), chacun avec carrosserie et paramètres de conduite distincts. Sauvegardes serveur compatibles avec les 8 voitures, aucune migration de schéma.
- Cache hors ligne expedition-3.

## Vérification
`node tests/verify.cjs index.html` ; `node tests/accounts.mjs` ; `node tests/offline.cjs`.
Comparaison avec la référence WebGL V2 : 48 trajectoires inchangées sur les anciens circuits. 8 maillages de voitures, 9 tracés × 6 météos, commandes tactiles, gyroscope, replay et collisions testés. Ascension complète en simulation : 61,05 s, altitude 320 m, hauteur maximale de saut 2,3 unités contre 35,4 précédemment. À vitesse constante de 220 unités/s, une bosse testée passe de 1,65 s à 0,367 s en l'air. Cas échec de ravin et récupération +4 s vérifiés. Rendu GLES logiciel des nouveaux passages et voitures vérifié. Comptes et sauvegarde du véhicule ID7 vérifiés avec SQLite. Tests hors ligne réussis.
Mesure locale avec GPU simulé : médiane des images sur l'Ascension 4,67 → 4,66 ms ; p95 8,08 → 6,89 ms. Ce n'est pas un benchmark iPhone.

## Limites
Pas de test sur un iPhone physique. Ponts à géométrie fixe, eau avec effets de surface et de traction, sans simulation hydrodynamique. Les anciens records sont conservés même si le parcours a évolué. Publication de la préversion privée ; ne pas fusionner main sans autorisation.
