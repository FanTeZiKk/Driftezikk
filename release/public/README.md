# DRIFTEZIKK — diffusion web publique et candidat CrazyGames

Base contrôlée : main, V5 Expédition (blob index d56d090fb690054ed2d2c602734ffc21418ad086).
La branche principale ne change pas. Le jeu privé et ses comptes restent séparés.
Site de la bêta publique : https://driftezikk-officiel.giddyflour66.chatgpt.site

## Construire (depuis la racine du dépôt)

```sh
python3 release/public/build.py --root . --output build/public
python3 release/public/build.py --root . --output build/crazygames --channel crazygames
node release/public/test-reward.cjs
node release/public/test-physics.cjs build/public/index.html
node release/public/test-physics.cjs build/crazygames/index.html
(cd build/crazygames && python3 -m zipfile -c ../../DRIFTEZIKK-CrazyGames-candidate.zip index.html icon.svg)
```

Le ZIP doit contenir index.html à la racine (contrôler avec `python3 -m zipfile -l`).
La version publique ne demande aucun identifiant, n'utilise aucun service publicitaire actif, et sauvegarde la progression dans localStorage.
Les sauvegardes ne sont pas transférées entre domaines.

## Publicités web : activation interdite avant validation
- Demander l'accès H5 à Google AdSense : https://support.google.com/adsense/answer/1705831?hl=fr.
- Vérifier le domaine éligible et le compte éditeur, configurer la politique de confidentialité et une CMP conforme aux règles applicables.
- Intégrer le script officiel Ad Placement API avec l'identifiant éditeur réel, pas une valeur factice : https://support.google.com/adsense/answer/9955214
- L'intégration validée devra exposer window.DZGoogleAdsAllowed() qui retourne true uniquement si l'accès et les choix de confidentialité appropriés sont confirmés; window.adBreak doit être initialisé. Aucun script Google n'est chargé par le candidat actuel.
- Bonus : min(100, pièces de la course), une seule fois après la vidéo complète. Aucune vidéo lors de la conduite. Pas de récompense en cas de refus, erreur ou timeout. Aucun achat en argent réel.
- Économie locale seulement : avant de vendre des pièces/content, implémenter une économie validée côté serveur.

## CrazyGames
- Portail : https://developer.crazygames.com/
- SDK v3 officiel chargé seulement dans cette distribution. Init non bloquante côté logique, gameplayStart/Stop sur course active / pause / menu, requestAd('rewarded') uniquement en fin de course.
- Pas de publicités Google, de navigation vers la bêta privée, ni de service worker dans cette distribution.
- Candidat anglais : localisation statique et labels dynamiques; une revue de traduction complète reste nécessaire.
- Basic Launch : l'approbation et la monétisation ne sont pas garanties. Le SDK réel doit être vérifié dans le portail. Pour Full Launch, vérifier les exigences supplémentaires (Data module et comptes si applicables).
- Avant soumission : compléter le profil développeur, valider les conditions, préparer trois couvertures originales (1920×1080, 800×1200, 800×800), vidéo, métadonnées et instructions en anglais; vérifier les vues tuilées, le tactile, et le comportement SDK.
- Documentation : https://docs.crazygames.com/requirements/gameplay/ ; https://docs.crazygames.com/requirements/game-covers/ ; https://docs.crazygames.com/sdk/video-ads/.
- Description EN : Drive eight unlockable rally cars across fourteen routes. Drift for points, master mountain roads, leap across ravines and cross rivers. Earn coins, customize your garage, and challenge your best time.
- Controls EN : Arrow keys or WASD to steer/accelerate/brake; Space for handbrake, Shift for boost, P/Esc to pause. Touch controls and steering modes in Settings.

## Vérification réalisée 30/12/2026
- Construction web et candidat portail réussie ; V5 : 15 ravins franchis à vitesse élevée, 15 chutes à faible vitesse, 10 zones solides de départ/arrivée, et dégagement des roues des 8 véhicules validés, pour les 2 éditions.
- Tests simulés reward : refus/indisponibilité, consentement, cycle Google/CrazyGames, récompense unique et plafond, échec, timeout, restitution des commandes, aucun appel en course.
- Cache hors connexion simulé ; index, manifeste, icône et page info. Le relais d'aperçu navigateur était indisponible ; pas de QA visuelle ni de test iPhone réel. SDK publicitaire réel non testé. Pas de soumission réelle au portail.
- Après publication, vérification sur Chrome réel : accueil public, bouton Jouer, compte à rebours, chrono actif, pause puis retour menu observés. Pas d’erreur applicative dans ce parcours court (hors messages d'une extension du navigateur). Tests iPhone, vidéo réelle et SDK dans le portail restent à faire.
