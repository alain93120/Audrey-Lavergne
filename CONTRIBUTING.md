# 🤝 Guide de Contribution

Merci de votre intérêt pour contribuer au projet Audrey Lavergne ! Ce document vous guidera à travers le processus de contribution.

## 📋 Table des matières

- [Code de conduite](#code-de-conduite)
- [Comment contribuer](#comment-contribuer)
- [Standards de code](#standards-de-code)
- [Processus de Pull Request](#processus-de-pull-request)
- [Conventions de commits](#conventions-de-commits)
- [Structure des branches](#structure-des-branches)

---

## 📜 Code de conduite

En participant à ce projet, vous acceptez de maintenir un environnement respectueux et professionnel. Toute forme de harcèlement, discrimination ou comportement inapproprié ne sera pas tolérée.

---

## 🚀 Comment contribuer

### 1. Fork et Clone

```bash
# Fork le dépôt sur GitHub
# Puis clone votre fork localement
git clone https://github.com/votre-username/audrey-lavergne.git
cd audrey-lavergne
```

### 2. Créer une branche

```bash
# Créer une branche pour votre fonctionnalité
git checkout -b feature/ma-nouvelle-fonctionnalite

# Ou pour un bugfix
git checkout -b fix/correction-bug
```

### 3. Faire vos modifications

- Écrivez du code propre et documenté
- Ajoutez des tests si applicable
- Suivez les standards de code (voir ci-dessous)

### 4. Commiter vos changements

```bash
git add .
git commit -m "feat: ajouter nouvelle fonctionnalité"
```

### 5. Pusher vers votre fork

```bash
git push origin feature/ma-nouvelle-fonctionnalite
```

### 6. Ouvrir une Pull Request

- Allez sur GitHub et ouvrez une Pull Request
- Remplissez le template de PR
- Attendez la revue de code

---

## 📝 Standards de code

### Frontend (JavaScript/React)

#### Linting et Formatting

```bash
# Linter le code
cd frontend
npx eslint src/

# Auto-fix des problèmes
npx eslint src/ --fix
```

#### Conventions

- **Nommage** : 
  - Composants : `PascalCase` (ex: `Navigation.jsx`)
  - Fonctions : `camelCase` (ex: `handleSubmit`)
  - Constantes : `UPPER_SNAKE_CASE` (ex: `API_URL`)
  
- **Structure de fichiers** :
  ```jsx
  // 1. Imports externes
  import React, { useState } from 'react';
  
  // 2. Imports internes
  import Navigation from '../components/Navigation';
  
  // 3. Composant
  const MaPage = () => {
    // Logique
    return <div>...</div>;
  };
  
  // 4. Export
  export default MaPage;
  ```

- **Props** : Toujours destructurer les props
  ```jsx
  // ✅ Bon
  const Button = ({ onClick, children }) => { ... }
  
  // ❌ Mauvais
  const Button = (props) => { ... }
  ```

### Backend (Python/FastAPI)

#### Linting et Formatting

```bash
# Formatter le code
cd backend
black .

# Linter le code
ruff check .

# Vérifier les types
mypy .
```

#### Conventions

- **Nommage** :
  - Fonctions : `snake_case` (ex: `get_appointment`)
  - Classes : `PascalCase` (ex: `AppointmentModel`)
  - Constantes : `UPPER_SNAKE_CASE` (ex: `MAX_RETRIES`)

- **Docstrings** : Toujours documenter les fonctions
  ```python
  def get_appointment(appointment_id: str) -> Appointment:
      """
      Récupère un rendez-vous par son ID.
      
      Args:
          appointment_id: L'identifiant unique du rendez-vous
          
      Returns:
          L'objet Appointment correspondant
          
      Raises:
          HTTPException: Si le rendez-vous n'existe pas
      """
      ...
  ```

- **Type hints** : Toujours typer les arguments et retours
  ```python
  # ✅ Bon
  async def create_user(name: str, email: str) -> User:
      ...
  
  # ❌ Mauvais
  async def create_user(name, email):
      ...
  ```

---

## 🔄 Processus de Pull Request

### Checklist avant de soumettre

- [ ] Le code compile sans erreurs
- [ ] Les tests passent
- [ ] Le code est linté et formatté
- [ ] La documentation est à jour
- [ ] Les commits suivent les conventions
- [ ] La branche est à jour avec `main`

### Template de Pull Request

```markdown
## Description

Brève description de ce que fait cette PR.

## Type de changement

- [ ] Bug fix
- [ ] Nouvelle fonctionnalité
- [ ] Breaking change
- [ ] Documentation

## Comment tester ?

1. Étape 1
2. Étape 2
3. ...

## Screenshots (si applicable)

## Checklist

- [ ] Mon code suit les standards du projet
- [ ] J'ai ajouté des tests
- [ ] J'ai mis à jour la documentation
- [ ] Tous les tests passent
```

### Processus de revue

1. **Revue automatique** : GitHub Actions vérifie le build et les tests
2. **Revue humaine** : Un mainteneur revoit le code
3. **Modifications** : Si demandées, effectuez les changements
4. **Merge** : Une fois approuvée, la PR sera mergée

---

## 📝 Conventions de commits

Nous utilisons [Conventional Commits](https://www.conventionalcommits.org/).

### Format

```
<type>(<scope>): <description>

[corps optionnel]

[footer optionnel]
```

### Types

- `feat`: Nouvelle fonctionnalité
- `fix`: Correction de bug
- `docs`: Documentation
- `style`: Formatage, point-virgules manquants, etc.
- `refactor`: Refactorisation du code
- `test`: Ajout de tests
- `chore`: Maintenance (dépendances, etc.)
- `perf`: Amélioration des performances
- `ci`: CI/CD

### Exemples

```bash
# Nouvelle fonctionnalité
git commit -m "feat(frontend): ajouter formulaire de contact"

# Correction de bug
git commit -m "fix(backend): corriger validation email"

# Documentation
git commit -m "docs: mettre à jour le README"

# Refactorisation
git commit -m "refactor(frontend): simplifier composant Navigation"

# Tests
git commit -m "test(backend): ajouter tests pour endpoints API"
```

---

## 🌿 Structure des branches

### Branches principales

- `main` : Branche de production (protégée)
- `develop` : Branche de développement (intégration continue)

### Branches de travail

- `feature/*` : Nouvelles fonctionnalités
  - Ex: `feature/blog-system`
  - Ex: `feature/user-authentication`

- `fix/*` : Corrections de bugs
  - Ex: `fix/login-error`
  - Ex: `fix/responsive-navbar`

- `docs/*` : Documentation
  - Ex: `docs/api-documentation`
  - Ex: `docs/contributing-guide`

- `refactor/*` : Refactorisation
  - Ex: `refactor/api-structure`
  - Ex: `refactor/frontend-components`

### Workflow Git

```bash
# 1. Créer une branche depuis develop
git checkout develop
git pull origin develop
git checkout -b feature/ma-fonctionnalite

# 2. Faire vos modifications et commits

# 3. Mettre à jour avec develop
git checkout develop
git pull origin develop
git checkout feature/ma-fonctionnalite
git rebase develop

# 4. Pusher et créer une PR
git push origin feature/ma-fonctionnalite
```

---

## 🐛 Signaler un bug

### Template d'issue

```markdown
**Description du bug**
Une description claire et concise du bug.

**Étapes pour reproduire**
1. Aller sur '...'
2. Cliquer sur '...'
3. Voir l'erreur

**Comportement attendu**
Ce qui devrait se passer.

**Comportement actuel**
Ce qui se passe réellement.

**Screenshots**
Si applicable, ajoutez des screenshots.

**Environnement**
- OS: [e.g. macOS 14.0]
- Navigateur: [e.g. Chrome 120]
- Version Node: [e.g. 18.17.0]
```

---

## 💡 Proposer une fonctionnalité

### Template d'issue

```markdown
**Problème à résoudre**
Description du problème ou du besoin.

**Solution proposée**
Comment vous proposez de résoudre ce problème.

**Alternatives considérées**
Autres solutions envisagées.

**Contexte supplémentaire**
Tout autre élément pertinent.
```

---

## ❓ Questions ?

Si vous avez des questions sur le processus de contribution :

1. **Consultez le README** : Des réponses sont peut-être déjà là
2. **Ouvrez une Discussion** : Sur GitHub Discussions
3. **Contactez l'équipe** : audreylavergne247@gmail.com

---

## 🙏 Remerciements

Merci d'avoir pris le temps de contribuer ! Votre aide est précieuse pour améliorer ce projet.

---

<div align="center">

**Happy Coding! 🚀**

</div>
