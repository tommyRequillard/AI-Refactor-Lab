---
description: Lance le Quick Flow de refactoring brownfield avec analyse de dépendances et migration automatique
---

# Quick Flow Refactor - Modernisation Brownfield

Ce workflow permet de refactoriser rapidement un projet legacy vers les standards modernes sans passer par les étapes Business/PM de BMAD.

## Prérequis

1. ✅ `package.json` racine configuré avec les technologies cibles (React 18, Vite, etc.)
2. ✅ Dossier `legacy_src/` contenant :
   - Le code source ancien
   - L'ancien `package.json` (recommandé)

## Étapes du workflow

### 1. Vérification de la structure

Vérifiez que la structure est correcte :
```
AI-Refactor-Lab/
├── package.json          # Configuration cible (React 18 + Vite)
├── legacy_src/           # Code legacy
│   ├── package.json      # Ancien package.json
│   └── src/             # Code source ancien
└── src/                 # Destination du code refactorisé (vide initialement)
```

### 2. Analyse des dépendances (Dependency Gap Analysis)

**Objectif** : Comparer les imports du code legacy avec les dépendances du `package.json` cible.

**Actions** :
- Scanner tous les fichiers dans `./legacy_src` pour extraire les imports
- Comparer avec les dépendances du `./package.json` racine
- Identifier les bibliothèques manquantes ou obsolètes
- Proposer des alternatives modernes (ex: `moment` → `date-fns` ou API native)

**⚠️ Règle critique** : Ne PAS inventer de modules. Utiliser uniquement :
- Les dépendances déjà dans le `package.json` cible
- Les alternatives natives JavaScript/React
- Les bibliothèques modernes bien maintenues

### 3. Plan de migration (Migration Plan)

**Objectif** : Lister les transformations nécessaires.

**Transformations courantes** :
- **Class Components** → **Functional Components + Hooks**
- **PropTypes** → **TypeScript types** (optionnel)
- **Webpack** → **Vite** (configuration)
- **CJS (`require`)** → **ESM (`import/export`)**
- **Anciens patterns** → **Patterns modernes** (ex: HOC → Custom Hooks)

**Output attendu** :
- Liste des fichiers à convertir avec priorité
- Stratégie de migration (big bang vs incrémentale)
- Risques identifiés

### 4. Exécution (Code Generation)

**⚠️ Mode Direct** : Pas de User Stories, génération directe du code refactorisé.

**Actions** :
- Créer la structure cible dans `./src/`
- Convertir fichier par fichier en appliquant les transformations
- Maintenir la logique métier identique
- Appliquer les best practices modernes (hooks, composition, etc.)

**Structure cible** :
```
src/
├── components/          # Composants React fonctionnels
├── hooks/              # Custom hooks extraits
├── utils/              # Utilitaires purs
├── services/           # Appels API (axios)
├── store/              # State management (zustand)
└── App.jsx             # Point d'entrée
```

### 5. Validation

**Tests de non-régression** :
- Comparer le comportement legacy vs refactorisé
- Vérifier que toutes les fonctionnalités sont préservées
- Tester le build Vite : `npm run build`
- Tester le dev server : `npm run dev`

### 6. Documentation des changements

Créer un fichier `MIGRATION_REPORT.md` avec :
- Liste des transformations appliquées
- Dépendances migrées/supprimées
- Breaking changes potentiels
- Points d'attention pour la review

## Prompt Orchestrator

Pour lancer ce workflow, utilisez ce prompt :

```
@Orchestrator MODE: MAINTENANCE / REFACTOR
Contexte : Opération de modernisation Brownfield.
Source : Fichiers dans ./legacy_src
Cible : Contraintes techniques du ./package.json racine (React 18, Vite)

TÂCHE : Lance une Tech Spec rapide avec :

1. **Dependency Gap Analysis** :
   - Compare imports dans ./legacy_src avec dépendances du package.json racine
   - Si lib manquante (ex: moment, lodash), propose alternative native ou moderne
   - ⚠️ Ne PAS halluciner de modules imaginaires

2. **Migration Plan** :
   - Liste fichiers à convertir (ex: Class Components → Functional Hooks)
   - Priorise par complexité et dépendances

3. **Execution** :
   - ⚠️ Ne génère pas de User Stories
   - Génère directement le code refactorisé dans ./src
   - Suit la structure moderne React 18 + Vite
   - Préserve la logique métier

4. **Validation** :
   - Produit un MIGRATION_REPORT.md avec tous les changements
   - Lance `npm install` puis `npm run build` pour valider

Commence maintenant.
```

## Notes importantes

- **Pas de scope creep** : Ne pas ajouter de nouvelles features, seulement refactoriser
- **Traçabilité** : Chaque transformation doit être documentée
- **Réversibilité** : Le code legacy reste intact dans `legacy_src/`
- **Validation continue** : Tester après chaque étape critique

## Résolution de problèmes

**Si dépendance manquante** :
1. Chercher alternative moderne
2. Ajouter au `package.json` cible
3. Documenter le choix dans MIGRATION_REPORT.md

**Si pattern non supporté** :
1. Isoler le pattern problématique
2. Proposer refactoring manuel
3. Documenter dans MIGRATION_REPORT.md

**Si tests échouent** :
1. Comparer comportement legacy vs refactorisé
2. Identifier la régression
3. Ajuster le code refactorisé
