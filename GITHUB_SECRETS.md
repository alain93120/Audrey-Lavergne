# 🔐 Configuration des Secrets GitHub

Ce guide explique comment configurer les secrets GitHub pour que la pipeline CI/CD fonctionne automatiquement.

---

## 🎯 Secrets nécessaires

### 1. Variables EmailJS (Frontend)

| Secret | Description | Où le trouver |
|--------|-------------|---------------|
| `REACT_APP_EMAILJS_SERVICE_ID` | ID du service EmailJS | Dashboard EmailJS > Email Services |
| `REACT_APP_EMAILJS_TEMPLATE_ID` | ID du template EmailJS | Dashboard EmailJS > Email Templates |
| `REACT_APP_EMAILJS_PUBLIC_KEY` | Clé publique EmailJS | Dashboard EmailJS > Account > General |

### 2. Variables Vercel (Déploiement)

| Secret | Description | Où le trouver |
|--------|-------------|---------------|
| `VERCEL_TOKEN` | Token d'accès Vercel | Vercel > Settings > Tokens |
| `VERCEL_ORG_ID` | ID de l'organisation | Vercel > Settings > General |
| `VERCEL_PROJECT_ID` | ID du projet | Vercel > Project Settings > General |

### 3. Variables optionnelles

| Secret | Description | Nécessaire |
|--------|-------------|------------|
| `VERCEL_URL` | URL du site déployé | Optionnel |
| `SLACK_WEBHOOK` | Webhook Slack pour notifications | Optionnel |

---

## 📋 Étape 1 : Ajouter les secrets dans GitHub

### 1.1. Accéder aux paramètres

1. Allez sur votre dépôt GitHub
2. Cliquez sur **Settings**
3. Dans le menu latéral, cliquez sur **Secrets and variables** > **Actions**

### 1.2. Ajouter un secret

1. Cliquez sur **New repository secret**
2. Renseignez :
   - **Name** : Le nom du secret (ex: `VERCEL_TOKEN`)
   - **Secret** : La valeur du secret
3. Cliquez sur **Add secret**

### 1.3. Répéter pour chaque secret

Ajoutez tous les secrets un par un.

---

## 🔧 Étape 2 : Configurer Vercel

### 2.1. Créer un projet Vercel

1. Allez sur [Vercel.com](https://vercel.com)
2. Connectez votre compte GitHub
3. **Import Project** > Sélectionnez votre dépôt
4. Framework Preset : **Create React App**
5. Root Directory : **frontend**
6. **Deploy**

### 2.2. Récupérer le Token

1. Allez sur [Vercel Settings > Tokens](https://vercel.com/account/tokens)
2. Cliquez sur **Create**
3. Nom : **GitHub Actions**
4. Scope : **Full Account**
5. Copiez le token (vous ne le reverrez plus !)
6. Ajoutez-le comme secret `VERCEL_TOKEN` dans GitHub

### 2.3. Récupérer l'Org ID

1. Allez dans **Vercel Settings > General**
2. Cherchez **Team ID** ou **Your ID**
3. Copiez l'ID (ex: `team_xxxxxxxxxxxx`)
4. Ajoutez-le comme secret `VERCEL_ORG_ID` dans GitHub

### 2.4. Récupérer le Project ID

1. Allez dans votre projet Vercel
2. **Settings** > **General**
3. Cherchez **Project ID**
4. Copiez l'ID (ex: `prj_xxxxxxxxxxxx`)
5. Ajoutez-le comme secret `VERCEL_PROJECT_ID` dans GitHub

---

## 🔐 Étape 3 : Ajouter les variables d'environnement sur Vercel

### 3.1. Accéder aux variables

1. Allez dans votre projet Vercel
2. **Settings** > **Environment Variables**

### 3.2. Ajouter les variables EmailJS

Ajoutez ces 3 variables :

| Name | Value | Environments |
|------|-------|--------------|
| `REACT_APP_EMAILJS_SERVICE_ID` | Votre Service ID | Production, Preview, Development |
| `REACT_APP_EMAILJS_TEMPLATE_ID` | Votre Template ID | Production, Preview, Development |
| `REACT_APP_EMAILJS_PUBLIC_KEY` | Votre Public Key | Production, Preview, Development |

### 3.3. Sauvegarder

Cliquez sur **Save** pour chaque variable.

---

## ✅ Étape 4 : Tester la pipeline

### 4.1. Push sur main

```bash
git add .
git commit -m "feat: add CI/CD pipeline"
git push origin main
```

### 4.2. Vérifier l'exécution

1. Allez sur GitHub > **Actions**
2. Vous devriez voir le workflow **CI/CD Pipeline** en cours
3. Attendez que tous les jobs soient verts ✅

### 4.3. Vérifier le déploiement

1. Allez sur Vercel
2. Votre site devrait être déployé automatiquement
3. Testez l'URL : `https://votre-projet.vercel.app`

---

## 🐛 Dépannage

### Erreur : "Secret not found"

**Solution** : Vérifiez que tous les secrets sont bien ajoutés dans GitHub Settings > Secrets

### Erreur : "Vercel deployment failed"

**Solutions** :
1. Vérifiez que `VERCEL_TOKEN`, `VERCEL_ORG_ID` et `VERCEL_PROJECT_ID` sont corrects
2. Vérifiez que le token Vercel n'est pas expiré
3. Vérifiez que le projet existe sur Vercel

### Erreur : "Build failed"

**Solutions** :
1. Testez le build localement : `cd frontend && yarn build`
2. Vérifiez les logs dans GitHub Actions
3. Vérifiez que les variables d'environnement sont correctes

### Erreur : "ESLint failed"

**Solution** : Le workflow continue même si ESLint échoue (`continue-on-error: true`). Corrigez les erreurs localement :

```bash
cd frontend
npx eslint src/ --fix
```

---

## 📊 Monitoring

### GitHub Actions

- Allez sur GitHub > **Actions**
- Consultez les logs de chaque job
- Recevez des notifications par email en cas d'échec

### Vercel

- Dashboard Vercel montre tous les déploiements
- Logs complets pour chaque build
- Prévisualisation automatique pour les PRs

---

## 🔄 Workflow complet

```mermaid
graph LR
    A[Git Push] --> B[GitHub Actions]
    B --> C{Tests OK?}
    C -->|Oui| D[Build Frontend]
    C -->|Non| E[Échec - Email]
    D --> F[Deploy Vercel]
    F --> G[Lighthouse Check]
    G --> H[Notification Slack]
```

---

## 🎯 Checklist finale

- [ ] Tous les secrets EmailJS ajoutés dans GitHub
- [ ] Token Vercel créé et ajouté
- [ ] Org ID et Project ID ajoutés
- [ ] Variables d'environnement ajoutées sur Vercel
- [ ] Premier push testé
- [ ] Pipeline verte ✅ dans GitHub Actions
- [ ] Site déployé sur Vercel
- [ ] Formulaire de contact teste (email reçu)

---

## 📚 Ressources

- [Documentation GitHub Actions](https://docs.github.com/en/actions)
- [Documentation Vercel](https://vercel.com/docs)
- [Documentation EmailJS](https://www.emailjs.com/docs/)

---

**Date de création** : 9 octobre 2025  
**Version** : 1.0

---

<div align="center">

**Pipeline CI/CD configurée ! 🚀**

Chaque `git push` déclenche automatiquement le build et le déploiement !

</div>
