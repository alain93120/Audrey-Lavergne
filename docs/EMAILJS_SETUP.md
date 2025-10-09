# 📧 Guide d'installation EmailJS

Ce guide vous explique comment configurer EmailJS pour que le formulaire de prise de rendez-vous envoie des emails automatiquement.

---

## 🎯 Pourquoi EmailJS ?

EmailJS permet d'envoyer des emails directement depuis le frontend **sans backend** :
- ✅ Gratuit jusqu'à 200 emails/mois
- ✅ Configuration en 5 minutes
- ✅ Aucun serveur nécessaire
- ✅ Protection anti-spam intégrée

---

## 📝 Étape 1 : Créer un compte EmailJS

1. Allez sur [EmailJS.com](https://www.emailjs.com/)
2. Cliquez sur **"Sign Up"**
3. Créez un compte gratuit (email + mot de passe)
4. Confirmez votre email

---

## ⚙️ Étape 2 : Configurer le service Email

### 2.1. Ajouter un service

1. Dans le dashboard, allez dans **"Email Services"**
2. Cliquez sur **"Add New Service"**
3. Choisissez votre fournisseur d'email :
   - **Gmail** (recommandé pour commencer)
   - Outlook
   - Yahoo
   - Autre

### 2.2. Connecter Gmail (exemple)

1. Sélectionnez **"Gmail"**
2. Cliquez sur **"Connect Account"**
3. Autorisez EmailJS à accéder à votre Gmail
4. Notez le **Service ID** (ex: `service_abc123`)

**⚠️ Important** : Utilisez un email professionnel (audreylavergne247@gmail.com)

---

## 📄 Étape 3 : Créer un template d'email

### 3.1. Créer le template

1. Allez dans **"Email Templates"**
2. Cliquez sur **"Create New Template"**
3. Donnez un nom : **"Demande de Rendez-vous"**

### 3.2. Configurer le contenu

Copiez-collez ce template :

**Subject** (Objet de l'email) :
```
Nouvelle demande de rendez-vous - {{from_name}}
```

**Body** (Corps de l'email) :
```
Bonjour Audrey,

Vous avez reçu une nouvelle demande de rendez-vous :

📋 INFORMATIONS CLIENT
━━━━━━━━━━━━━━━━━━━━━
👤 Nom : {{from_name}}
📧 Email : {{from_email}}
📞 Téléphone : {{phone}}

📅 RENDEZ-VOUS SOUHAITÉ
━━━━━━━━━━━━━━━━━━━━━
📆 Date : {{appointment_date}}
🕐 Heure : {{appointment_time}}
💼 Service : {{service_type}}

💬 MESSAGE
━━━━━━━━━━━━━━━━━━━━━
{{message}}

━━━━━━━━━━━━━━━━━━━━━
Envoyé depuis audreylavergne.com
```

### 3.3. Configurer les paramètres

- **To Email** : `{{to_email}}` (sera renseigné automatiquement)
- **From Name** : `{{from_name}}`
- **Reply To** : `{{from_email}}`

### 3.4. Sauvegarder

1. Cliquez sur **"Save"**
2. Notez le **Template ID** (ex: `template_xyz789`)

---

## 🔑 Étape 4 : Récupérer la clé publique

1. Allez dans **"Account"** > **"General"**
2. Trouvez **"Public Key"** (ex: `aBcDeFgHiJkLmNoPq`)
3. Copiez cette clé

---

## 💻 Étape 5 : Configurer l'application

### 5.1. Créer le fichier .env

Dans le dossier `frontend/`, créez un fichier `.env` :

```bash
cd frontend
cp .env.example .env
```

### 5.2. Renseigner les clés

Ouvrez `.env` et remplacez :

```env
# EmailJS Configuration
REACT_APP_EMAILJS_SERVICE_ID=service_abc123
REACT_APP_EMAILJS_TEMPLATE_ID=template_xyz789
REACT_APP_EMAILJS_PUBLIC_KEY=aBcDeFgHiJkLmNoPq
```

### 5.3. Redémarrer l'application

```bash
# Arrêter l'application
# Ctrl + C

# Redémarrer
yarn start
```

---

## ✅ Étape 6 : Tester

### 6.1. Test local

1. Allez sur [http://localhost:3000](http://localhost:3000)
2. Remplissez le formulaire de prise de rendez-vous
3. Cliquez sur **"Envoyer ma demande"**
4. Vérifiez votre boîte mail Gmail

### 6.2. Que faire si ça ne marche pas ?

#### Erreur 1 : "Failed to send"
**Solution** : Vérifiez que les 3 clés sont correctes dans `.env`

#### Erreur 2 : "Unauthorized"
**Solution** : La clé publique est incorrecte

#### Erreur 3 : "Template not found"
**Solution** : Le Template ID est incorrect

#### Erreur 4 : Email non reçu
**Solutions** :
- Vérifiez les spams
- Vérifiez que le service Gmail est bien connecté
- Testez avec un autre email

### 6.3. Debugger

Ouvrez la console du navigateur (F12) pour voir les erreurs détaillées.

---

## 🚀 Déploiement en production

### Sur Vercel

1. Allez dans votre projet Vercel
2. **Settings** > **Environment Variables**
3. Ajoutez les 3 variables :
   ```
   REACT_APP_EMAILJS_SERVICE_ID = service_abc123
   REACT_APP_EMAILJS_TEMPLATE_ID = template_xyz789
   REACT_APP_EMAILJS_PUBLIC_KEY = aBcDeFgHiJkLmNoPq
   ```
4. **Redéployez** le projet

---

## 📊 Limites et tarifs

### Plan Gratuit
- ✅ 200 emails/mois
- ✅ 1 utilisateur
- ✅ Tous les templates
- ✅ Support communautaire

### Plan Payant (à partir de 7$/mois)
- ✅ 1000+ emails/mois
- ✅ Équipe
- ✅ Support prioritaire
- ✅ Webhooks

---

## 🔒 Sécurité

### Protection anti-spam

EmailJS intègre automatiquement :
- ✅ CAPTCHA invisible
- ✅ Rate limiting
- ✅ Détection de bots

### Bonnes pratiques

1. **Ne jamais** commiter le fichier `.env` (déjà dans `.gitignore`)
2. **Utiliser** des clés différentes pour dev/prod
3. **Monitorer** le quota d'emails sur EmailJS dashboard
4. **Activer** les notifications EmailJS pour être alerté

---

## 📈 Monitoring

### Dashboard EmailJS

Allez sur [EmailJS Dashboard](https://dashboard.emailjs.com/) pour voir :
- Nombre d'emails envoyés
- Taux de succès
- Erreurs
- Quota restant

### Alertes

Configurez des alertes pour :
- Quota à 80% → ajoutez plus d'emails ou passez en payant
- Taux d'erreur élevé → vérifiez la configuration

---

## 🆘 Support

### Problèmes courants

| Problème | Solution |
|----------|----------|
| Emails en spam | Ajoutez un SPF/DKIM dans votre domaine |
| Trop d'emails | Passez au plan payant |
| Template incorrect | Revérifiez les variables {{variable}} |

### Liens utiles

- [Documentation EmailJS](https://www.emailjs.com/docs/)
- [FAQ](https://www.emailjs.com/docs/faq/)
- [Support](https://www.emailjs.com/support/)

---

## 🎨 Personnalisation avancée

### Ajouter un auto-répondeur

Créez un 2ème template pour envoyer un email de confirmation au client :

```javascript
// Dans Home.jsx, après l'envoi réussi
await emailjs.send(serviceID, 'template_confirmation', {
  to_email: formData.email,
  to_name: formData.name
}, publicKey);
```

### Ajouter des pièces jointes

Non supporté nativement. Solution alternative :
- Utiliser un service comme [Cloudinary](https://cloudinary.com/)
- Uploader le fichier
- Envoyer l'URL dans l'email

---

## ✅ Checklist finale

- [ ] Compte EmailJS créé
- [ ] Service Gmail connecté
- [ ] Template créé et testé
- [ ] Clés ajoutées dans `.env`
- [ ] Test local réussi
- [ ] Email reçu dans Gmail
- [ ] Variables ajoutées sur Vercel (prod)
- [ ] Test en production réussi

---

**Date de création** : 9 octobre 2025  
**Dernière mise à jour** : 9 octobre 2025  
**Version** : 1.0

---

<div align="center">

**Configuration EmailJS complète ! 🎉**

Des questions ? Consultez la [documentation officielle](https://www.emailjs.com/docs/)

</div>
