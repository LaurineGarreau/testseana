# Seanapps Pro · prototype

Prototype d'interface pour une concession de bateaux : tableau de bord par métier (directeur, commercial, technicien, atelier), fiche bateau avec plan interactif et journal, grille des capteurs de tout le parc et recherche universelle dans les 169 capteurs.

Les bateaux, clients et valeurs affichés sont des **données d'exemple**.

Ouvrir `index.html` dans un navigateur, ou visiter la version en ligne (GitHub Pages).

La page d'accueil affiche une double vue : l'app Pro à gauche, l'arborescence Seanapps Pro avant / après à droite (cliquable, reliée à l'app).

## Phases : Exploratoire et Prod

- **Exploratoire** (`index.html` à la racine) : toutes les idées, à tester et à discuter. C’est là que continuent les essais.
- **Prod** ([`prod/`](prod/)) : l’application telle qu’elle est proposée aux clients aujourd’hui (arborescence « Avant ») : menus d’origine, un seul tableau de bord, sans les ajouts exploratoires. C’est la base sur laquelle on ajoutera ce qui doit partir en production.
- Le bouton « Exploratoire / Prod » de la barre Prototype (engrenage à côté du logo) passe de l’une à l’autre en restant sur le même écran.

## Espace Kix

- **Kix** ([`kix/`](kix/)) : la version de Killian. Elle part de la v25 et avance à côté des autres espaces : page Capteurs en tableau de bord « à faire » (où sont le bateau et le client, qui appeler, contacts par port), survol et actions rapides.
- On l’ouvre avec « Kix » au bout du sélecteur d’espaces (Exploratoire · Prod · Prod 2 · Kix). Depuis Kix, le choix « Laurine | Kix » en haut à gauche ramène à l’Exploratoire.
- Ses versions repartent de v1 : copies dans `kix/versions/vN/`, liste dans `kix/versions.json`, étiquettes git `kix-v1`, `kix-v2`… (pour ne pas se mélanger avec les étiquettes `vN` des autres espaces).
- Données réelles : `node scripts/import-sensor-history.mjs kix` met à jour `kix/real-data.js` (sans argument, le script met à jour celui de la racine).
- Kix ne modifie que le dossier `kix/` et, ici, le lien « Kix » du sélecteur.

## Versions

Chaque version importante est conservée dans `versions/vN/` et listée dans `versions.json`. Les petits ajustements (icône, alignement) sont intégrés à la version suivante sans en créer une nouvelle. Le bouton « Versions » en haut de la page permet de les rouvrir.

