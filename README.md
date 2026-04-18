# CursorMarketPlace - MVP E-commerce Cameroun (Node + React + MongoDB)

Application e-commerce minimale, propre et fluide, orientee marche camerounais:

- Catalogue produits
- Panier persistant (localStorage)
- Checkout + creation de commande
- Paiement a la livraison + simulation Mobile Money
- Admin (produits + commandes)
- Prix en FCFA

## 1) Stack technique

### Backend (`/server`)
- Node.js + Express
- MongoDB + Mongoose
- JWT (auth user/admin)
- Validation: Zod
- Qualite: ESLint

### Frontend (`/client`)
- React + Vite
- Axios
- React Router
- SASS (SCSS)
- UX: responsive mobile-first, loaders/skeleton, toasts, messages d'erreur

## 2) Architecture

```txt
/workspace
  /server
    /src
      /config
      /controllers
      /middleware
      /models
      /routes
      /seeds
      /utils
      /validators
  /client
    /src
      /api
      /components
      /context
      /hooks
      /layouts
      /pages
      /router
      /styles
      /utils
```

API versionnee:

- `http://localhost:5000/api/v1/...`

## 3) Prerequis

- Node.js 20+ (ou 18+)
- npm 10+
- MongoDB local en fonctionnement (par ex. `mongod --dbpath ...`)

> Note: sur cet environnement cloud, `mongod` n'est pas installe. L'application est valide au lint/build, mais pour tester le seed et les appels DB il faut lancer MongoDB localement.

## 4) Variables d'environnement

### Backend - `server/.env`

Copier depuis `server/.env.example`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/cursormarketplace
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

### Frontend - `client/.env`

Copier depuis `client/.env.example`:

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

## 5) Installation

Depuis la racine du projet:

```bash
npm install
npm --prefix server install
npm --prefix client install
```

## 6) Lancement en local

### Option A - un seul terminal (recommande)

```bash
npm run dev
```

Cela lance:
- API backend sur `http://localhost:5000`
- Client Vite sur `http://localhost:5173`

### Option C - commande minimale sans script racine

```bash
npm --prefix server run dev
npm --prefix client run dev
```

### Option B - terminal separe

Backend:
```bash
npm --prefix server run dev
```

Frontend:
```bash
npm --prefix client run dev
```

## 7) Seed base de donnees

Quand MongoDB est lance:

```bash
npm run seed
```

Le seed:
- vide les collections users/products
- cree un compte admin demo
- insere des produits de demonstration

### Compte admin demo

- Email: `admin@cursormarket.cm`
- Mot de passe: `Admin@12345`

## 8) Scripts npm utiles

### Racine
- `npm run dev` : lance backend + frontend en parallele
- `npm run build` : build frontend
- `npm run start` : lance backend en mode production
- `npm run seed` : execute seed DB backend
- `npm run lint` : lint client + server

### Backend (`/server`)
- `npm run dev`
- `npm run start`
- `npm run seed`
- `npm run lint`

### Frontend (`/client`)
- `npm run dev`
- `npm run build`
- `npm run start` (vite preview)
- `npm run lint`

## 9) Fonctionnalites MVP implementees

### Authentification
- Inscription utilisateur
- Connexion utilisateur/admin
- Recuperation profil courant (`/auth/me`)
- Protection routes privees et routes admin (JWT)

### Produits
- CRUD produit (admin)
- Liste produits (client) + filtres categorie/recherche
- Fiche produit detaillee

Champs produit:
- `name`
- `description`
- `prixFCFA`
- `stock`
- `imageUrl`
- `category`

### Panier
- Ajouter/supprimer article
- Modifier quantite
- Persistance localStorage
- Calcul:
  - sous-total
  - frais de livraison (Douala/Yaounde/Autres)
  - total

### Checkout / Commandes
- Formulaire client:
  - nom
  - telephone
  - ville
  - quartier
  - adresse
- Livraison par zone:
  - Douala: 1500 FCFA
  - Yaounde: 2000 FCFA
  - Autres: 3000 FCFA
- Paiement:
  - `cash_on_delivery`
  - `mobile_money` (simulation avec reference generee)
- Creation commande en base
- Statuts:
  - `en_attente`
  - `confirmee`
  - `expediee`
  - `livree`
  - `annulee`

### Admin commandes
- Liste commandes
- Mise a jour statut
- Affichage details items/client

## 10) Exigences techniques couvertes

- Architecture claire `/server` + `/client`
- API REST versionnee `/api/v1/...`
- Gestion d'erreurs centralisee backend
- Validation backend (Zod)
- `.env.example` backend + frontend
- Seed script avec donnees de demo
- Index Mongo utiles:
  - Produits: `{ category, createdAt }` + index text
  - Commandes: `{ user, createdAt }`, `{ status, createdAt }`

## 11) Verification finale effectuee

Verification realisee dans cet environnement:

- `npm --prefix server run lint` ✅
- `npm --prefix client run lint` ✅
- `npm --prefix client run build` ✅

Pour verification complete execution (avec DB):

1. Lancer MongoDB local
2. `npm run seed`
3. `npm run dev`
4. Ouvrir `http://localhost:5173`
