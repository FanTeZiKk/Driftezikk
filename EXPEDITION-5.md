# Expédition 5 — Sauts et suspensions

## Modifications
- Intégration de l'altitude absolue et de la vitesse verticale à pas fixe 1/60 s, gravité arcade de 98 unités/s². La pente et la vitesse d'appel déterminent l'impulsion, puis l'altitude évolue indépendamment du terrain jusqu'au contact descendant. Prise d'élan, contrôle aérien limité, tangage, compression à l'atterrissage et récompenses préservées.
- Ravins : profil de rampe réel, vitesse minimale indicative calculée pour chaque ouverture, chute si le bord opposé n'est pas atteint en hauteur et en largeur, reprise +4 s. 
- Les 5 expéditions ont chacune un prolongement routier de 190 unités avant/après, soutenu par le terrain, avec portiques et barrières visibles. Les tracés de chronométrage et les IDs restent inchangés.
- Les passages de roues ont été recalculés pour 8 véhicules. Butées relatives à la caisse, vérification géométrique de la couronne du pneu sur les grands débattements et transfert de compression vers la caisse. Les vues de replay conservent le tangage du saut.
- Nouveau cache hors ligne expedition-5. Aucune modification du serveur ni des comptes.

## Tests
`node tests/verify.cjs index.html` ; `node tests/accounts.mjs` ; `node tests/offline.cjs`. Comparaison à WebGL V2 : 48 trajectoires anciennes inchangées. Les 5 expéditions sont terminées en simulation avec la voiture de départ (67,30 / 66,97 / 79,45 / 83,77 / 84,38 s). 15/15 ravins à 40 unités/s entraînent une chute ; 15/15 à 225 unités/s sont franchis. Tests de conservation de l'altitude balistique et de la réception. Sur la bosse testée de l'Ascension : 65, 160, 220, 300 unités/s donnent respectivement 0, 0,60, 0,80, 1,12 s de vol, avec 0, 4,43, 12,61, 19,76 unités de hauteur relative maximale. 10 plateformes pavées validées dans les buffers GPU, 8 modèles vérifiés avec braquage, compression et tangage extrêmes. Rendu GLES logiciel des vues départ, arrivée, bosse, ravin et compression. Comptes et hors ligne OK.
Mesure de temps de frame JS avec GPU simulé, avant dernière retouche de suspension : Ascension médiane 5,42 → 6,18 ms, P95 7,28 → 9,94 ms. Pas de mesure de FPS sur appareil réel.

## Limites
Physique arcade, pas une simulation mécanique complète. Les indications de vitesse des ravins supposent une trajectoire alignée et proposent une marge. Les records précédents restent disponibles malgré la modification de la physique. Test sur iPhone physique à effectuer. Ne pas fusionner main sans autorisation.
