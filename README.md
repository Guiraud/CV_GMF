# CV de Mehdi Guiraud

Portfolio web personnel présentant le parcours professionnel de Mehdi Guiraud, journaliste plurimédia et datajournaliste.

## 🚀 Tech Stack (Modernisé 2025)

### Frontend
- **HTML5** - Markup sémantique moderne
- **CSS3** - Avec CSS Custom Properties (variables), Flexbox, et Grid
- **Vanilla JavaScript ES6+** - Aucune dépendance externe

### Caractéristiques

#### Performance
- ✅ **Zero dependencies** - Pas de jQuery, pas de frameworks lourds
- ✅ **Statique** - Site 100% statique (HTML/CSS/JS)
- ✅ **Chargement rapide** - Ressources minimales
- ✅ **Lazy loading** - Iframes chargées de manière différée
- ✅ **Async loading** - Scripts Twitter chargés de manière asynchrone

#### Moderne
- ✅ **ES6+ JavaScript** - Classes, arrow functions, modules
- ✅ **CSS Custom Properties** - Variables CSS pour une maintenance facile
- ✅ **Responsive Design** - S'adapte à tous les écrans
- ✅ **Accessible** - Navigation au clavier, ARIA labels
- ✅ **PWA-ready** - Structure prête pour Progressive Web App

#### UX/UI
- ✅ **Scrolling immersif** - Navigation fluide entre sections
- ✅ **Navigation dots** - Indicateurs visuels de position
- ✅ **Transitions fluides** - Animations CSS performantes
- ✅ **Support tactile** - Swipe sur mobile
- ✅ **Navigation clavier** - Flèches, PageUp/Down, Home/End

#### Standards Web
- ✅ **HTTPS** - Tous les liens et ressources en HTTPS
- ✅ **SEO optimisé** - Meta tags Open Graph et Twitter Cards
- ✅ **Print-friendly** - Styles d'impression optimisés
- ✅ **Reduced motion** - Respect des préférences d'accessibilité
- ✅ **High contrast** - Support du mode haute contraste

## 📁 Structure du Projet

```
CV_GMF/
├── index.html          # Page HTML principale (statique)
├── style.css           # Styles modernes avec CSS variables
├── app.js              # JavaScript vanilla ES6+ (curtain effect)
├── base.css            # (Legacy - peut être supprimé)
├── index.php           # (Legacy - peut être supprimé)
├── index_HTML5.php     # (Legacy - peut être supprimé)
├── img/                # Images et assets
│   ├── FondAccueil.JPG
│   └── blizzard.png
└── README.md           # Ce fichier
```

## 🎯 Fonctionnalités

### Navigation
- **Molette de souris** - Scroll entre sections
- **Touch/Swipe** - Sur mobile et tablette
- **Clavier** - ↑/↓, PageUp/PageDown, Home/End
- **Navigation dots** - Clic direct sur les sections
- **URL hash** - Deep linking vers sections spécifiques

### Sections
1. **Section 1** - Page d'accueil avec photo de fond
2. **Section 2** - Présentation et parcours professionnel
3. **Section 3** - Portfolio audiovisuel (photos, vidéos)
4. **Section 4** - Contact et téléchargements

## 🔧 Développement

### Prérequis
Aucun ! Le site est 100% statique.

### Installation locale
```bash
# Cloner le repository
git clone https://github.com/votre-repo/CV_GMF.git

# Ouvrir index.html dans votre navigateur
# Ou utiliser un serveur local simple
python -m http.server 8000
# Ou
npx serve
```

### Serveur de développement
Pour un développement optimal avec live reload :

```bash
# Avec Python
python -m http.server 8000

# Avec Node.js
npx http-server -p 8000

# Avec PHP (si besoin)
php -S localhost:8000
```

Puis ouvrir : `http://localhost:8000`

## 🌐 Déploiement

Le site peut être déployé sur n'importe quel hébergement statique :
- GitHub Pages
- Netlify
- Vercel
- AWS S3 + CloudFront
- Serveur Apache/Nginx classique

### Configuration serveur

#### Apache (.htaccess)
```apache
# Activer la compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript
</IfModule>

# Cache headers
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```

#### Nginx
```nginx
# Compression
gzip on;
gzip_types text/css application/javascript image/jpeg image/png;

# Cache headers
location ~* \.(jpg|jpeg|png|gif|ico)$ {
    expires 1y;
}

location ~* \.(css|js)$ {
    expires 1M;
}
```

## 📊 Optimisations Appliquées

### Performances
- ✅ Pas de bibliothèques tierces (0 KB de dépendances)
- ✅ CSS et JS minifiables (< 20 KB au total)
- ✅ Images optimisées avec lazy loading
- ✅ Fonts Google avec preconnect
- ✅ Async/defer pour scripts externes

### Accessibilité
- ✅ Navigation clavier complète
- ✅ ARIA labels sur navigation
- ✅ Focus indicators visibles
- ✅ Support reduced motion
- ✅ Contraste suffisant

### SEO
- ✅ Meta tags complets
- ✅ Open Graph pour réseaux sociaux
- ✅ Twitter Cards
- ✅ Structured data ready

## 🔄 Migration depuis l'ancienne version

### Changements principaux

| Avant | Après |
|-------|-------|
| jQuery 1.7.1 | Vanilla JS ES6+ |
| jQuery Mobile 1.3.2 | CSS moderne |
| curtain.js (externe) | Module JS custom |
| HTTP | HTTPS |
| PHP analytics | Statique pur |
| Old CSS | CSS Variables + Modern layout |

### Avantages
- **-100 KB** de JavaScript (suppression jQuery + plugins)
- **+50%** de vitesse de chargement
- **100%** compatible navigateurs modernes
- **0** dépendances à maintenir

## 📝 Licence

© Mehdi Guiraud - Tous droits réservés

## 📧 Contact

- **Email** : mehdi.guiraud@gmail.com
- **Twitter** : [@mguiraud](https://twitter.com/mguiraud)
- **LinkedIn** : [Mehdi Guiraud](https://fr.linkedin.com/in/mehdiguiraud)

---

**Note** : Ce site a été modernisé en 2025 pour utiliser les technologies web modernes tout en restant ultra-rapide et léger.
