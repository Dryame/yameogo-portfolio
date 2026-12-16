# Idrissa Yaméogo — Portfolio

Portfolio personnel d'Idrissa Yaméogo, élève ingénieur en génie informatique à l'École Polytechnique de Ouagadougou (EPO).

## Aperçu

Le site présente le profil, les projets techniques (applications web/mobile, sécurité, analyse de données, réseaux), les compétences, le parcours académique et professionnel, les certificats officiels ainsi qu'un espace de contact.

## Stack technique

- **Frontend** : React 19, TypeScript
- **Build** : Vite
- **Styles** : Tailwind CSS v4 et feuilles CSS dédiées par section
- **Icônes** : Lucide React

## Structure du projet

```text
public/
  medias/          # Photos, logos, visuels de projets, certificats (images/PDF) et vidéo d'accueil
src/
  composants/      # Composants React par section (Hero, Profile, Projects, Skills, Timeline, Contact, etc.)
  donnees/         # Données typées du portfolio (portfolio.ts)
  styles/          # Tokens et feuilles CSS par section
  App.tsx          # Composant racine (navigation active et thème clair/sombre)
  main.tsx         # Point d'entrée de l'application
```

## Démarrage local

Prérequis : Node.js (v20+ recommandé).

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement (http://localhost:3000)
npm run dev

# Vérifier les types TypeScript
npm run lint

# Générer le build de production dans dist/
npm run build

# Prévisualiser le build de production
npm run preview
```
