# Legacy Source Code

## Purpose
Ce dossier contient le code source **ancien** (legacy) qui doit être refactorisé vers les standards modernes définis dans le `package.json` racine.

## Instructions d'utilisation

1. **Placez votre ancien code ici** :
   - Copiez tous vos fichiers source legacy dans ce dossier
   - Incluez l'ancien `package.json` si disponible
   - Conservez la structure de dossiers originale

2. **Structure attendue** :
   ```
   legacy_src/
   ├── package.json        # Ancien package.json (si disponible)
   ├── src/               # Code source ancien
   ├── components/        # Composants legacy
   └── ...                # Autres dossiers du projet legacy
   ```

3. **Analyse automatique** :
   - L'Orchestrator BMAD analysera automatiquement ce dossier
   - Il comparera les dépendances avec le nouveau `package.json`
   - Il générera un plan de migration vers React 18 + Vite

## Prochaine étape
Une fois votre code legacy placé ici, utilisez le prompt Orchestrator pour lancer le refactoring automatique.
