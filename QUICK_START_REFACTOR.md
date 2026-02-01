# 🚀 Quick Flow Refactor - Guide de Démarrage Rapide

## ✅ Étapes Complétées

1. ✅ **package.json "Standard 2024"** créé à la racine
   - React 18.2.0
   - Vite 5.0.0
   - Zustand (state management)
   - Axios (HTTP client)
   - Framer Motion (animations)

2. ✅ **Dossier `legacy_src/`** créé et prêt à recevoir votre code ancien

3. ✅ **Workflow BMAD** créé : `.agent/workflows/quick-flow-refactor.md`

## 📋 Prochaines Étapes

### Étape A : Préparez votre code legacy

**Action requise** : Placez votre code ancien dans `./legacy_src/`

```powershell
# Exemple : Si votre ancien projet est dans C:\old-project\
# Copiez tout le contenu dans legacy_src/

Copy-Item -Path "C:\chemin\vers\ancien\projet\*" -Destination "C:\dev\AI-Refactor-Lab\legacy_src\" -Recurse
```

**Important** : Incluez l'ancien `package.json` si disponible !

### Étape B : Lancez le Quick Flow

**Option 1 - Via commande slash** :
```
/quick-flow-refactor
```

**Option 2 - Via prompt direct** :

Copiez-collez ce prompt exact dans votre chat :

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
   - Lance npm install puis npm run build pour valider

Commence maintenant.
```

### Étape C : Validation Post-Refactoring

Une fois le refactoring terminé, exécutez :

```powershell
# 1. Installer les dépendances
npm install

# 2. Vérifier qu'il n'y a pas d'erreurs de lint
npm run lint

# 3. Builder le projet
npm run build

# 4. Tester en dev
npm run dev
```

## 📊 Structure Attendue Après Refactoring

```
AI-Refactor-Lab/
├── package.json                 # ✅ Config moderne (React 18 + Vite)
├── legacy_src/                  # ✅ Code ancien (préservé)
│   ├── package.json
│   └── src/
├── src/                         # 🆕 Code refactorisé moderne
│   ├── components/              # Composants fonctionnels
│   ├── hooks/                   # Custom hooks
│   ├── services/                # API calls (axios)
│   ├── store/                   # State (zustand)
│   ├── utils/                   # Utilitaires
│   └── App.jsx                  # Point d'entrée
├── MIGRATION_REPORT.md          # 🆕 Rapport de migration
└── index.html                   # Entry point Vite
```

## ⚠️ Points d'Attention

1. **Ne touchez pas au code dans `legacy_src/`** - Il reste intact pour référence
2. **Le nouveau code va dans `src/`** - Généré automatiquement par l'IA
3. **Reviewing** - Vérifiez le `MIGRATION_REPORT.md` après le refactoring
4. **Dépendances** - Si une lib manque, l'IA proposera une alternative moderne

## 🆘 Besoin d'Aide ?

- Consultez `.agent/workflows/quick-flow-refactor.md` pour le workflow complet
- Utilisez `/bmad-help` pour débloquer une situation
- Lancez `/quick-flow-refactor` pour démarrer le processus

## 📝 Commandes Utiles

```powershell
# Voir la structure du projet
tree /F

# Lister les fichiers dans legacy_src
Get-ChildItem -Path .\legacy_src\ -Recurse

# Comparer les packages
Get-Content .\package.json
Get-Content .\legacy_src\package.json  # Si disponible
```

---

**Status actuel** : ✅ Prêt pour le refactoring
**Prochaine action** : Placez votre code legacy dans `./legacy_src/` puis lancez le prompt Orchestrator
