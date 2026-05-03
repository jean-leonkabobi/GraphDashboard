# MoonRow Dashboard

<div align="center">

![MoonRow Dashboard](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React](https://img.shields.io/badge/React-18.3-61DAFB.svg?logo=react)
![Vite](https://img.shields.io/badge/Vite-6.0-646CFF.svg?logo=vite)
![License](https://img.shields.io/badge/license-MIT-green.svg)

**Un tableau de bord analytique moderne et interactif construit avec React et Vite**

</div>

---

## Aperçu

<div align="center">
  <img src="src/assets/screenshot.png.png" alt="MoonRow Dashboard" width="800"/>
</div>

## Fonctionnalités

### Visualisations de Données
- **Statistiques en temps réel** - Cartes de métriques avec animations de compteur
- **Graphiques interactifs** - Barres, lignes et jauges de progression
- **Données géographiques** - Top 5 des pays avec barres de pourcentage
- **Rétention utilisateur** - Cohorts de rétention sur 8 mois
- **Performance mensuelle** - Graphiques multi-séries avec légende

### Design & UX
- **Design épuré** - Interface claire et professionnelle
- **Animations fluides** - Transitions et micro-interactions élégantes
- **Responsive** - Adapté à tous les écrans
- **Interactions hover** - Retour visuel sur chaque élément
- **Palette cohérente** - Thème clair avec accents rouge/orange

### Sections du Dashboard
- **Today's Increase** - Ventes du jour et répartition par type
- **Billing & Transactions** - Paiements reçus, factures créées, annulations
- **Target Sales** - Objectifs de vente et clients fidèles
- **Top Countries** - Performance par pays avec drapeaux
- **User Retention** - Taux de rétention sur 8 mois
- **Monthly Chart** - Évolution quotidienne, hebdomadaire, mensuelle et annuelle

## Démo

### Installation rapide

# Cloner le repository
git clone https://github.com/votre-username/GraphDashboard.git

# Aller dans le dossier
cd GraphDashboard

# Installer les dépendances
npm install

# Lancer en développement
npm run dev
Le dashboard sera accessible sur http://localhost:5173

Technologies
Technologie	Version	Description
React	18.3	Bibliothèque UI
Vite	6.0	Build tool
Recharts	2.15	Visualisation de données
React Icons	5.4	Icônes
CSS3	-	Styles et animations

Composants Principaux
Dashboard (Dashboard.jsx)
Composant principal orchestrant l'ensemble du tableau de bord

Gestion des données mockées

Layout responsive en grille

Animations d'entrée coordonnées

StatCard (StatCard.jsx)
Carte de métrique réutilisable

Affichage valeur + tendance

Icône personnalisable

Animations au hover

Charts Components
LineChartComponent - Évolution temporelle

BarChartComponent - Comparaisons catégorielles

PieChartComponent - Répartition proportionnelle

AreaChartComponent - Tendances avec dégradé

Données Mockées
Le fichier mockData.js contient toutes les données de démonstration :

javascript
export const globalStats = { ... }    // Statistiques globales

export const ticketBreakdown = [ ... ] // Répartition des tickets

export const billingData = [ ... ]     // Données de facturation

export const targetSales = { ... }     // Objectifs de vente

export const topCountries = [ ... ]    // Performance par pays

export const monthlyChartData = [ ... ] // Données mensuelles

export const retentionData = [ ... ]   // Rétention utilisateur

Personnalisation
Modifier les couleurs
Dans Dashboard.css, les variables de couleur principales :

css
/* Couleurs principales */
--primary: #FF6B6B;      /* Rouge corail */

--secondary: #FF8E8E;    /* Rose */

--tertiary: #FFB5B5;     /* Rose pâle */

--success: #22c55e;      /* Vert */

--background: #ffffff;   /* Fond blanc */

Ajouter des données réelles
Remplacer mockData.js par un appel API :

javascript
// Exemple avec fetch

useEffect(() => {
  fetch('/api/dashboard')
    .then(res => res.json())
    .then(data => setDashboardData(data));
}, []);

Scripts Disponibles
bash
# Développement
npm run dev          # Lance le serveur de développement
npm run build        # Build production
npm run preview      # Prévisualise le build
npm run lint         # Vérifie le code

Déploiement
Vercel
bash
npm i -g vercel
vercel
Netlify
bash
npm run build
# Déposer le dossier /dist sur Netlify
GitHub Pages
bash
npm run build
npm run deploy

Contribution
Les contributions sont les bienvenues !

Fork le projet

Créer une branche (git checkout -b feature/AmazingFeature)

Commit les changements (git commit -m 'Add AmazingFeature')

Push la branche (git push origin feature/AmazingFeature)

Ouvrir une Pull Request

License
Distribué sous licence MIT. Voir LICENSE pour plus d'informations.

Contact
Jean-Leon Kabobi kabobi.jeanleon.dev@gmail.com

Lien du projet : https://github.com/jean-leonkabobi/GraphDashboard

