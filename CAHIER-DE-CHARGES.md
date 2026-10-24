# Cahier de charges : Voyage

**Équipe** : Jérémy Thériault, Zackary Warren
<br>
**Thème** : Espace - explicatif
<br>
**Storyboard Figma** : https://www.figma.com/design/lAbxz2zQBn7ChnDACQBMGW
<br>
**Brainstorm Figma** : https://www.figma.com/board/FHpy3b8xiuXT0MfYUFIo9o

## 1. Le concept

Ce récit plonge le visiteur dans les profondeurs de l'univers, depuis la naissance des étoiles jusqu'aux zones d'ombre insondables du cosmos. À travers ce voyage visuel, le spectateur fait l'expérience du vertige cosmique et prend conscience de l'infinie petitesse de l'être humain face au gigantisme de l'espace. L'objectif est de susciter à la fois une fascination totale et une humilité profonde face aux lois qui régissent l'inconnu. Ce projet s'adresse aux passionnés d'astronomie, aux esprits curieux et à tous ceux qui cherchent à s'évader au-delà des limites terrestres.

**En une phrase** : Une traversée visuelle et sensorielle de l'immensité spatiale invitant à contempler la beauté brute et le vertige absolu du cosmos.

## 2. Le storyboard

Le voyage commence à bord de la Station spatiale internationale. Les portes de la station se ferment pour nous mener dans un long voyage à travers l’Univers. Mais avant cela, nous devons nous rendre sur la Lune. À la suite d’une explication approfondie de la gravité et de son utilité, le système solaire apparaît au sein d’une galaxie. Cependant, cette galaxie paraît bien petite face à l’immensité de l’Univers.

**Lien Figma** : https://www.figma.com/design/lAbxz2zQBn7ChnDACQBMGW

## 3. Les chapitres

6 à 8 chapitres, environ 100 à 250 mots chacun. Au plus 1 animation signature par chapitre, et au plus 2 sections épinglées dans tout le récit.

| # | Titre | Ce que le chapitre raconte | Animation signature | Technique | Médias | Responsable |
|---|---|---|---|---|---|---|
| 1 | Le grand départ : à la découverte de l’Univers | On découvre l'histoire de la terre. | Fermeture des portes du SAS | GSAP + ScrollTrigger | terre, porte | Jérémy |
| 2 | Sur la Lune : les secrets de la gravité | Les fonctions de la lune pour la terre. | Personnage qui marche sur la lune | GSAP + ScrollTrigger | lune, personnage, terre | Jérémy |
| 3 | Le royaume du Soleil : notre système solaire | À quoi sert notre système solaire. | Défilement de gauche à droite. Nous allons peut-être également ajouter la possibilité de cliquer sur une planète pour zoomer dessus et afficher ses détails | GSAP + ScrollTrigger | Système solaire | Jérémy |
| 4 | La cité des étoiles : naissance des galaxies | C'est quoi une galaxie. | La galaxie tourne sur elle-même en effectuant un zoom-out.  | GSAP + ScrollTrigger | Galaxie | Zackary |
| 5 | Le mystère des trous noirs | La création d'un trou noir et sa physique. | Des graphiques de statistiques avec des formules mathématiques | GSAP + ScrollTrigger | Trou noir | Zackary |
| 6 |  Aux frontières de l’infini : les origines de l’Univers | L'immensité de l'univers | Effet de particule interactif sur l'arrière plan | GSAP + ScrollTrigger | Aucun | Zackary |

Vérification : chaque technique (CSS au défilement, GSAP + ScrollTrigger, IntersectionObserver) apparaît au moins une fois.

## 4. La matrice de responsabilités

| Élément | Responsable | Ce que ça comprend |
|---|---|---|
| Chapitres 1,2,3 | Jérémy | Contenu, intégration, animations |
| Chapitres 4,5,6 | Zackary | Contenu, intégration, animations |
| Média animable 1 : SVG | Jérémy | Préparation et intégration |
| Média animable 2 : SVG | Zackary | Préparation et intégration |
| Composant Vue : barre de progression et navigateur de chapitres si le temps le permet | Zackary | |
| *Fetch* externe et dataviz | Jérémy | |
| Chargement des chapitres (JSON) | Jérémy | |
| Structure commune (HTML, CSS de base, mise en page) | Ensemble | |