| Version | Date | Contenu |
|---|---|---|
| v58 | 24/11/2026 | Prod 2 · nouvel espace : écran Insights repris exactement du design system Figma (46 bateaux, puces, menus, ronds capteurs, infobulle, aperçu du bateau) ; Prod · navigation et Insights refaits avec les icônes et logos du design system |
| v57 | 24/11/2026 | Prod · page Insights au style de la maquette (cartes bateaux, filtres, tri, comparer un capteur), nouvelle DA (Poppins, cadre bleuté, menu fin, sans barre de recherche), courbes en panneau à droite agrandissable, sélection libre de capteurs ; Exploratoire · Insights et essais désactivés par défaut, IA dans Essais |
| v56 | 19/11/2026 | Prod · cartes de notification allégées : badge et picto seulement, valeurs en mots |
| v55 | 19/11/2026 | Prod · parcours Capteurs étape 1 : recherche universelle, À traiter au tableau de bord, page Bateaux avec aperçu et capteurs en grand, courbe avec seuil et zoom, croiser deux capteurs |
| v54 | 19/11/2026 | Prod · parcours Capteurs étape 1 : À traiter au tableau de bord, capteurs par famille, courbe avec seuil et zoom, croiser deux capteurs |
| v53 | 19/11/2026 | Prod : page Bateaux à l’identique de l’app actuelle (liste, fiche, vue Capteurs avec « Afficher les capteurs ») |
| v52 | 19/11/2026 | Espace Prod = l’application proposée aux clients aujourd’hui : menus d’origine, un seul tableau de bord, sans les ajouts exploratoires |
| v51 | 19/11/2026 | Phases Exploratoire / Prod : tout le travail actuel en exploratoire, espace Prod (copie de l’app) et bouton pour passer de l’un à l’autre ; barre Prototype derrière un bouton discret |
| v50 | 18/11/2026 | Essais : capteurs virtuels (option logicielle) et empreinte du propriétaire ; encadrés compacts dans Capteurs |
| v49 | 18/11/2026 | Tableau de bord « Aperçu » en une page : question au parc, raccourcis, 4 chiffres avec visuel, à traiter, tendance et journal |
| v48 | 18/11/2026 | Tableau de bord en un seul écran, sans défilement (le détail s’ouvre dans un panneau latéral) |
| v47 | 18/11/2026 | Tableau de bord sur un écran : À traiter en premier, 4 indicateurs par profil, un graphique, le reste en dessous |
| v46 | 18/11/2026 | Fonctions à l’essai (bouton « Essais ») : parler au bateau, carnet de santé certifié, maintenance automatique ; Capteurs responsive |
| v45 | 18/11/2026 | Courbes au clic à l’identique de la v41 (détail, bateaux réels, panneau de la carte), aide une seule fois, bug des clics corrigé |
| v43 | 18/11/2026 | Capteurs plus calmes : couleur réservée à l’état, cartes à 4 éléments, menu « ⋯ », bateaux OK compacts, filtres sur une ligne |
| v42 | 17/11/2026 | Mode Suivi (prise en charge, le capteur confirme la réparation), « Personne ne s’en occupe », aperçu IA concret, tournée au port, arrivées du jour, alerte par ponton, compte à rebours et tri « Le plus urgent d’abord » |
| v41 | 17/11/2026 | Corrections : un seul état par bateau (mêmes chiffres dans les 4 modes), GPS non partagé à sa place au port, « En mer · place au retour » partout ; plus carte et vue bateau en grand, gestion des capteurs, suivi des alertes, offre unique Pro + IA |
| v40 | 17/11/2026 | Offres avec IA : Assistant IA (analyse du jour) et IA prédictive (pannes probables), aperçus floutés, comparatif des offres |
| v39 | 17/11/2026 | Tableau de bord : version « Pilotage » avec zoom dans les données au clic ; « Synthèse » simplifiée |
| v38 | 17/11/2026 | Tableau de bord : bouton « Version » pour essayer Classique, Synthèse ou Activité |
| v37 | 17/11/2026 | Retour à la v35 (contenu de la v33), sans vue d’ensemble capteurs |
| v35 | 17/11/2026 | Retour à la v33 (retire la vue d’ensemble de la v34) |
| v34 | 17/11/2026 | Vue d’ensemble capteurs : parc → famille → capteur → bateau → courbe, chiffres animés, fil d’Ariane, recherche par nom, modèle, n° de coque, propriétaire |
| v33 | 17/11/2026 | Retour sans Seanapps Pro+ (annule la v32), guides clients personnalisés gardés |
| v32 | 17/11/2026 | Seanapps Pro+ : pannes probables (courbe, estimation, confiance, données), aperçu flouté sans l’offre ; guides clients personnalisés |
| v31 | 17/11/2026 | Guides clients pas à pas et questions fréquentes, « Envoyer le guide » depuis l’alerte ou la fiche, suivi de lecture côté pro |
| v30 | 17/11/2026 | Capteurs du bateau : de série, ajoutés, recommandations commerciales (prix, raison, proposition) ou suggestions techniques sans prix selon le profil |
| v29 | 17/11/2026 | Alertes en mer : « À voir au retour au port », liste « À voir au retour » puis « Bateau revenu : à traiter », urgences toujours immédiates |
| v28 | 17/11/2026 | Contacter le client : Appeler et Envoyer un message prérempli depuis une alerte, bloc « À appeler en cas de problème » dans la fiche |
| v27 | 17/11/2026 | Carte du parc (Capteurs › Carte) : grappes, pastilles et légende-filtre par état, aperçu puis fiche, liste synchronisée, plan de secours |
| v26 | 17/11/2026 | Fiche bateau : identité copiable (nom, modèle, n° de coque), mini-carte de la dernière position, picto « Position non partagée » ; Capteurs en Cartes / Liste / Tableau |
| v13 | 12/11/2026 | Page Bateaux allégée : la liste ou la fiche, une seule à la fois, avec « À faire » en tête |
| v12 | 12/11/2026 | Profil fixé à la connexion (choix hors application), le directeur voit toutes les vues |
| v11 | 12/11/2026 | Guides : visite de bienvenue et nouveautés, écran assombri sauf la fonctionnalité montrée |
| v10 | 12/11/2026 | Déclaration de stock : bateaux à régulariser, mise en service en un clic |
| v9 | 12/11/2026 | Nouvelle vue du bateau : silhouette avec pastilles et liste des zones |
| v8 | 12/11/2026 | Toutes les icônes reprises de la bibliothèque Seanapps (bouton ⓘ compris) |
| v7 | 12/11/2026 | Guide des capteurs dans un bouton ⓘ, en haut de la page Capteurs |
| v6 | 12/11/2026 | Courbes : cartes comme avant, mois ou tout l’historique, vue d’ensemble qui croise les données |
| v5 | 12/11/2026 | Double vue app + arborescence avant / après, versions |
| v4 | 12/11/2026 | Courbes : historique au mois, vues ensemble / individuelle, zoom |
| v3 | 10/11/2026 | Proposition commerciale avec message et lien produit |
| v2 | 10/11/2026 | Page Bateaux alignée sur Seanapps Pro |
| v1 | 10/11/2026 | Premier prototype : tableau de bord par métier et capteurs |

## Prototypes gamification

Deux prototypes cliquables issus des benchmarks gamification (données d'exemple) :

- [`pro-gamification/`](pro-gamification/) : Seanapps Pro avec Ma journée, État du parc, checklist de mise en service, bilan du lundi, statut concession et délai de réponse.
- [`mobile-gamification/`](mobile-gamification/) : prototype de l'app propriétaire de Killian Hocquet (React, version compilée), avec les ajouts gamification : bilan de saison, missions, codes boutique, avantages du réseau, carte qui se dévoile, saisons, objectif de la flotte, registre pré-rempli, délai de réponse.
