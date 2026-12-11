# Partiel 1 — Conception d'interfaces avec framework

Ce partiel porte sur la réalisation du **tableau de bord personnel** de l'utilisateur connecté sur Ecoda : défis du jour, jauge de progression, historique d'actions et badges obtenus.

## Fake API

Pour développer le dashboard sans dépendre d'un vrai back-end, ce dossier fournit une **fake API en lecture seule** ([`db.json`](./db.json)) servie via [json-server](https://github.com/typicode/json-server).
Ces données sont accessibles directement en HTTP depuis le front, sans Docker ni base de données à installer.

### Démarrage

```bash
npm install
npm start
```

L'API est servie sur `http://localhost:3001`.

### Ressources disponibles

| Endpoint                         | Contenu                                                   |
|----------------------------------|-----------------------------------------------------------|
| `GET /users`                     | Léa (id 1) et Karim (id 2)                                |
| `GET /ecologicalGoals`           | catalogue des 3 objectifs écologiques                     |
| `GET /userGoals?userId=2`        | objectif suivi par un utilisateur, avec progression       |
| `GET /challenges`                | catalogue des 12 défis                                    |
| `GET /challenges?goalId=1`       | défis filtrés par objectif                                |
| `GET /challengeActions?userId=2` | journal de bord d'un utilisateur (défis proposés/validés) |
| `GET /badges`                    | catalogue des 8 badges                                    |
| `GET /userBadges?userId=2`       | badges débloqués par un utilisateur                       |

json-server supporte le filtrage par n'importe quel champ en query string (`?userId=2`), la pagination (`_page`, `_limit`) et le tri (`_sort`, `_order`) — voir la [doc officielle](https://github.com/typicode/json-server#routes).

### Personas

- **Léa** (`userId: 1`) : nouvelle utilisatrice — objectif choisi il y a 2 jours, aucun défi validé, aucun badge débloqué (permet de tester l'état « badges grisés »).
- **Karim** (`userId: 2`) : utilisateur régulier — 7 défis validés d'affilée (streak), 115 points cumulés, 4 badges débloqués, un défi du jour encore « proposed ».

### Limites assumées

Cette API est **read-only par convention** : le front ne doit consommer que des `GET`. json-server accepte techniquement `POST`/`PATCH`/`DELETE`, mais aucune logique de calcul (score, badges, streak) n'est appliquée derrière — une mutation n'aurait pas d'effet cohérent sur les données liées. Pour simuler la validation d'un défi côté UI, gérez l'état localement dans le framework (store/état de composant), sans compter sur la persistance de l'API.

## Charte graphique

Le design de ce dashboard peut suivre le dossier **[`charte-graphique/`](../charte-graphique)**, fourni comme source d'inspiration (plusieurs pistes : `fun.html`, `sober.html`, `terminal.html`). 

Points d'attention spécifiques au dashboard :

- **Cards de défi** : différenciez les états (proposé / validé / à retenter) par une icône ou un libellé en plus de la couleur — jamais par la couleur seule.
- **Jauge de progression animée** : reste sobre.
- **Fil d'activité / liste de badges** : valorisent la régularité sans transformer l'interface en jeu vidéo tape-à-l'œil — cohérent avec la posture « 100 % encouragement, 0 % culpabilisation » d'Ecoda.
- **Impact cumulé** (ex. « 12 kg de CO₂ économisés ») : mise en valeur du chiffre, sans effet de compte à rebours ou de score anxiogène.

## Contraintes techniques

- Framework moderne au choix (React, Vue ou Angular)
- Composants réutilisables : card de défi, jauge de progression, fil d'activité, liste de badges
- Gestion des états (défi en cours / validé / à retenter, objectif atteint / en progression)
- Routing, formulaires de validation d'action, gestion d'état global
- Accessibilité RGAA et contrastes WCAG AA
