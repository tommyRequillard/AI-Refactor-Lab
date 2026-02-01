# Skill: Performance Optimization Expert
**Trigger Phrases:** "Analyse la performance", "Optimise la vitesse", "Performance Profiler"

## Objectif
Analyser le code Frontend (React/JS) et Backend (WordPress/PHP) pour éliminer les goulots d'étranglement.

## Procédure d'Analyse (Step-by-Step)

### 1. React & JavaScript (Frontend)
- **Re-renders:** Scanne les composants React (`/src/components`). Si un composant n'utilise pas `React.memo`, `useMemo` ou `useCallback` et qu'il reçoit des props complexes, propose l'implémentation.
- **Lazy Loading:** Vérifie les routes et les imports d'images. Suggère `React.lazy` et `Suspense` pour le code splitting.
- **Boucles JS:** Identifie les boucles `for` ou `map` sur de grands tableaux qui pourraient bloquer le thread principal.
- **Bundle Size:** Vérifie les imports inutilisés (Tree Shaking).

### 2. WordPress (Backend)
- **Requêtes N+1:** Analyse le code PHP pour détecter des requêtes SQL dans des boucles `foreach`.
- **Transients:** Vérifie si les résultats de requêtes lourdes (API externes ou SQL complexes) sont mis en cache via `set_transient`.
- **Asset Loading:** Vérifie si `wp_enqueue_script` est utilisé correctement (in footer) pour ne pas bloquer le rendu.

### 3. Validation
- Pour chaque modification proposée, explique le gain de performance estimé (ex: "Réduit le temps de rendu de X ms").
