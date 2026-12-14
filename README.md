# Gridline Labs — Site Officiel & Hub de Documentation UE5

Site vitrine, portail produit et centre de documentation multi-plugins pour **Gridline Labs**, propulsé par **Astro 5** et prêt pour un déploiement gratuit et automatique sur **GitHub Pages**.

---

## Démarrage rapide en local

Prérequis : **Node.js 20+** installé.

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de prévisualisation local
npm run dev
# -> http://localhost:4321/GridlineLabs/

# 3. Compiler le site statique (génère ./dist)
npm run build
```

---

## Configuration & Personnalisation

- **Identité, emails, Discord & liens Fab** : éditez [`src/config/site.ts`](src/config/site.ts).
- **Fiches plugins, prix & limitations** : éditez [`src/data/plugins.ts`](src/data/plugins.ts).
- **URL GitHub Pages** : vérifiez `site` et `base` dans [`astro.config.mjs`](astro.config.mjs) :
  - Dépôt projet classique (`https://luclenne.github.io/GridlineLabs/`) -> `base: '/GridlineLabs'`
  - Domaine personnalisé (`https://gridlinelabs.dev`) -> passez `base: '/'` et configurez votre `CNAME`.

---

## Ajouter de la documentation ou une news

### Ajouter une page de documentation
Créez un fichier `.md` dans `src/content/docs/feedback-system/` (ou créez un dossier pour un nouveau plugin) avec le frontmatter suivant :

```markdown
---
title: Mon Nouveau Chapitre
description: Résumé court affiché dans la recherche et le hub.
plugin: feedback-system
section: Core Concepts
order: 9
updated: 2026-12-15
---

Contenu Markdown ici...
```

### Ajouter un article News / Release Note
Créez un fichier `.md` dans `src/content/news/` :

```markdown
---
title: Titre de l'annonce
description: Résumé affiché sur la carte d'accueil.
date: 2026-12-20
category: Update # Release | Engineering | Update | R&D
plugin: feedback-system
readTime: 3 min read
---
```

---

## Déployer sur GitHub Pages (Gratuit & Automatique)

Le workflow GitHub Actions est déjà configuré dans [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

1. Poussez ce dossier sur votre branche `main` :
   ```bash
   git add .
   git commit -m "Launch Gridline Labs website"
   git push origin main
   ```
2. Sur GitHub : ouvrez **Settings → Pages**.
3. Dans **Build and deployment → Source**, sélectionnez **GitHub Actions**.
4. À chaque `git push` sur `main`, GitHub compile automatiquement le site et le publie en ligne.
