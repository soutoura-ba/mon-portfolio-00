<p align="center">
  <img src="https://img.shields.io/badge/Portfolio-Soutoura%20Ndiaye%20Ba-7c3aed?style=for-the-badge&labelColor=1a0533" alt="Portfolio Badge"/>
  <img src="https://img.shields.io/badge/Status-En%20ligne-6bcb77?style=for-the-badge&labelColor=1a0533" alt="Status"/>
  <img src="https://img.shields.io/badge/Licence-MIT-f0abfc?style=for-the-badge&labelColor=1a0533" alt="Licence"/>
</p>

<h1 align="center">✦ Soutoura Ndiaye Ba — Portfolio ✦</h1>

<p align="center">
  <strong>Étudiante en Multimédia · Créatrice Digitale · Dakar, Sénégal 🇸🇳</strong>
</p>

<p align="center">
  Portfolio personnel présentant mes projets créatifs, mes compétences et mon parcours dans le design graphique, le UI/UX et la communication visuelle.
</p>

---

## 📋 Table des matières

- [Aperçu](#-aperçu)
- [Fonctionnalités](#-fonctionnalités)
- [Technologies utilisées](#-technologies-utilisées)
- [Structure du projet](#-structure-du-projet)
- [Installation & Lancement](#-installation--lancement)
- [Sections du site](#-sections-du-site)
- [Personnalisation](#-personnalisation)
- [Performance & Accessibilité](#-performance--accessibilité)
- [Captures d'écran](#-captures-décran)
- [Contact](#-contact)
- [Licence](#-licence)

---

## 🌟 Aperçu

Ce portfolio est un site web statique moderne conçu avec un design **premium et immersif**. Il met en avant un univers visuel violet/rose avec des effets de glassmorphism, des animations fluides et une identité graphique forte.

**Points forts du design :**
- 🎨 Palette de couleurs violette et rose harmonieuse
- ✨ Effets glassmorphism sur les cartes et composants
- 🖱️ Curseur personnalisé avec halo lumineux
- 🎆 Particules animées en canvas sur la section héro
- 📱 Design entièrement responsive (mobile, tablette, desktop)
- 🎭 Animations au scroll (reveal, parallax, skill bars)

---

## ⚡ Fonctionnalités

| Fonctionnalité | Description |
|---|---|
| **Curseur personnalisé** | Halo lumineux qui suit le curseur avec effet de lerp et changement de taille au survol |
| **Particules Canvas** | 80 particules animées dans la section héro avec couleurs aléatoires |
| **Navigation sticky** | Barre de navigation avec effet de transparence au scroll et menu mobile hamburger |
| **Scroll Reveal** | Animations d'entrée (gauche, droite, bas) déclenchées par l'Intersection Observer |
| **Barres de compétences** | Animation progressive des barres de niveau au scroll |
| **Tilt 3D** | Effet de perspective 3D sur les cartes projets au survol de la souris |
| **Parallax** | Effet de parallaxe léger sur les blobs de fond |
| **Formulaire de contact** | Validation côté client avec animation de feedback |
| **Smooth Scroll** | Navigation fluide entre les sections via ancres |
| **Avatar SVG** | Portrait illustré entièrement en SVG avec hijab et éléments décoratifs |

---

## 🛠️ Technologies utilisées

### Langages & Outils

| Technologie | Utilisation |
|---|---|
| **HTML5** | Structure sémantique du site |
| **CSS3** | Styles, animations, responsive design, glassmorphism |
| **JavaScript (ES6+)** | Interactions, animations canvas, Intersection Observer |
| **SVG** | Avatar illustré et illustrations des projets |

### Polices Google Fonts

- **Cormorant Garamond** — Titres élégants (serif)
- **DM Sans** — Corps de texte et éléments UI (sans-serif)
- **Playfair Display** — Accents typographiques (serif décoratif)

### APIs & Techniques

- `Canvas 2D` — Système de particules
- `IntersectionObserver` — Animations au scroll performantes
- `CSS Custom Properties` — Système de design avec variables
- `CSS Backdrop Filter` — Effets glassmorphism
- `requestAnimationFrame` — Animations fluides 60fps

---

## 📁 Structure du projet

```
portfolio/
├── index.html      # Page principale (837 lignes)
│                     Structure HTML sémantique complète
│
├── style.css       # Feuille de styles (≈29 Ko)
│                     Variables CSS, layout, animations,
│                     responsive, glassmorphism, typographie
│
├── script.js       # Logique et interactions (426 lignes)
│                     Curseur, particules, navbar, scroll reveal,
│                     tilt 3D, formulaire, parallax
│
└── README.md       # Ce fichier
```

> **Note :** Le projet est entièrement statique — aucun framework, aucun build tool, aucune dépendance npm. Il suffit d'ouvrir `index.html` dans un navigateur.

---

## 🚀 Installation & Lancement

### Prérequis

- Un navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Aucune dépendance à installer ✅

### Méthode 1 — Ouverture directe

```bash
# Simplement double-cliquer sur index.html
# ou ouvrir dans le navigateur :
start index.html          # Windows
open index.html           # macOS
xdg-open index.html       # Linux
```

### Méthode 2 — Serveur local (recommandé)

Pour éviter les restrictions CORS et tester dans les meilleures conditions :

```bash
# Avec Python 3
python -m http.server 8000

# Avec Node.js (npx)
npx -y serve .

# Avec PHP
php -S localhost:8000

# Avec l'extension VS Code "Live Server"
# → Clic droit sur index.html → "Open with Live Server"
```

Puis ouvrir `http://localhost:8000` dans votre navigateur.

### Méthode 3 — Déploiement en ligne

Le site étant entièrement statique, il peut être déployé gratuitement sur :

| Plateforme | Commande / Méthode |
|---|---|
| **GitHub Pages** | Push sur une branche `main` ou `gh-pages` |
| **Netlify** | Glisser-déposer le dossier sur [app.netlify.com](https://app.netlify.com) |
| **Vercel** | `npx vercel --prod` |
| **Cloudflare Pages** | Connecter le repo GitHub |

---

## 📑 Sections du site

### 1. 🏠 Hero (Accueil)
- Avatar SVG illustré avec hijab et éléments décoratifs
- Particules animées en arrière-plan (Canvas)
- Présentation : nom, titre, description
- Tags de spécialités (Design Graphique, UI/UX, Multimédia, Motion Design)
- Call-to-action : "Voir mes projets" + "Télécharger CV"
- Statistiques clés : 15+ projets, 7+ outils, 3 années d'études

### 2. 👤 À Propos
- 5 cartes de valeurs : Créativité, Innovation, Communication Visuelle, Passion Multimédia, Expériences Immersives
- Citation inspirante personnelle
- Effet glassmorphism sur chaque carte

### 3. 💡 Compétences
- **Barres de progression** : Photoshop (92%), Illustrator (88%), Figma (85%), Premiere Pro (80%), After Effects (75%), HTML/CSS (78%)
- **Cartes compétences** : UI/UX Design, Social Media Design, Motion Design, Identité Visuelle, Direction Artistique, Web Design

### 4. 🎨 Projets (6 projets)
| Projet | Type | Outils |
|---|---|---|
| Identité Visuelle — Lumina | Branding | Illustrator, Photoshop |
| App Beauté — Interface Mobile | UI/UX Mobile | Figma, Prototypage |
| Campagne — Rose Collection | Affiche Publicitaire | Photoshop, Illustrator |
| Social Media Kit — @AuraMood | Social Media | Canva Pro, Illustrator |
| Site Vitrine — Studio Créatif | Web Design | Figma, HTML/CSS |
| Générique Animé — AfroFest | Motion Design | After Effects, Premiere Pro |

### 5. 📅 Parcours (Timeline)
- **2022 — Présent** : ISI — Étudiante en Multimédia
- **2022** : Baccalauréat Série L — Mention Bien
- **2023** : Atelier Design — Branding & Identité (ISI)
- **2024** : Projets Freelance — Créatrice Visuelle Indépendante

### 6. 📬 Contact
- Email : soutoura.ndiaye@isi.sn
- Téléphone : +221 77 123 45 67
- Localisation : Dakar, Sénégal
- Formulaire de contact interactif
- Liens sociaux : Instagram, LinkedIn, Behance, Pinterest

---

## 🎨 Personnalisation

### Modifier les couleurs

Les couleurs principales sont définies via des variables CSS dans `style.css`. Modifiez-les pour changer l'identité visuelle :

```css
:root {
  --violet:      #a855f7;
  --violet-deep: #7c3aed;
  --rose:        #f0abfc;
  --rose-deep:   #ec4899;
  /* ... autres variables */
}
```

### Modifier les informations personnelles

1. **Nom & titre** → `index.html` : lignes 186-191
2. **Description** → `index.html` : lignes 193-195
3. **Compétences** → `index.html` : lignes 304-358
4. **Projets** → `index.html` : lignes 406-651
5. **Parcours** → `index.html` : lignes 664-716
6. **Contact** → `index.html` : lignes 736-757

### Ajouter un projet

Dupliquer un bloc `<article class="project-card">` dans la section projets et modifier :
- L'illustration SVG
- Le titre et la description
- Les outils utilisés

---

## ⚙️ Performance & Accessibilité

### Performance
- ✅ Aucune dépendance externe (hors Google Fonts)
- ✅ Animations optimisées avec `requestAnimationFrame`
- ✅ Intersection Observer pour les animations au scroll (pas d'event scroll coûteux)
- ✅ `passive: true` sur les listeners scroll
- ✅ Images en SVG inline (pas de requêtes HTTP supplémentaires)

### Accessibilité
- ✅ Attributs `aria-label` sur les boutons et liens icônes
- ✅ `aria-hidden="true"` sur les éléments décoratifs
- ✅ Structure sémantique HTML5 (`<nav>`, `<section>`, `<article>`, `<footer>`)
- ✅ Labels sur les champs de formulaire
- ✅ Contraste suffisant sur les textes principaux

### Compatibilité navigateurs
- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 14+
- ✅ Edge 80+
- ✅ Mobile : iOS Safari, Chrome Android

---

## 📸 Captures d'écran

> *Pour ajouter des captures d'écran, placez vos images dans un dossier `screenshots/` et référencez-les ici :*

```markdown
![Hero Section](screenshots/hero.png)
![Projets](screenshots/projects.png)
![Contact](screenshots/contact.png)
```

---

## 📬 Contact

**Soutoura Ndiaye Ba**

- 📧 Email : [soutoura.ndiaye@isi.sn](mailto:soutoura.ndiaye@isi.sn)
- 📍 Localisation : Dakar, Sénégal 🇸🇳
- 🎓 Formation : Institut Supérieur d'Informatique (ISI)

---

## 📄 Licence

Ce projet est sous licence **MIT**. Vous êtes libre de l'utiliser, le modifier et le distribuer.

```
MIT License

Copyright (c) 2025 Soutoura Ndiaye Ba

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

---

<p align="center">
  Conçu avec ✦ passion & créativité — © 2025 Soutoura Ndiaye Ba
</p>
