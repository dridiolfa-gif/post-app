# Le Quotidien - Application CRUD Posts

Application React (Vite) connectee a l'API JSONPlaceholder pour gerer des posts avec les operations CRUD.

## Objectif du projet

L'application permet de :

1. Afficher tous les posts
2. Voir le detail d'un post
3. Ajouter un post
4. Modifier un post
5. Supprimer un post

## Technologies utilisees

- React
- React Router DOM
- Vite
- API REST JSONPlaceholder

## Structure du projet

- src/App.jsx : routage principal et en-tete
- src/App.css : style journal ancien
- src/services/api.js : appels API
- src/components/Posts.jsx : liste + recherche + suppression depuis la liste
- src/components/Post.jsx : carte d'un post
- src/components/PostDetails.jsx : details + suppression
- src/components/AddPost.jsx : formulaire d'ajout
- src/components/UpdatePost.jsx : formulaire de modification

## Installation

Prerequis : Node.js installe

1. Installer les dependances

```bash
npm install
```

2. Lancer le serveur de developpement

```bash
npm run dev
```

3. Ouvrir l'URL affichee par Vite (en general http://localhost:5173)

## Build de production

```bash
npm run build
```

Le dossier genere est : dist/

## Routes principales

- / : liste des posts
- /posts/new : ajout d'un post
- /posts/:id : detail d'un post
- /posts/:id/edit : modification d'un post

## API utilisee

Base URL : https://jsonplaceholder.typicode.com/posts

- GET /posts
- GET /posts/:id
- POST /posts
- PUT /posts/:id
- DELETE /posts/:id

## Notes

- JSONPlaceholder est une API de demonstration : les ecritures (POST/PUT/DELETE) ne sont pas persistantes de maniere definitive.
- L'interface est entierement en francais.
