# Portfolio — Idrissa Yaméogo

Site portfolio personnel d’**Idrissa Yaméogo**, élève ingénieur en génie informatique à l’École Polytechnique de Ouagadougou (EPO), orienté cybersécurité, réseaux et développement web.

- **Site en ligne** : [https://dryame.github.io/yameogo-portfolio/](https://dryame.github.io/yameogo-portfolio/)
- **Dépôt** : [https://github.com/Dryame/yameogo-portfolio](https://github.com/Dryame/yameogo-portfolio)

## Arborescence

```text
yameogo-portfolio/
├── .github/workflows/deploy.yml   # Déploiement GitHub Pages
├── public/medias/                 # Photos, logos, projets et certificats
├── src/
│   ├── composants/                # Composants React du site
│   ├── donnees/portfolio.ts       # Données du profil, projets et parcours
│   ├── styles/                    # Feuilles de style par section
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

## Technologies

React 19 · TypeScript · Vite 8 · Tailwind CSS v4 · Lucide React

## Lancer en local

```bash
git clone https://github.com/Dryame/yameogo-portfolio.git
cd yameogo-portfolio
npm install
npm run dev
```

Vérification TypeScript et build de production :

```bash
npm run lint
npm run build
```

## Déploiement

- **GitHub Pages** : automatique à chaque `push` via `.github/workflows/deploy.yml`.
- **Vercel** : configuré via `vercel.json`.

## Licence

Apache-2.0
