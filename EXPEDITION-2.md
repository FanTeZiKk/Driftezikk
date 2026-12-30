# DRIFTEZIKK — Expédition 2 : L’Ascension Sauvage
30/12/2026 — branche experimental/driftezikk-expedition, base fa7fd1a57e10367ca4e3481165a2a3dc727d7ab8 (index.html).
 
## Spéciale remaniée
- 3 ravins ouverts de quatre segments (~11,8 m chacun), rampes signalées, réception sur la chaussée suivante.
- 10 bosses de saut hors ravins, 10 troncs en travers d'une moitié de la chaussée, 13 rochers à éviter, 3 passages étroits (6 rochers supplémentaires), 7 caisses destructibles et 8 balises turbo (contre 4 auparavant).
- Guide de trajectoire pré-calculé autour des obstacles ; les autres parcours restent identiques. Maillages fixes mis en cache et collision indexée par cellules.
- Saut au ravin à partir de 125 unités/s (~53 km/h affichés), en restant dans l'axe de la route. Chute si vitesse insuffisante ou mauvaise réception : réapparition avant la rampe et +4 s au chrono avec contact/dégâts selon les réglages. La voiture de départ est suffisante.
- Terre de la spéciale seulement : relance +13 %, plafond +8 %, résistance au roulement 0,85 → 0,72. Aucun changement de la conduite sur les neuf autres circuits.
- Le serveur des comptes et toutes les données persistantes restent inchangés. Le cache PWA est renouvelé (expedition-2). Les anciens records de la spéciale sont conservés, mais ils correspondent à un parcours auparavant plus facile.

## Validation
- node tests/verify.cjs index.html (comparaison avec WebGL V2 si fichier de référence disponible) : 48 trajectoires historiques identiques ; tests collisions, météo, audio simulé, commandes, sauvegarde locale, neuf circuits, cinématique de montée à 320 m de dénivelé.
- Ascension continue avec pilote déterministe et voiture de départ : arrivée en 61,18 s, 5 contacts, hauteur de saut maximale 35,4 unités (~5,7 m), aucun échec de franchissement des ravins.
- Les trois ravins : test d'un passage à vitesse suffisante et d'une chute à vitesse trop faible, retour avant rampe et +4 s ; contact avec tronc, casse/réinitialisation caisse ; contrôles Canvas et WebGL simulés.
- Rendu capturé à partir des tampons réels et contrôlé via GLES 2 llvmpipe : rampe, trou et tronc visibles. Vérification graphique de développement, pas une mesure de FPS sur iPhone.
- node tests/accounts.mjs : SQLite en mémoire, authentification, synchronisation, conflits, déconnexion et isolation OK ; node tests/offline.cjs : OK.
- Appareil iPhone physique et Safari natif non disponibles : jouabilité tactile et performance réelle à confirmer.
