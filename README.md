# 🌸 Audrey Lavergne - Site Professionnel

Site web professionnel d'Audrey Lavergne, Maître Reiki et Formatrice spécialisée en développement des compétences émotionnelles et relationnelles en entreprise.

[![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4.5-47A248?logo=mongodb)](https://www.mongodb.com/)

---

## 📋 Table des matières

- [À propos](#-à-propos)
- [Fonctionnalités](#-fonctionnalités)
- [Architecture technique](#-architecture-technique)
- [Prérequis](#-prérequis)
- [Installation](#-installation)
- [Lancement local](#-lancement-local)
- [Structure du projet](#-structure-du-projet)
- [Scripts disponibles](#-scripts-disponibles)
- [Technologies utilisées](#-technologies-utilisées)
- [Déploiement](#-déploiement)
- [Tests](#-tests)
- [Contribution](#-contribution)
- [Licence](#-licence)
- [Contact](#-contact)

---

## 🌟 À propos

Ce projet est le site web professionnel d'**Audrey Lavergne**, proposant :

- 🧘 **Formations en entreprise** : Développement des compétences émotionnelles et relationnelles
- ⚡ **Séances de Reiki Usui** : Pratique et enseignement depuis 2016
- 📚 **Ateliers pour particuliers** : Développement personnel et bien-être
- 📅 **Prise de rendez-vous en ligne** : Formulaire de contact et réservation

### Objectif du projet

Fournir une plateforme moderne, responsive et accessible pour présenter les services d'Audrey Lavergne et permettre aux clients de prendre rendez-vous facilement.

---

## ✨ Fonctionnalités

### Actuellement implémentées

- ✅ **Page d'accueil** avec présentation et formulaire de prise de rendez-vous
- ✅ **Page À propos** avec parcours professionnel et certifications
- ✅ **Page Reiki** avec détails sur la pratique et les formations
- ✅ **Page Formations Entreprises** avec offres détaillées
- ✅ **Page Ateliers Particuliers** avec modalités pratiques
- ✅ **Page Coordonnées** avec informations de contact
- ✅ **Navigation moderne** avec menu responsive
- ✅ **Design moderne** avec palette de couleurs contemporaine (gradients indigo-purple-pink)
- ✅ **Composants UI** basés sur Shadcn/ui et Radix UI

### En développement / À venir

- 🔄 **Backend fonctionnel** pour gestion des rendez-vous
- 🔄 **Intégration email** pour notifications automatiques
- 🔄 **Blog** pour articles et actualités
- 🔄 **Espace membre** pour contenus privés
- 🔄 **Galerie photos** pour événements et formations

---

## 🏗️ Architecture technique

### Vue d'ensemble

```
┌─────────────────────────────────────────────────────┐
│                   CLIENT (Browser)                   │
└─────────────────────┬───────────────────────────────┘
                      │
                      │ HTTPS
                      ▼
┌─────────────────────────────────────────────────────┐
│              FRONTEND (React SPA)                    │
│  • React 19 + React Router                          │
│  • TailwindCSS + Shadcn/ui                          │
│  • Axios pour requêtes API                          │
└─────────────────────┬───────────────────────────────┘
                      │
                      │ REST API (/api/*)
                      ▼
┌─────────────────────────────────────────────────────┐
│              BACKEND (FastAPI)                       │
│  • Python 3.11+                                     │
│  • Endpoints REST                                   │
│  • Validation Pydantic                              │
└─────────────────────┬───────────────────────────────┘
                      │
                      │ MongoDB Driver (Motor)
                      ▼
┌─────────────────────────────────────────────────────┐
│              DATABASE (MongoDB)                      │
│  • Collections: appointments, users, etc.           │
└─────────────────────────────────────────────────────┘
```

### Stack technique complète

| Couche | Technologies |
|--------|-------------|
| **Frontend** | React 19, React Router v7, TailwindCSS 3.4, Shadcn/ui, Lucide Icons |
| **Backend** | FastAPI 0.110, Pydantic, Motor (async MongoDB driver) |
| **Base de données** | MongoDB 4.5+ |
| **Styling** | TailwindCSS, CSS Modules, Gradients modernes |
| **Forms** | React Hook Form, Zod validation |
| **Build** | Craco, Webpack |
| **Package Manager** | Yarn 1.22.22 |

---

## 📦 Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js** : v18.0.0 ou supérieur ([Télécharger](https://nodejs.org/))
- **Yarn** : v1.22.0 ou supérieur (`npm install -g yarn`)
- **Python** : v3.11 ou supérieur ([Télécharger](https://www.python.org/))
- **MongoDB** : v4.5 ou supérieur ([Télécharger](https://www.mongodb.com/try/download/community))
- **Git** : Pour cloner le dépôt ([Télécharger](https://git-scm.com/))

### Vérifier les installations

```bash
node --version    # v18.0.0 ou supérieur
yarn --version    # 1.22.0 ou supérieur
python --version  # Python 3.11 ou supérieur
mongod --version  # db version v4.5 ou supérieur
```

---

## 🚀 Installation

### 1. Cloner le dépôt

```bash
git clone https://github.com/votre-username/audrey-lavergne.git
cd audrey-lavergne
```

### 2. Installation du Frontend

```bash
cd frontend
yarn install
```

### 3. Installation du Backend

```bash
cd ../backend
python -m venv venv
source venv/bin/activate  # Sur Windows : venv\Scripts\activate
pip install -r requirements.txt
```

### 4. Configuration des variables d'environnement

#### Frontend (`.env`)

```bash
cd frontend
cp .env.example .env
```

Contenu de `frontend/.env` :
```env
REACT_APP_BACKEND_URL=http://localhost:8001
```

#### Backend (`.env`)

```bash
cd backend
cp .env.example .env
```

Contenu de `backend/.env` :
```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=audrey_lavergne
SECRET_KEY=votre_secret_key_ici
ENVIRONMENT=development
```

### 5. Initialiser la base de données

```bash
# Démarrer MongoDB
mongod

# Dans un autre terminal
mongo
> use audrey_lavergne
> db.createCollection("appointments")
> db.createCollection("users")
> exit
```

---

## 💻 Lancement local

### Démarrer tous les services

#### Option 1 : Avec Supervisor (recommandé)

```bash
# Depuis la racine du projet
sudo supervisorctl restart all
```

Supervisor gère automatiquement :
- Frontend sur `http://localhost:3000`
- Backend sur `http://localhost:8001`
- Hot reload activé pour les deux

#### Option 2 : Démarrage manuel

**Terminal 1 - Frontend :**
```bash
cd frontend
yarn start
# Application disponible sur http://localhost:3000
```

**Terminal 2 - Backend :**
```bash
cd backend
source venv/bin/activate
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
# API disponible sur http://localhost:8001
# Documentation Swagger : http://localhost:8001/docs
```

**Terminal 3 - MongoDB :**
```bash
mongod
# Base de données sur localhost:27017
```

### Vérifier que tout fonctionne

1. **Frontend** : Ouvrir http://localhost:3000
2. **Backend** : Ouvrir http://localhost:8001/docs (Swagger UI)
3. **Test API** : 
   ```bash
   curl http://localhost:8001/api/
   # Réponse attendue : {"message": "Hello World"}
   ```

---

## 📁 Structure du projet

```
audrey-lavergne/
│
├── frontend/                    # Application React
│   ├── public/                  # Fichiers statiques
│   │   ├── index.html
│   │   └── favicon.ico
│   ├── src/
│   │   ├── components/          # Composants réutilisables
│   │   │   ├── ui/              # Composants Shadcn/ui
│   │   │   ├── Header.jsx       # Ancien header (non utilisé)
│   │   │   └── Navigation.jsx   # Navigation actuelle
│   │   ├── pages/               # Pages principales
│   │   │   ├── Home.jsx         # Page d'accueil + formulaire RDV
│   │   │   ├── AudreyLavergne.jsx    # À propos
│   │   │   ├── Reiki.jsx        # Page Reiki
│   │   │   ├── FormationsEntreprises.jsx
│   │   │   ├── AteliersParticuliers.jsx
│   │   │   └── Coordonnees.jsx  # Contact
│   │   ├── App.js               # Point d'entrée + routing
│   │   ├── App.css              # Styles globaux
│   │   ├── index.js             # Montage React
│   │   └── index.css            # Styles Tailwind
│   ├── package.json             # Dépendances frontend
│   ├── tailwind.config.js       # Configuration Tailwind
│   └── craco.config.js          # Configuration build
│
├── backend/                     # API FastAPI
│   ├── server.py                # Point d'entrée FastAPI
│   ├── requirements.txt         # Dépendances Python
│   └── .env                     # Variables d'environnement
│
├── tests/                       # Tests (à développer)
│   └── __init__.py
│
├── .gitignore                   # Fichiers ignorés par Git
├── README.md                    # Ce fichier
└── test_result.md               # Protocole de test
```

---

## 📜 Scripts disponibles

### Frontend

```bash
cd frontend

# Démarrer en mode développement (hot reload)
yarn start

# Builder pour la production
yarn build

# Lancer les tests
yarn test

# Linter le code
npx eslint src/
```

### Backend

```bash
cd backend

# Démarrer le serveur (mode développement)
uvicorn server:app --reload

# Démarrer en production
uvicorn server:app --host 0.0.0.0 --port 8001

# Lancer les tests
pytest

# Formatter le code
black .

# Linter le code
ruff check .
```

---

## 🛠️ Technologies utilisées

### Frontend

| Package | Version | Usage |
|---------|---------|-------|
| **React** | 19.0.0 | Framework UI |
| **React Router** | 7.5.1 | Navigation SPA |
| **TailwindCSS** | 3.4.17 | Framework CSS utility-first |
| **Shadcn/ui** | Latest | Composants UI accessibles |
| **Radix UI** | Latest | Primitives UI headless |
| **Lucide React** | 0.507.0 | Icônes modernes |
| **Axios** | 1.8.4 | Client HTTP |
| **React Hook Form** | 7.56.2 | Gestion des formulaires |
| **Zod** | 3.24.4 | Validation de schémas |
| **Date-fns** | 4.1.0 | Manipulation de dates |

### Backend

| Package | Version | Usage |
|---------|---------|-------|
| **FastAPI** | 0.110.1 | Framework web async |
| **Uvicorn** | 0.25.0 | Serveur ASGI |
| **Motor** | 3.3.1 | Driver MongoDB async |
| **Pydantic** | 2.6.4+ | Validation de données |
| **PyJWT** | 2.10.1+ | Gestion des tokens JWT |
| **Passlib** | 1.7.4+ | Hachage de mots de passe |
| **Python-dotenv** | 1.0.1+ | Variables d'environnement |

### DevOps (à mettre en place)

- **GitHub Actions** : CI/CD
- **Docker** : Containerisation
- **Vercel / Netlify** : Hébergement frontend
- **Railway / Fly.io** : Hébergement backend

---

## 🚢 Déploiement

### Déploiement Frontend (Vercel - recommandé)

1. **Installer Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Déployer**
   ```bash
   cd frontend
   vercel
   ```

3. **Configuration automatique détectée** :
   - Framework : Create React App
   - Build Command : `yarn build`
   - Output Directory : `build`

### Déploiement Backend (Railway - recommandé)

1. **Créer un compte sur Railway.app**

2. **Connecter le dépôt GitHub**

3. **Configurer les variables d'environnement** :
   ```env
   MONGO_URL=mongodb+srv://...
   DB_NAME=audrey_lavergne_prod
   SECRET_KEY=...
   ENVIRONMENT=production
   ```

4. **Railway détecte automatiquement** :
   - Start Command : `uvicorn server:app --host 0.0.0.0 --port $PORT`

### Déploiement MongoDB (MongoDB Atlas)

1. **Créer un cluster gratuit sur [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)**

2. **Récupérer l'URL de connexion**

3. **Mettre à jour `MONGO_URL` dans les variables d'environnement**

---

## 🧪 Tests

### État actuel

⚠️ **Couverture de tests : 0%**

Le dossier `/tests` existe mais ne contient aucun test fonctionnel.

### Plan de tests à implémenter

#### Tests Frontend (Jest + React Testing Library)

```bash
cd frontend

# Créer un fichier de test
cat > src/pages/Home.test.jsx << 'EOF'
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Home from './Home';

test('renders home page with appointment form', () => {
  render(
    <BrowserRouter>
      <Home />
    </BrowserRouter>
  );
  const heading = screen.getByText(/Prendre Rendez-vous/i);
  expect(heading).toBeInTheDocument();
});
EOF

# Lancer les tests
yarn test
```

#### Tests Backend (Pytest)

```bash
cd backend

# Créer un fichier de test
cat > tests/test_api.py << 'EOF'
from fastapi.testclient import TestClient
from server import app

client = TestClient(app)

def test_read_root():
    response = client.get("/api/")
    assert response.status_code == 200
    assert response.json() == {"message": "Hello World"}
EOF

# Lancer les tests
pytest
```

---

## 🤝 Contribution

Les contributions sont les bienvenues ! Voici comment contribuer :

1. **Fork** le projet
2. **Créer une branche** pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. **Commiter** vos changements (`git commit -m 'Add some AmazingFeature'`)
4. **Pusher** vers la branche (`git push origin feature/AmazingFeature`)
5. **Ouvrir une Pull Request**

### Standards de code

- **Frontend** : ESLint + Prettier
- **Backend** : Black + Ruff
- **Commits** : Convention Conventional Commits

---

## 📄 Licence

Ce projet est la propriété d'**Audrey Lavergne**. Tous droits réservés.

---

## 📞 Contact

**Audrey Lavergne**  
Maître Reiki Praticienne et Enseignante  
Formatrice en développement des compétences émotionnelles

- 📧 Email : [audreylavergne247@gmail.com](mailto:audreylavergne247@gmail.com)
- 📱 Téléphone : 06 77 30 09 77
- 🌐 Site web : [https://www.audreylavergne.com](https://www.audreylavergne.com)

---

## 📊 Statut du projet

| Indicateur | Statut | Commentaire |
|------------|--------|-------------|
| **Site en production** | ✅ En ligne | Hébergé sur Wix (séparé de ce dépôt) |
| **Frontend React** | ✅ Fonctionnel | Prêt pour déploiement |
| **Backend FastAPI** | ⚠️ Non utilisé | Présent mais non déployé |
| **Base de données** | ⚠️ Non utilisée | MongoDB configuré mais vide |
| **Tests** | ❌ Absent | Couverture 0% |
| **CI/CD** | ❌ Absent | Pas de pipeline |
| **Documentation** | ✅ Complète | Ce README |

---

## 🗺️ Roadmap

### Phase 1 : Stabilisation (en cours)
- [x] Création du site React moderne
- [x] Formulaire de prise de rendez-vous (frontend)
- [x] Navigation responsive
- [x] Design moderne avec gradients
- [ ] Tests unitaires et E2E
- [ ] Pipeline CI/CD

### Phase 2 : Backend fonctionnel
- [ ] Intégration email (SendGrid / EmailJS)
- [ ] Système de rendez-vous persistant
- [ ] API REST complète
- [ ] Authentification utilisateur

### Phase 3 : Fonctionnalités avancées
- [ ] Blog avec CMS headless
- [ ] Espace membre
- [ ] Galerie photos
- [ ] Témoignages clients
- [ ] Calendrier de disponibilités

### Phase 4 : Production
- [ ] Migration du site Wix vers React
- [ ] Déploiement en production
- [ ] Monitoring et analytics
- [ ] Optimisations SEO

---

## 🙏 Remerciements

- [Shadcn/ui](https://ui.shadcn.com/) pour les composants UI
- [TailwindCSS](https://tailwindcss.com/) pour le framework CSS
- [FastAPI](https://fastapi.tiangolo.com/) pour le framework backend
- [React](https://reactjs.org/) pour le framework frontend

---

<div align="center">

**Fait avec ❤️ pour Audrey Lavergne**

⭐️ Si ce projet vous intéresse, n'hésitez pas à le star sur GitHub !

</div>
