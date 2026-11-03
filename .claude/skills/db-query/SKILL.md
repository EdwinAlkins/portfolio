---
name: db-query
description: Lire public/db.json (projets, articles, expériences) sans le charger en entier — lister, récupérer un élément ou quelques champs, chercher un mot, compter les valeurs d'un champ. À utiliser AVANT tout Read/cat de public/db.json, dès qu'il faut consulter le portfolio (quel projet, quelle techno, prochain id/order, retrouver un article, préparer une modification).
---

# db-query — lecture ciblée de `public/db.json`

`public/db.json` fait ~50 Ko (surtout des `longDescription`). Ne pas le lire en entier : demander
seulement ce qu'il faut avec le script ci-dessous (lecture seule, aucune dépendance).

```bash
node .claude/skills/db-query/db.mjs <commande>
```

| Commande | Sortie |
|---|---|
| `stats` | nombre d'éléments, prochain `id` / `order` libre, noms des champs par collection |
| `list <coll> [--fields a,b]` | une ligne par élément (tabulations), triée par `order` |
| `get <coll> <id\|slug> [--fields a,b]` | un élément en JSON — tout, ou seulement les champs demandés |
| `search <texte> [--coll c]` | éléments contenant le texte (insensible à la casse) + champs touchés |
| `values <champ> [--coll c]` | valeurs distinctes d'un champ avec leur nombre (défaut : `projects`) |

`coll` = `projects` | `articles` | `experiences`.

## Démarche

1. Partir du plus petit : `stats` ou `list`, puis `get` avec `--fields` sur l'élément visé.
2. Ne demander `longDescription` (le champ lourd) que si on doit vraiment la lire ou la modifier.
3. `search` pour retrouver un élément par mot-clé (techno, URL, nom) sans connaître son id.

Exemples :

```bash
node .claude/skills/db-query/db.mjs list projects
node .claude/skills/db-query/db.mjs list projects --fields id,title,technologies
node .claude/skills/db-query/db.mjs get projects fastgrpc3 --fields title,links,capsuleImage
node .claude/skills/db-query/db.mjs search grpc --coll articles
node .claude/skills/db-query/db.mjs values technologies   # suggestions de technos existantes
```

## Modifier le fichier

Ce skill est en lecture seule. Pour écrire, garder le format exact du fichier (indentation de 2,
non-ASCII échappé en `\uXXXX`, pas de saut de ligne final, ordre des clés) : `json.dumps(d, indent=2)`
en Python le reproduit. Pour les descriptions de projets, proposer le texte et attendre "valider"
avant d'écrire.

Test : `node --test .claude/skills/db-query/db.test.mjs`
