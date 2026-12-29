---
name: canvas-performance
description: Optimisation Canvas 2D et fluidité pour DRIFTEZIKK.
---
# Optimisation Canvas 2D et fluidité

## Déclenchement
Optimisation Canvas 2D et fluidité : consulter ce guide avant toute intervention concernée.

## Diagnostic
Mesurer les temps de frame avant/après sur les quatre circuits; distinguer CPU, rendu et allocations.

## Méthode
Mettre en cache Path2D, textures, minimap et géométrie statique; invalider les caches lors des changements de circuit ou de taille. Éviter les allocations dans la boucle requestAnimationFrame; limiter le dessin hors champ. Préserver les coordonnées monde, le zoom et les motifs de prairie.

## Validation
Comparer captures à caméra identique, FPS médian et p95 des temps de frame; ne pas annoncer de gain non mesuré.

## Règle commune
Appliquer AGENTS.md. Ne pas modifier le gameplay sans accord; signaler les limites et mesures manquantes.
