# Guide de Déploiement - FlexFlow Chat

Ce guide explique comment mettre en ligne votre interface de chat FlexFlow gratuitement.

## Fichiers à déployer

```
interface graphique rag/
├── index.html    (page principale)
├── styles.css    (styles visuels)
└── app.js        (logique de chat)
```

---

## Option 1 : Netlify (Recommandé - Le plus simple)

### Avantages
- Déploiement par glisser-déposer
- HTTPS automatique
- URL personnalisable
- Mises à jour instantanées

### Étapes

1. **Créer un compte**
   - Allez sur https://netlify.com
   - Cliquez sur "Sign up"
   - Connectez-vous avec GitHub, GitLab, ou email

2. **Déployer le site**
   - Une fois connecté, vous verrez "Sites"
   - En bas de la page, trouvez la zone "Want to deploy a new site without connecting to Git?"
   - **Glissez-déposez votre dossier** `interface graphique rag` directement sur cette zone
   - Attendez quelques secondes...

3. **Votre site est en ligne !**
   - Netlify génère une URL automatique : `random-name-123456.netlify.app`

4. **Personnaliser l'URL (optionnel)**
   - Cliquez sur "Site settings"
   - Cliquez sur "Change site name"
   - Choisissez un nom : `flexflow-souplesse` → `flexflow-souplesse.netlify.app`

5. **Mettre à jour le site**
   - Allez dans "Deploys"
   - Glissez-déposez à nouveau le dossier pour mettre à jour

### Résultat
```
https://votre-nom.netlify.app
```

---

## Option 2 : Vercel

### Avantages
- Interface moderne
- Très rapide
- Intégration GitHub facile
- Analytics gratuits

### Étapes

1. **Créer un compte**
   - Allez sur https://vercel.com
   - Cliquez sur "Sign Up"
   - Connectez-vous avec GitHub, GitLab, ou email

2. **Nouveau projet**
   - Cliquez sur "Add New..." → "Project"
   - Choisissez "Upload" (en bas) pour uploader sans Git

3. **Uploader les fichiers**
   - Glissez-déposez votre dossier
   - Ou cliquez pour sélectionner les fichiers

4. **Configurer (optionnel)**
   - Project Name : `flexflow-chat`
   - Framework Preset : `Other`
   - Cliquez sur "Deploy"

5. **Votre site est en ligne !**
   - URL : `flexflow-chat.vercel.app`

### Mettre à jour
- Reconnectez-vous et redéployez
- Ou connectez un repo GitHub pour des mises à jour automatiques

### Résultat
```
https://votre-nom.vercel.app
```

---

## Option 3 : GitHub Pages

### Avantages
- Gratuit avec GitHub
- Versionning automatique
- Idéal si vous utilisez déjà GitHub
- Domaine personnalisé possible

### Étapes

1. **Créer un compte GitHub** (si pas déjà fait)
   - Allez sur https://github.com
   - Cliquez "Sign up"

2. **Créer un nouveau repository**
   - Cliquez sur "+" → "New repository"
   - Nom : `flexflow-chat`
   - Cochez "Public"
   - Cliquez "Create repository"

3. **Uploader les fichiers**
   - Sur la page du repo, cliquez "uploading an existing file"
   - Glissez-déposez les 3 fichiers :
     - `index.html`
     - `styles.css`
     - `app.js`
   - En bas, cliquez "Commit changes"

4. **Activer GitHub Pages**
   - Allez dans "Settings" (onglet en haut)
   - Dans le menu à gauche, cliquez "Pages"
   - Source : sélectionnez "Deploy from a branch"
   - Branch : sélectionnez "main" et "/ (root)"
   - Cliquez "Save"

5. **Attendre le déploiement**
   - Patientez 1-2 minutes
   - Rafraîchissez la page
   - L'URL apparaît en haut : "Your site is live at..."

### Mettre à jour
- Modifiez les fichiers directement sur GitHub
- Ou uploadez les nouvelles versions

### Résultat
```
https://votre-username.github.io/flexflow-chat
```

---

## Comparatif

| Critère | Netlify | Vercel | GitHub Pages |
|---------|---------|--------|--------------|
| Facilité | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ |
| Vitesse déploiement | Instantané | Instantané | 1-2 min |
| HTTPS | ✅ Auto | ✅ Auto | ✅ Auto |
| Domaine personnalisé | ✅ Gratuit | ✅ Gratuit | ✅ Gratuit |
| Limite bande passante | 100 GB/mois | 100 GB/mois | Illimité |
| Builds/mois | 300 | 100 | Illimité |

---

## Connecter un domaine personnalisé (optionnel)

Si vous avez votre propre domaine (ex: `souplesse.fr`), vous pouvez le connecter :

### Netlify
1. Site settings → Domain management
2. Add custom domain
3. Suivez les instructions DNS

### Vercel
1. Project Settings → Domains
2. Add domain
3. Configurez les DNS

### GitHub Pages
1. Settings → Pages → Custom domain
2. Entrez votre domaine
3. Configurez les DNS

---

## Configuration DNS (pour domaine personnalisé)

Ajoutez ces enregistrements chez votre registrar :

**Pour Netlify :**
```
Type: CNAME
Nom: @ ou www
Valeur: votre-site.netlify.app
```

**Pour Vercel :**
```
Type: CNAME
Nom: @ ou www
Valeur: cname.vercel-dns.com
```

**Pour GitHub Pages :**
```
Type: CNAME
Nom: www
Valeur: votre-username.github.io
```

---

## Dépannage

### Le site ne se charge pas
- Vérifiez que `index.html` est à la racine (pas dans un sous-dossier)
- Attendez quelques minutes pour la propagation

### Les styles ne s'affichent pas
- Vérifiez que `styles.css` est au même niveau que `index.html`
- Vérifiez les noms de fichiers (sensibles à la casse)

### L'API ne répond pas
- Vérifiez que votre workflow n8n est actif
- Vérifiez l'URL du webhook dans `app.js`
- Assurez-vous que le webhook n8n accepte les requêtes CORS

### Erreur CORS
Dans n8n, ajoutez dans les options du webhook :
- Allowed Origins (CORS) : `*` ou votre domaine spécifique

---

## Checklist avant déploiement

- [ ] Les 3 fichiers sont prêts (index.html, styles.css, app.js)
- [ ] L'URL du webhook dans app.js est correcte
- [ ] Le workflow n8n est actif et testé
- [ ] CORS configuré dans n8n si nécessaire

---

## Support

- **Netlify Docs** : https://docs.netlify.com
- **Vercel Docs** : https://vercel.com/docs
- **GitHub Pages Docs** : https://docs.github.com/pages

---

*Guide créé pour le projet FlexFlow - Assistant Souplesse & Flexibilité*
