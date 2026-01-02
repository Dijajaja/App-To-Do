# 📝 To-Do App Avancée

Application web de gestion de tâches développée avec React, permettant d'organiser efficacement ses activités quotidiennes.

## 🚀 Fonctionnalités

### Gestion des utilisateurs
- Connexion simplifiée avec nom d'utilisateur
- Sauvegarde de session dans le LocalStorage
- Restauration automatique de la session

### Gestion des tâches (CRUD complet)
- ✅ **Création** : Ajout de nouvelles tâches avec tous les détails
- ✏️ **Modification** : Édition complète des informations d'une tâche
- 🗑️ **Suppression** : Suppression avec confirmation
- 👁️ **Consultation** : Affichage détaillé de toutes les tâches

### Informations des tâches
Chaque tâche contient :
- Titre (obligatoire)
- Description (optionnelle)
- Catégorie (Personnel, Travail, Études, Autre)
- Priorité (Faible, Normale, Urgente)
- Statut (À faire, En cours, Terminée)
- Date de création (automatique)
- Date limite (définie par l'utilisateur)

### Filtres et recherche
- 🔍 Recherche par titre
- 🏷️ Filtrage par statut
- ⚡ Filtrage par priorité
- 📁 Filtrage par catégorie
- Combinaison de plusieurs filtres simultanément

### Tableau de bord
- 📊 Statistiques complètes :
  - Nombre total de tâches
  - Nombre de tâches terminées
  - Nombre de tâches en cours
  - Pourcentage de progression
- 📈 Barre de progression visuelle

### Interface utilisateur
- 🎨 Design moderne et responsive
- 🌓 Support du mode sombre (via préférences système)
- 🏷️ Badges colorés pour les priorités
- 📱 Compatible mobile et desktop
- ✨ Animations et transitions fluides

## 🛠️ Technologies utilisées

- **React 19** - Bibliothèque JavaScript pour l'interface utilisateur
- **Vite** - Outil de build et serveur de développement
- **React Router DOM** - Routage côté client
- **Tailwind CSS** - Framework CSS utilitaire
- **Context API** - Gestion d'état globale
- **LocalStorage** - Persistance des données côté client

## 📦 Installation

1. **Cloner ou télécharger le projet**

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Lancer le serveur de développement**
   ```bash
   npm run dev
   ```

4. **Ouvrir dans le navigateur**
   L'application sera accessible sur `http://localhost:5173`

## 🏗️ Structure du projet

```
src/
├── components/          # Composants réutilisables
│   ├── TaskForm.jsx    # Formulaire de création/édition
│   ├── TaskList.jsx    # Liste des tâches
│   ├── TaskItem.jsx    # Carte d'une tâche
│   └── Filters.jsx     # Composant de filtrage
├── pages/              # Pages de l'application
│   ├── Login.jsx       # Page de connexion
│   └── Dashboard.jsx   # Tableau de bord principal
├── context/            # Context API
│   └── TaskContext.jsx # Contexte global des tâches
├── utils/              # Utilitaires
│   └── localStorage.js # Gestion du LocalStorage
├── App.jsx             # Composant principal avec routing
└── main.jsx            # Point d'entrée de l'application
```

## 🎯 Utilisation

1. **Première utilisation**
   - Entrez votre nom ou pseudo sur la page de connexion
   - Cliquez sur "Commencer"

2. **Créer une tâche**
   - Cliquez sur "➕ Nouvelle tâche"
   - Remplissez le formulaire
   - Cliquez sur "Ajouter"

3. **Modifier une tâche**
   - Cliquez sur "✏️ Modifier" sur une tâche
   - Modifiez les informations souhaitées
   - Cliquez sur "Modifier"

4. **Supprimer une tâche**
   - Cliquez sur "🗑️ Supprimer" sur une tâche
   - Confirmez la suppression

5. **Filtrer et rechercher**
   - Utilisez les filtres en haut de la page
   - Tapez dans la barre de recherche pour filtrer par titre
   - Combinez plusieurs filtres pour des résultats précis

## 📱 Responsive Design

L'application est entièrement responsive et s'adapte à tous les écrans :
- 📱 Mobile (< 768px)
- 💻 Tablette (768px - 1024px)
- 🖥️ Desktop (> 1024px)

## 💾 Stockage des données

Les données sont stockées localement dans le navigateur via le **LocalStorage** :
- Les données persistent même après fermeture du navigateur
- Chaque utilisateur a ses propres tâches
- Les données sont automatiquement sauvegardées

## 🚀 Build de production

Pour créer une version de production :

```bash
npm run build
```

Les fichiers optimisés seront générés dans le dossier `dist/`.

## 📝 Scripts disponibles

- `npm run dev` - Lance le serveur de développement
- `npm run build` - Crée une build de production
- `npm run preview` - Prévisualise la build de production
- `npm run lint` - Vérifie le code avec ESLint

## 🔮 Évolutions possibles

- Authentification sécurisée (JWT, OAuth)
- Backend serveur (Django, Laravel, Node.js)
- Synchronisation multi-appareils
- Notifications push
- Partage de tâches entre utilisateurs
- Pièces jointes et commentaires
- Rappels et notifications

## 📄 Licence

Ce projet est un projet éducatif et peut être utilisé librement.

## 👨‍💻 Auteur

Développé dans le cadre d'un projet d'apprentissage React.

---

**Note** : Cette application est conçue pour être un projet portfolio démontrant des compétences en développement React frontend.
