# Expédition 4 – les grands espaces

## Fonctionnalités
- Gravité arcade intermédiaire, 88 unités/s² contre 125 en v3. Impulsions progressives, amortissement des quatre roues, tangage et roulis de caisse, caméra de poursuite avec hauteur et pitch filtrés. Les autres circuits conservent leur conduite.
- Boue et ornières avec résistance dépendant de l'élan et de la transmission; suivi visuel des roues, traces sur terre et boue progressive sur la carrosserie. Gués avec shader de reflets animés, écume, projections, courant latéral, profondeur, résistance et reprise +4 s en cas d'enlisement. Les 4×4 résistent mieux.
- Ponts avec tablier et garde-corps animés; planches endommagées après contact rapide de bord, franchissement prudent, reprise en cas de passage trop lent sur une planche cassée. Tunnels, troncs poussables (historique replay), 2 alternatives de trajectoire par expédition (voie intérieure plus courte, moins adhérente; voie extérieure plus facile).
- Quatre nouvelles spéciales : Glacier Blanc, Gorges de Cuivre, Jungle des Brumes, Cratère Noir. Géométries, altitudes, biomes différents, structures d'obstacles communes. 14 tracés en tout; les IDs 0–9 restent stables. Enregistrement des records 10–13 ajouté côté serveur, pas de migration SQL. Cache expedition-4.

## Tests
`node tests/verify.cjs index.html`, `node tests/accounts.mjs`, `node tests/offline.cjs`. Comparaison avec la référence WebGL V2 : 48 trajectoires anciennes inchangées. Les 9 anciens tracés de boucle ont été testés sur six météos et les cinq spéciales sur plusieurs sections avec géométrie finie. Rendu GLES logiciel des huit vues (rivière, pont, tunnel, bifurcation, 4 biomes).
Sur la bosse testée à 220 unités/s : 0,73 s en l'air (v3 0,37 s; v2 1,65 s), 4–9 unités de hauteur selon test. Variation maximale du pitch mesurée 0,0023 rad/pas sur profil de bosse en simulation. Reprises eau et ravin, planche, tronc, roues, bonus, anciennes sauvegardes, huit voitures, commandes et hors ligne testés.
Courses complètes (conducteur simulé, voiture de départ): Ascension 67,23 s (26 contacts), Glacier 67,80 s (13), Gorges 79,00 s (25), Jungle 83,48 s (30), Cratère 85,02 s (21), arrivée atteinte cinq fois. Les contacts montrent que la trajectoire automatique n'est pas optimale. Aucun benchmark iPhone physique. Mesure indicative locale de la v4 avant la dernière retouche de rendu, avec GPU simulé : Ascension médiane 5,03 → 5,12 ms, P95 9,45 → 9,76 ms, non assimilable à des FPS réels.
## Limites
Pas de simulation complète des ressorts ni d'hydrodynamique, ponts à oscillation procédurale sans véritable simulation de câbles, troncs translatoires, bifurcations locales (pas de réseau routier séparé). Anciens records conservés malgré la difficulté différente.
Ne pas fusionner main sans autorisation.