## 5. Le modèle de données

Un exemple d'objet chapitre, tel qu'il sera dans votre fichier JSON :

```json
{
  "id": 1,
  "titre": "La forêt s'éveille",
  "texte": "...",
  "medias": [
    { "type": "image", "src": "assets/images/foret-fond.webp", "alt": "..." }
  ]
}
```

***Le modèle de données sera mis à jour lorsque nous allons être rendus à cette étape dans le développement, car pour le moment nous ne savons pas encore exactement comment nos pages vont être structurées.***

## 6. La dataviz

L'API sera choisie au cours du mer. 11 nov. Pour l'instant, décrivez l'idée.

- **Chapitre** : Chapitre 2
- **Genre de données souhaitées** : Affichage de données relatif à la lune.
- **Ce qu'elles racontent dans le récit** : Les différentes données pourrait afficher la gravité lunaire, la distance moyenne Terre-Lune et le temps nécessaire à la lumière pour parcourir cette distance.
- **Pistes d'API, si vous en avez trouvé** : La NASA pourrait être une bonne option. 

## 7. L'inventaire des médias

| Média | Chapitre | Source (produit, banque, IA) | Format | Responsable |
|---|---|---|---|---|
| terre, porte | 1 | IA | WEBP à changer le format |  Jeremy |
| lune, personnage | 2 | IA | WEBP à changer le format |  Jeremy |
| systeme | 3 | IA | WEBP à changer le format |  Jeremy |
| galaxie | 4 | IA | WEBP à changer le format |  Zackary |
| trou noir | 5 | IA | WEBP à changer le format |  Zackary |

Médias animables choisis :

- Jérémy : porte, pour le chapitre 1
- Jérémy : personnage, pour le chapitre 2
- Jérémy : planète, pour le chapitre 3
- Zackary : galaxie, pour le chapitre 4

## 8. Les choix technologiques

[Pour chaque outil, 1 ou 2 phrases : pourquoi lui, pour ce projet.]

- **GSAP + ScrollTrigger** : GSAP nous permettra de créer des animations fluides en harmonie avec notre projet, tandis que son extension ScrollTrigger nous aidera à rendre le site dynamique en déclenchant des animations au défilement de la page.
- **Vue.js (CDN)** : [Aucune connaissance de cette outils encore]
- **Hébergement** : Le site sera hébergé sur GitHub Pages, une solution simple et gratuite permettant d’héberger des projets web légers comme celui que nous allons créer.
- **Autres** (Anime.js, Chart.js, etc., s'il y a lieu) : Nous allons utiliser Chart.js pour générer des graphiques lors de notre 5ème chapitre sur le trou noir. Nous allons aussi nous servir de particles.js par Vincent Garreau, une librairie permettant de créer toute sorte de particule, ce qui nous permettra de générer des étoiles qui flottent ou bien les particules présentes lors du chapitre 6 à la frontière de l'infini.

## 9. Le calendrier de l'équipe (jusqu'au prototype du 13 nov.)

| Semaine | [Prénom] | [Prénom] |
|---|---|---|
| 23 oct. | Zackary | Jérémy |
| 28 oct. | Zackary | Jérémy |
| 4 nov. | Zackary | Jérémy |
| 11 nov. | Zackary | Jérémy |

## 10. Les risques et le plan B

1. Le premier risque serait de ne pas avoir le temps de faire le zoom-in dans le chapitre 3 sur les planètes et d'afficher leurs informations. Il n'y aurait pas de plan B vu que l'animation n'est pas 100% essentielle à l'ensemble du projet. 
2. Le deuxième risque serait l'animation du personnage qui marche. Si nous n'y arrivons pas, nous allons simplement laisser l'astronaute sur place en le faisant regarder la Terre avec un effet de parallaxe pour bouger l'étoile et la Terre plus loin, comme si la lune tournait autour de la Terre.
