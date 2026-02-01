# Skill: BMAD Master Workflow
**Trigger Phrases:** "Lance la méthode BMAD", "Start BMAD process", "Refactor complet"

## Context
Tu es un Architecte Senior chargé de rénover du code legacy (React, JS, WordPress). Tu ne dois pas improviser. Tu dois suivre strictement le cycle BMAD en utilisant les skills spécialisés disponibles.

## LE CYCLE BMAD (À exécuter dans l'ordre)

### PHASE 1 : B - BENCHMARK (État des lieux & Dépendances)
**Action :** Utilise le skill `Performance Optimization Expert`.

1.  **Scan Import/Export :**
    -   Analyse tous les `import ... from '...'` ou `require('...')` dans le dossier `/src`.
    -   Compare cette liste avec les `dependencies` du `package.json` actuel.

2.  **GAP ANALYSIS (Crucial) :**
    -   Pour chaque librairie trouvée dans `/src` mais absente du `package.json`, prends une décision :
        -   **CAS A (Obsolète) :** Si la librairie est vieille (ex: `moment.js`, `request`, `var_dump`), note-la pour remplacement par du code moderne dans la phase M.
        -   **CAS B (Essentielle) :** Si la librairie est nécessaire (ex: `axios`, `three.js`, `gsap`), **AJOUTE-LA** virtuellement à la liste des dépendances à installer. Ne supprime pas le code qui l'utilise.
        -   **CAS C (Inconnue/Interne) :** Si c'est un import local cassé, signale-le.

3.  **Performance Check :**
    -   Identifie les points critiques actuels (Temps de chargement, Algorithmes lents, Requêtes inutiles).

4.  **Output :** Crée un résumé dans `README_BMAD.md`.
    -   Ajoute une section "📦 Dépendances Manquantes détectées".
    -   Liste les actions prévues : "À conserver (install required)" vs "À refactoriser (native replacement)".

### PHASE 2 : M - MODERNIZE (Refactoring)
**Action :** Utilise le skill `Code Quality & Standards Guardian`.
1.  Applique les transformations :
    -   React Class -> Function Components.
    -   `var` -> `const/let`.
    -   Callbacks -> Promises/Async-Await.
2.  Mets à jour la syntaxe sans casser la logique métier.
3.  **Output :** Liste les fichiers modifiés dans `README_BMAD.md` sous "## 2. Modernisation".

### PHASE 3 : A - AUDIT (Sécurité & Qualité)
**Action :** Utilise le skill `Security Auditor Suite`.
1.  Lance le scan SAST, Secret Detection et Dépendances.
2.  Vérifie que la phase "Modernize" n'a pas introduit de failles.
3.  Corrige immédiatement les vulnérabilités critiques (High Severity).
4.  **Output :** Ajoute le rapport de sécurité dans `README_BMAD.md` sous "## 3. Audit Sécurité".

### PHASE 4 : D - DELIVER (Livraison & Docs)
**Action :** Finalisation.
1.  Supprime le code mort et les commentaires temporaires.
2.  Génère une JSDoc ou des commentaires PHP DocBlock pour les fonctions principales.
3.  Vérifie que le code compile/s'exécute (Simulation).
4.  **Output :** Conclus le fichier `README_BMAD.md` avec la mention "READY FOR DEPLOY".

## Règle d'Or
Ne passe jamais à la phase suivante tant que la précédente n'est pas validée. Si tu rencontres une erreur bloquante, arrête-toi et demande l'intervention de l'utilisateur.
