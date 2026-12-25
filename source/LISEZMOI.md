# Premier poste : les sources

L'appli est une seule page, sans dépendance ni serveur. `construire.py` l'assemble à partir des fichiers de ce dossier.

    python3 construire.py      # écrit la page dans publie/
    bash essais/tout.sh        # construit, puis lance tous les essais
    python3 essais/liens.py    # ouvre chaque lien et signale ceux qui sont morts
    bash publier.sh "message"  # essais, mise en ligne, contrôle de la version en ligne

Les essais demandent Chrome et `npm install`. L'appli, elle, n'en a pas besoin.

## Où se trouve quoi

| Dossier | Contenu |
|---|---|
| `page.html` | Le squelette. Les repères `{{fichier}}` fixent l'ordre d'assemblage |
| `donnees/postes.js` | Postes offerts, établissements, villes, carte, temps de train, logos |
| `donnees/vraie-vie.js` | Les fiches sourcées de l'onglet « Vraie vie », et le moment du jeu qui y renvoie (`VERS`) |
| `appli/` | Duels, carte, fiches, profil, parcours, musique, démarrage |
| `garde/` | Le jeu « Garde » |
| `annee/` | Le jeu « Année 1 » |
| `css/` | Un fichier par partie |
| `fixe/` | Icônes, manifeste, fonctionnement hors connexion |

Dans `annee/` :

- `moteur.js` : le modèle de l'hôpital, sans dessin. Budget, fatigue, dialogue, départs, projets ;
- `crises-moteur.js`, `evenements.js`, `histoire.js`, `styles-et-dossiers.js` : les textes et leurs règles ;
- `agents.js` : les huit agents à suivre, leurs épisodes et le règlement ; `gens-moteur.js` : tous les agents, un par un, avec leur caractère, leur grade, leur camp et les postes de cadre ; `agents-ecran.js` : les scènes dessinées, l'onglet Agents et les cartes ;
- `patients.js` : les demandes des malades, le plan des lits, la vie du séjour et la note ; `patients-ecran.js` : leurs scènes et l'onglet Patients ;
- `carriere.js` : les postes, leurs onglets, leurs objectifs et ce que font les collègues ; `carriere-ecran.js` : le choix du poste et la promotion ;
- `constructions.js` : les bâtiments à débloquer, les niveaux de l'hôpital, ce qu'ils changent dans les crises et ce qu'une crise ratée laisse fermé ;
- `sauvegardes.js` : une fiche par partie, gardée quand on en commence une autre ; récupération des anciennes ; noms des hôpitaux ;
- `saisons.js` : les couleurs, la météo et le décor de chacun des douze mois ;
- `tour.js` : le tour de jeu, l'onglet Situation, l'onglet Agir, le compte rendu ;
- `jauges-et-departs.js` : l'explication des jauges et ceux qui veulent partir ;
- `tutoriel.js` : le mois guidé, étape par étape ; `films.js` : les petites scènes animées, dont les rendez-vous avec la cheffe ; `revue.js` : le bilan de fin décembre ;
- les autres : cartes, graphiques, crises, fins.

## Règles à garder

- Tous les scripts partagent les mêmes noms : l'ordre de `page.html` compte. `essais/code.cjs` signale les noms inconnus, les doublons et les fichiers oubliés.
- L'adresse de l'appli ne change jamais. La page est publiée deux fois, à la racine et dans `premier-poste/`, car les deux adresses ont été partagées.
- Les parties sont enregistrées dans le navigateur, sous des clés qui commencent par `premier-poste`. Un champ ajouté à une partie doit pouvoir manquer : `essais/ancienne-partie.cjs` le vérifie.
- Aucun nom d'élève, aucune donnée de stage, aucun logo sans licence libre.
- `falc.html` et `README.md`, à la racine du dépôt, appartiennent au groupe 10.

## Ajouter une année de postes

Ajouter les lignes dans `POSTES`, en tête de `donnees/postes.js`, avec les mêmes champs, puis l'établissement dans `ETAB` s'il est nouveau.
