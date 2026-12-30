# DRIFTEZIKK V2.0.0 bêta 2 · Pelican Bay

## Lancer le jeu

Décompresse l’archive dans un dossier distinct. Sur ordinateur, ouvre index.html pour jouer en solo. Pour tester toutes les fonctions, utilise Node.js 24 et lance `node server.mjs` dans le dossier. Ouvre ensuite [le jeu local](http://127.0.0.1:8080/). Le serveur utilise uniquement les modules intégrés à Node.js.

Pour un iPhone sur le même Wi-Fi privé, lance `HOST=0.0.0.0 node server.mjs` sur macOS ou Linux. Sur PowerShell, exécute `$env:HOST="0.0.0.0"` puis `node server.mjs`. Dans Safari, ouvre http://ADRESSE-IP-DU-PC:8080/ avec l’adresse locale du PC. Arrête le serveur avec Ctrl+C après le test. Le mode hors connexion et le gyroscope peuvent exiger HTTPS. Pour un hébergement statique séparé en HTTPS, dépose uniquement index.html, icon.svg, manifest.webmanifest et sw.js. La connexion communautaire nécessite le serveur.

## Pelican Bay

Ouvre **Horizon**, touche une zone de la carte ou sélectionne son nom, puis choisis **Exploration libre** (*Free drive* en anglais). Utilise WebGL pour profiter du décor en 3D. Dans le menu de pause, la flèche ↝ permet de rejoindre la zone suivante hors sprint.

| Départ | À essayer |
| --- | --- |
| Festival | Relie les cercles en drift puis prends le tremplin. Ralentis près du garage pour accéder à l’atelier et terminer la balade. |
| Double drift | Tiens une glisse de 20 m en une seule fois pour gagner 100 pièces la première fois. Tu peux aussi réparer la voiture à proximité. |
| Carrière | Depuis le départ, accélère tout droit avec la Classic. Vise l’anneau doré et soigne ta réception. |
| Marina | Slalome entre les conteneurs et saute le long des quais. |
| Village alpin | Cherche les épingles à l’ouest du clocher. |
| Aérodrome | Profite de la piste dégagée pour battre ton record de distance en saut. |
| Slalom | Passe les six portes en moins de 25 secondes dans le sens de ton choix pour marquer 400 points. |

- **Sauts** — Les 17 tremplins orange se prennent des deux côtés. Les sauts d’au moins 8 m avec une réception sans choc rapportent jusqu’à 300 points. Traverser un des quatre anneaux en vol ajoute 200 points à la réception.
- **Turbo** — Tu démarres avec 25 % de charge. Les 19 bandes bleues sont facultatives et ajoutent 38 points de jauge, dans la limite de 100 %. Repasse après huit secondes pour en profiter à nouveau. Dès 18 %, touche BOOST pour activer le turbo ou maintiens Maj au clavier. Freiner coupe le turbo. Sur les circuits aussi, les recharges se trouvent sur les côtés.
- **Exploration** — Les huit cristaux valent 25 pièces chacun à la première collecte. Ralentis près d’un drapeau et touche le nom du circuit pour le rejoindre.
- **Éditeur de sprint** — Touche la carte pour placer 2 à 24 portes, même hors route. La première lance le chrono. Le bouton ↶ retire la dernière porte. Le tracé se sauvegarde sur cet appareil. Toute modification efface son record. La nouvelle carte utilise une sauvegarde séparée pour les sprints. Les tracés de la première bêta ne sont pas repris.

## Autres modes et réglages

- **Cup**. Trois manches contre trois rivaux sans contact. Les adversaires suivent la route à une allure calculée selon les virages et la surface. Les places rapportent 10, 7, 4 ou 1 point. À partir de 21 points, équipe Aurora depuis Horizon. Le mode Contre IA reprend le circuit sélectionné hors expédition.
- **Garage**. Déplie la ligne du moteur. Les trois profils de chaque voiture sont mémorisés séparément. Rally d’origine garde la conduite précédente. Le bouton de réinitialisation restaure le profil affiché. Sur le banc, la courbe orange indique la puissance relative et la turquoise le couple simulé. Le pourcentage exprime le coefficient d’accélération par rapport à la Classic d’origine. Active le son et touche Moteur pour écouter la voiture pendant 4,5 secondes en déplaçant le curseur.
- **Réglages → Apex**. Essaie les trois vues, le champ de vision, le recul de caméra et les plafonds de fréquence. La simulation reste à 60 pas par seconde. Le réglage 30 limite aussi la résolution 3D. La fréquence réelle dépend de l’écran, du navigateur et du matériel.
- **Pause → Photo**. Tourne autour du véhicule, ajuste le zoom et la hauteur, puis touche PNG. La capture utilise le rendu 3D sans interface.
- **Défi quotidien**. Termine le chrono du jour avec la météo imposée et le score demandé pour gagner 75 pièces supplémentaires une fois par date locale.

## Session communautaire de test

Sur deux appareils reliés au même serveur, choisis le même circuit en chrono, ouvre Horizon puis En ligne et touche Connexion. Referme Horizon et lance la course sur chaque appareil. Les départs sont indépendants. Les positions des autres joueurs s’affichent sans collisions. Un retour au menu déconnecte la session.

Le serveur conserve les cinq meilleurs chronos déclarés et leurs trajectoires dans runs.json. Le premier fantôme est chargé à la connexion. Les positions en direct expirent après quelques secondes. Les temps ne sont pas certifiés, il n’y a ni comptes distants, ni anti-triche, ni synchronisation des pièces. Réserve ce serveur à un test privé. Ne publie pas runs.json. Un service public demanderait notamment un hébergement HTTPS, un contrôle des résultats et des protections contre les abus.

## Validation

Les tests de logique utilisent un DOM, un contexte WebGL et un moteur audio simulés. Les 48 trajectoires de référence sur huit circuits et six météos aboutissent au même état que dans la bêta 1 avec les collisions de décor désactivées. Les essais couvrent aussi les caméras sur 14 parcours, le championnat, le garage, la photo, l’éditeur et les primes.

Sur Pelican Bay, 255 approches de tremplin simulées couvrent cinq vitesses et trois angles, y compris les passages lents et la marche arrière. Les essais vérifient les 19 recharges et le passage au centre des pistes près des 76 recharges de course. Six scènes ont été rendues en portrait et en paysage avec OpenGL ES logiciel, sans l’interface. Le test HTTP local couvre deux clients, la séparation des circuits et le stockage d’un fantôme.

Il reste à vérifier dans un navigateur sur téléphone la fluidité réelle, le son, le tactile, le cache hors connexion et la lisibilité de l’interface.
