# DRIFTEZIKK · Édition Cimes

Cette bêta est issue de WebGL V2, révision `02df86daeee7246cf4ce468ee69cee3d8564a4c1`. Elle conserve les six modèles, les commandes, les modes de jeu, les livrées, les clés de progression et la vue de secours Canvas. Les sauvegardes restent liées à l’origine du site et au navigateur.

## Premier essai

Choisir **Les Cimes** dans le menu, puis **Jouer**. Pour retrouver l'ambiance de l'illustration, sélectionner la Zikk Classic bleue, la nuit, les reflets et la caméra WebGL 3D. La piste alterne terre et asphalte sur 6,496 km. L'altitude va de 1 280 à 1 730 m. Un seul tour suffit en chrono. Le gymkhana dure au maximum 240 s sur cette piste, 90 s sur les autres.

Les pentes modulent la vitesse. Les deux bosses peuvent déclencher un saut à partir de 185 unités de vitesse. Une réception sans contact récent sur la route donne 12 % de boost. En dehors des ponts et tunnels, une limite extérieure maintient la voiture dans la zone de jeu.

## Réglages

- **Collisions du décor** active les contacts avec les glissières, bornes, lampadaires, panneaux, troncs, rochers et autres obstacles solides. Désactiver cette option permet de retrouver la conduite antérieure sur les huit premières pistes.
- **Dégâts désactivés** laisse les éléments du décor se casser si les collisions sont actives. La carrosserie reste intacte.
- **Dégâts visuels** est le réglage de départ. Le choc peut déformer la zone touchée, faire tomber un pare-chocs, réduire l'éclairage ou provoquer de la fumée. Aucun malus moteur persistant.
- **Dégâts mécaniques** ajoute une réduction progressive de relance et de vitesse, plafonnée respectivement à 28 % et 19 % sur les paramètres moteur. Nouveau départ et nouvelle course réparent automatiquement la voiture et le décor, sans dépenser de ZikkCoins.
- **Qualité Auto** convient pour un premier essai mobile. La carte réside en mémoire. Les groupes de triangles entièrement hors champ peuvent être écartés. Ultra les soumet tous au GPU et autorise une résolution supérieure.

Les impacts utilisent trois disques par véhicule et des segments ou disques pour le décor. La déformation reste stylisée. Le replay conserve les dégâts et l'instant de rupture des objets. Les éclats, étincelles, fumées transitoires et traces anciennes ne sont pas tous enregistrés. La vue Canvas représente les dommages de façon simplifiée.

## Reproduire les essais

Exécuter depuis la racine du dépôt avec Node.js 24. Le test de comparaison utilise un fichier V2 de référence conservé à part.

```sh
mkdir -p tmp
git show 02df86daeee7246cf4ce468ee69cee3d8564a4c1:index.html > tmp/v2.html
node tests/offline.cjs
DZ_BENCH=1 DZ_CAPTURE=1 node tests/verify.cjs index.html tmp/v2.html
```

Le banc Node simule le DOM, les entrées, Web Audio et les appels WebGL. Les avertissements de repli Canvas sont attendus pour les scénarios sans WebGL. La vérification graphique complémentaire requiert Python, Pillow, EGL et OpenGL ES 2. Garder la capture portrait séparée du lot paysage.

```sh
export EGL_PLATFORM=surfaceless LIBGL_ALWAYS_SOFTWARE=1
python tests/egltest.py tmp/scene[0-9]*-draws.json tmp/sceneAuto-draws.json tmp/sceneCrash-draws.json
python tests/egltest.py tmp/scenePortrait-draws.json
cmp tmp/scene110.png tmp/sceneAuto.png
```

## Validation du 29 décembre 2026

- 48 états finaux identiques à V2 sur les huit circuits antérieurs et six météos fixes, avec les collisions du décor désactivées. Les mesures incluent position, vitesse, rapport, régime, score, boost et impacts.
- 54 combinaisons piste et météo fixe vérifiées avec un contexte simulé, six maillages de voitures intacts et endommagés, contrôles tactiles et capteur simulés en portrait et paysage. Démarrage en secours 2D et test de cache hors ligne réussis.
- Les neuf axes de piste sont dégagés. Vérification du rebond, des quatre types de décor cassable, de l'extinction des halos, de la réparation, des dégâts localisés et du retour arrière dans le replay.
- Un tour continu des Cimes au pas de 1/60 s, avec pilote scripté, dégâts mécaniques et météo dynamique, se termine en 163,47 s sans choc et sans sortie. Les deux surfaces, les six météos et un décollage ont été observés.
- Neuf images calculées avec Mesa GLES et llvmpipe, dont une en 390 × 844. Sur le virage 110, les captures 960 × 540 en Équilibré et Ultra sont identiques pixel pour pixel. Équilibré soumet 178 605 sommets en 16 appels contre 469 338 en 7 appels pour Ultra.

### Coût JavaScript mesuré en millisecondes

Le banc mesure la préparation des images dans Node avec WebGL simulé, sur 120 itérations après 25 de chauffe en 844 × 390. Le temps GPU, l'affichage du navigateur et les FPS sur appareil restent à mesurer.

| Circuit | V2 médiane | V2 p95 | Cimes médiane | Cimes p95 |
| --- | ---: | ---: | ---: | ---: |
| Vallon Mixte | 3,81 | 6,90 | 3,53 | 6,06 |
| Col des Épingles | 3,87 | 6,86 | 3,54 | 6,05 |
| Les Lacets du Zikk | 3,69 | 6,00 | 3,55 | 4,38 |
| Grand Toboggan | 3,83 | 6,60 | 3,46 | 4,52 |
| La Route des Cimes | — | — | 3,60 | 5,65 |

La première construction des Cimes a pris environ 356 ms dans ce banc. Le chargement initial, les changements de qualité, la neige dynamique et la pression mémoire en Ultra méritent une vérification sur téléphone. Le navigateur de prévisualisation était indisponible. Safari iOS, Chrome Android, l'audio réel, les permissions du gyroscope et la réouverture hors ligne depuis l'écran d'accueil demandent un essai sur appareil. Aucun changement de la branche principale.

