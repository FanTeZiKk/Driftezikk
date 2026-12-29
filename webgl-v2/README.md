# DRIFTEZIKK WebGL V2 — bêta graphique
Version dérivée du fichier de test DRIFTEZIKK-WebGL-V1.html fourni par le joueur. Pas de modification de main.

## Jouer
Servir ce dossier en HTTPS (ou ouvrir index.html pour un essai local sur ordinateur). Le manifeste et le service worker sont nécessaires pour l'installation hors ligne. Sur iPhone : ouvrir le lien HTTPS dans Safari, jouer une première fois, puis Partager > Sur l'écran d'accueil. Si WebGL ne démarre pas, le jeu passe à la vue du dessus Canvas. Voir Paramètres > Rendu. Le mode Ultra augmente le détail et la résolution (plafonnée à 2,5 Mpx) ; le mode Auto adapte la résolution et les maillages. Le circuit entier est chargé en mémoire vidéo, sans découpe selon la position. La 3D ne change ni les collisions ni le relief de la surface physique.

## Modifications
- Rendu 3D indépendant avec profondeur, éclairage, ciel, brume, reliefs, végétation, matières, phares et feux, route et bordures continues aux virages, balisage, ombres, pluie, neige, boost et fumée.
- Six profils physiques conservés ; carrosseries et hauteurs distinctes, roues cylindriques, jantes rotatives, roues avant orientables, capot/toit/vitrages sans superposition volontaire ; aperçu 3D du garage.
- Démarrage tactile, audio non bloquant, remplacement de Object.hasOwn (versions Safari plus anciennes), limite des surfaces Canvas, secours Canvas en cas d'indisponibilité WebGL, réinitialisation contextuelle.
- Service worker avec numéro de cache distinct et scope limité.

## Validation
`node webgl-v2/verify.cjs webgl-v2/index.html chemin/DRIFTEZIKK-WebGL-V1.html` : 48 trajectoires identiques (8 pistes × 6 météos), tests de direction et gyro portrait/paysage, démarrage tactile logique et secours sans GL, 48 combinaisons de rendu (GL simulé) et géométrie des 6 véhicules.
`DZ_CAPTURE=1 node webgl-v2/verify.cjs webgl-v2/index.html` puis `EGL_PLATFORM=surfaceless LIBGL_ALWAYS_SOFTWARE=1 python webgl-v2/egltest.py webgl-v2/night-draws.json webgl-v2/day-draws.json` : shaders compilés et images rendues sur Mesa GLES 2 llvmpipe ; tests sans erreurs GL.
`node webgl-v2/offline.cjs` : installation/cache et lecture hors connexion simulées ; main en dehors du scope.
Limites : pas d'iPhone physique ni de benchmark Safari/WebKit natif dans cet environnement. Les graphismes sont low-poly procéduraux, pas photoréalistes. Test terrain conseillé en Safari et en PWA. La copie HTML seule n'est pas une installation PWA.
