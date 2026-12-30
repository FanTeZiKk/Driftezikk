# DRIFTEZIKK V2.0.0 bêta 1

## Lancer le jeu

Décompresse l’archive dans un dossier distinct. Sur ordinateur, ouvre index.html pour jouer en solo. Pour tester toutes les fonctions, utilise Node.js 24 et lance `node server.mjs` dans le dossier. Ouvre ensuite [le jeu local](http://127.0.0.1:8080/). Le serveur utilise uniquement les modules intégrés à Node.js.

Pour un iPhone sur le même Wi-Fi privé, lance `HOST=0.0.0.0 node server.mjs` sur macOS ou Linux. Sur PowerShell, exécute `$env:HOST="0.0.0.0"` puis `node server.mjs`. Dans Safari, ouvre http://ADRESSE-IP-DU-PC:8080/ avec l’adresse locale du PC. Arrête le serveur avec Ctrl+C après le test. Le mode hors connexion et le gyroscope peuvent exiger HTTPS. Pour un hébergement statique séparé en HTTPS, dépose uniquement index.html, icon.svg, manifest.webmanifest et sw.js. La connexion communautaire nécessite le serveur.

## Essayer la mise à jour

- **Horizon → Exploration libre**. La carte et ses événements nécessitent WebGL. Les losanges turquoise signalent les points d’intérêt. Touche le nom affiché à proximité. Le garage central ouvre l’atelier et termine la balade. À l’ouest, le point de service répare la voiture et un drift de 20 m rapporte 100 pièces une fois. Cherche les huit cristaux dorés, le raccourci en terre, les tremplins et le parking sous la dalle végétalisée au sud-ouest. Les circuits se chargent séparément.
- **Éditeur de sprint**. Touche la carte pour placer 2 à 24 portes sur les routes. La première lance le chrono. Le bouton ↶ retire la dernière porte. Le tracé se sauvegarde sur cet appareil. Toute modification efface son record.
- **Cup**. Trois manches contre trois rivaux sans contact. Les adversaires suivent la route à une allure calculée selon les virages et la surface. Les places rapportent 10, 7, 4 ou 1 point. À partir de 21 points, équipe Aurora depuis Horizon. Le mode Contre IA reprend le circuit sélectionné hors expédition.
- **Garage**. Déplie la ligne du moteur. Les trois profils de chaque voiture sont mémorisés séparément. Rally d’origine garde la conduite précédente. Le bouton de réinitialisation restaure le profil affiché. Sur le banc, la courbe orange indique la puissance relative et la turquoise le couple simulé. Le pourcentage exprime le coefficient d’accélération par rapport à la Classic d’origine. Active le son et touche Moteur pour écouter la voiture pendant 4,5 secondes en déplaçant le curseur.
- **Réglages → Apex**. Essaie les trois vues, le champ de vision, le recul de caméra et les plafonds de fréquence. La simulation reste à 60 pas par seconde. Le réglage 30 limite aussi la résolution 3D. La fréquence réelle dépend de l’écran, du navigateur et du matériel.
- **Pause → Photo**. Tourne autour du véhicule, ajuste le zoom et la hauteur, puis touche PNG. La capture utilise le rendu 3D sans interface.
- **Défi quotidien**. Termine le chrono du jour avec la météo imposée et le score demandé pour gagner 75 pièces supplémentaires une fois par date locale.

## Session communautaire de test

Sur deux appareils reliés au même serveur, choisis le même circuit en chrono, ouvre Horizon puis En ligne et touche Connexion. Referme Horizon et lance la course sur chaque appareil. Les départs sont indépendants. Les positions des autres joueurs s’affichent sans collisions. Un retour au menu déconnecte la session.

Le serveur conserve les cinq meilleurs chronos déclarés et leurs trajectoires dans runs.json. Le premier fantôme est chargé à la connexion. Les positions en direct expirent après quelques secondes. Les temps ne sont pas certifiés, il n’y a ni comptes distants, ni anti-triche, ni synchronisation des pièces. Réserve ce serveur à un test privé. Ne publie pas runs.json. Un service public demanderait notamment un hébergement HTTPS, un contrôle des résultats et des protections contre les abus.

## Validation

Tests de logique avec DOM, WebGL et audio simulés. Comparaison de 48 trajectoires à réglages d’origine avec collisions de décor désactivées. Vérification des caméras sur 14 parcours, du championnat, du garage, de la photo, de l’éditeur et des primes. Quatre scènes rendues avec OpenGL ES logiciel. Test HTTP local de deux clients, séparation des circuits et stockage d’un fantôme. Restent à valider sur matériel réel le son, le tactile, les performances, le cache hors connexion et l’ergonomie sur petit écran.
