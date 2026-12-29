---
name: game-testing
description: Tests et non-régression pour DRIFTEZIKK.
---
# Tests et non-régression

## Déclenchement
Tests et non-régression : consulter ce guide avant toute intervention concernée.

## Diagnostic
Établir une référence reproductible avant modification; relever version, circuit, météo, mode et entrées.

## Méthode
Vérifier syntaxe JS, erreurs console, quatre circuits, chrono/drift pur/sans fin, paramètres, sauvegardes, contrôles et audio. Utiliser graines et entrées déterministes lorsque possible; comparer état et captures. Ne pas confondre test statique et test navigateur.

## Validation
Documenter commandes, résultats, écarts, tests non exécutés et risques; bloquer la fusion en cas de régression non acceptée.

## Règle commune
Appliquer AGENTS.md. Ne pas modifier le gameplay sans accord; signaler les limites et mesures manquantes.
