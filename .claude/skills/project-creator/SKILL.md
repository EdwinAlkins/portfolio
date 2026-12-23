---
name: project-creator
description: Ajouter un projet au portfolio ou retravailler un projet existant dans public/db.json (titre, descriptions, technos, tags, images, liens, expérience liée). À utiliser pour "nouveau projet", "ajouter un projet", "create project", "mettre à jour le projet X", ou toute réécriture de shortDescription / longDescription. En français.
---

# Project Creator — portfolio

Guider en français l'ajout ou la mise à jour d'un projet dans `public/db.json` : partir d'une phrase
ou d'un paragraphe, auto-compléter un maximum de champs, proposer plutôt que questionner, et
n'écrire dans le fichier qu'après validation explicite.

Pour **lire** `db.json` (prochain id/order, expériences, technos et tags existants, un projet
précis), utiliser le skill `db-query` — ne pas charger le fichier en entier :

```bash
node .claude/skills/db-query/db.mjs stats                      # prochain id / order
node .claude/skills/db-query/db.mjs list experiences           # ids d'expérience
node .claude/skills/db-query/db.mjs values technologies        # technos déjà utilisées
node .claude/skills/db-query/db.mjs values tags
node .claude/skills/db-query/db.mjs get projects <id|slug> --fields title,shortDescription,longDescription
```

---

## ⛔ Règle de validation

**Ne jamais écrire dans `db.json` sans un "valider" explicite** sur le texte final affiché à l'écran
(shortDescription + longDescription au minimum). Après toute demande d'ajustement ("ok réécris
avec…", "modifie…"), **reproposer** la nouvelle version et redemander "valider" — une demande de
modification n'est pas une autorisation d'écrire.

---

## ⚠️ Règle d'or : la longDescription

**Lisible et fluide, MAIS avec les mots-clés techniques bien visibles.**

Cible : le **recruteur technique** (pas le RH généraliste). Il doit comprendre le projet en
30 secondes ET retrouver les technologies et services précis qu'il recherche.

- **Nommer** les technologies, frameworks et services pertinents (FastAPI, Amazon EKS, AWS RDS,
  SQS, Argo Events, PgBouncer, Keycloak, Stripe, Kubernetes, Rust, Tauri…) et les mettre en **gras**.
- Toujours une phrase de **contexte métier** : le problème résolu, pour qui. Le recruteur veut
  les deux : ce que ça fait ET avec quoi c'est fait.
- **Expliquer ce que l'utilisateur peut faire** avec le projet, en phrases simples.
- Standards connus OK comme mots-clés (AES-256, SSO, zero-knowledge).
- ❌ Retirer le **jargon d'implémentation obscur** : variantes et paramètres bas niveau
  (AES-256-**CBC**, Argon2id **64 MiB / 3 itérations**, en-tête de 96 bytes), noms internes
  (`secrecy::Secret<T>`, `zeroize`, FTS5), formats binaires, listes de commandes ou d'API.

**Longueur adaptée au projet** : ~3 paragraphes est une base indicative, pas une obligation
(1-2 pour un petit projet, davantage pour un projet riche).

| Paragraphe | Contenu |
|---|---|
| **1. Contexte & valeur** | Ce que fait le projet, pourquoi c'est utile, pour qui |
| **2. Fonctionnalités** | Ce que l'utilisateur peut faire concrètement |
| **3. Approche & résultat** | Technologies (mots-clés recruteur), ce qui rend le projet intéressant, impact |

**Avant (à ne pas faire) :**

> La sécurité repose sur trois piliers : la dérivation de clé **Argon2id** avec 64 MiB de mémoire et
> 3 itérations, le chiffrement **SQLCipher AES-256-CBC**, et une vérification d'intégrité par
> **HMAC-SHA256** avec clé sur l'en-tête binaire de 96 bytes. Tout le matériel cryptographique est
> manipulé via `secrecy::Secret<T>`...

**Après (à faire) :**

> **RVaultPass** est un gestionnaire de mots de passe desktop qui garde l'intégralité de vos données
> sur votre propre machine — aucun serveur, aucun cloud, aucune donnée transmise sur internet. Tout
> est stocké dans un seul fichier chiffré.
>
> L'application permet de stocker et organiser tous vos identifiants, notes et codes à usage unique
> (TOTP) en toute simplicité. Elle propose un générateur de mots de passe fort, des codes TOTP qui
> se rafraîchissent en temps réel, une recherche instantanée, ainsi qu'une organisation par dossiers
> et tags.
>
> Développé avec **Rust** et **Tauri**, le projet a été conçu avec une approche "zero-knowledge" :
> l'interface ne voit jamais vos mots de passe en clair, et toutes les opérations sensibles sont
> traitées directement dans le noyau sécurisé de l'application.

---

## ✍️ Formatage disponible (vérifié dans le code)

La `longDescription` **n'est pas du Markdown** : elle passe par `parseDescription()`
(`src/views/Projects/Project.tsx`), qui ne gère que ceci.

**Supporté ✅**

- **Paragraphes** : séparés par une ligne vide (`\n\n` dans le JSON). Les lignes non vides
  consécutives sont fusionnées en un seul paragraphe.
- **Gras** : `**texte**` → `<strong>`, y compris dans les puces.
- **Puces** : lignes commençant par `- ` ou `* `. Une ligne vide ferme la liste.

**Non supporté ❌** (s'affiche tel quel, à éviter)

- Titres `#`, italique `*x*` (et `* ` en début de ligne devient une puce), listes numérotées `1.`
- Liens `[texte](url)`, code `` `x` ``, images, citations `>`, listes imbriquées

**`shortDescription`** : texte brut (`CardProject.tsx`), **aucun** formatage. Une ou deux phrases simples.

**Usage selon le projet**

- **Produit unique** (app, outil, lib) → paragraphes fluides, **gras** sur le nom et les mots-clés, pas de liste.
- **Composants multiples** → paragraphe d'intro + puces `- **Composant** : rôle`.
- Jamais une liste seule : toujours un paragraphe de contexte avant.

Échappement JSON : saut de ligne = `\n`, paragraphe = `\n\n`, liste = `\n- item1\n- item2`.

---

## ⚡ Déroulé : "une phrase → un projet"

Grouper les questions, proposer des valeurs par défaut, ne jamais bloquer sur un champ manquant.

### Étape 1 — Proposition initiale

Extraire de l'input : nom, contexte (pro/perso), technologies, mots-clés. Répondre :

```
📋 Proposition de projet

Nom : [déduit ou "À préciser"]
Catégorie : [déduite]
Type : Professionnel (Expérience : [entreprise]) | Personnel
Technologies : [extraites]
Tags suggérés : [selon contexte, en réutilisant les tags existants]

✅ "valider" → je génère les descriptions
✏️ "modifier [champ]: [valeur]"   ➕ "ajouter [détail]"   ❓ "aide tags"
```

### Étape 2 — Descriptions

Afficher `slug`, `status`, `shortDescription` et la `longDescription` complète (règle d'or +
formatage). Attendre "valider" ; sinon reproposer.

### Étape 3 — Visuels & liens

- `capsuleImage` : image de la carte. Fichier local → le placer dans `public/projects/<slug>/` et
  référencer `/portfolio/projects/<slug>/<fichier>` ; sinon une URL externe (logo officiel, image
  raw GitHub du dépôt…). En dernier recours : `https://picsum.photos/800/600`.
- `images` : captures d'écran (même règle de chemin), `[]` si aucune.
- `links` (optionnel, omis si vide) : clés connues `github`, `demo`, `documentation`, `dockerhub`,
  `pypi`, `article`, `marketplace` ; une valeur = une URL, ou une liste d'URLs s'il y en a plusieurs.
  Un article publié sur le projet va aussi dans la collection `articles` (voir `db-query list articles`).

### Étape 4 — Résumé final

Afficher le résumé complet (ou le JSON avec "voir json") et attendre "valider" / "confirm"
avant d'écrire. "annuler" abandonne sans rien écrire.

---

## 🧠 Auto-complétion

- **category** (valeurs existantes) : `API Service` (api, backend, service), `Desktop Application`
  (desktop, electron, tauri), `Library` (lib, package, crate), `Tool` (outil, CLI, extension),
  `Research Project` (recherche, étude), `Web Application` (défaut). `Mobile App` / `Other` si besoin.
- **status** : `Production` (fini, livré) ou `Beta` (en cours, test). L'éditeur db.json ne
  propose que ces deux valeurs.
- **experienceId** : `-1` pour un projet perso, sinon l'id de l'expérience (vérifier avec
  `db-query list experiences`) : D-ICE → 1, ASI → 2, LPG System → 3, EUVEKA → 4, Polytech → 5,
  IUT de Valence → 6. Si ambigu, demander "pro ou perso ?" en listant les expériences.
- **technologies** : minuscules (`python`, `rust`, `fastapi`) ; réutiliser les noms existants (`values technologies`).
- **tags** : 3-6 tags en Title Case ; réutiliser les tags existants (`values tags`).
- **slug** : titre en kebab-case (minuscules, tirets, sans accents ni caractères spéciaux).
- **releaseDate** : date du jour (`YYYY-MM-DD`) si non précisée.
- **order** : position dans la liste Projects (1 = premier). Par défaut à la fin (`next order`
  de `stats`) ; pour l'insérer ailleurs, décaler les `order` suivants.

---

## 📦 Objet projet (ordre des clés à respecter)

```json
{
  "id": 20,
  "order": 20,
  "title": "Project Name",
  "slug": "project-name",
  "shortDescription": "Une ou deux phrases, texte brut.",
  "longDescription": "Paragraphe 1.\n\nParagraphe 2 avec **FastAPI**.\n\n- **Composant** : rôle",
  "capsuleImage": "/portfolio/projects/project-name/cover.png",
  "images": [],
  "technologies": ["python", "fastapi"],
  "tags": ["Open Source", "Python"],
  "category": "Library",
  "releaseDate": "2026-01-15",
  "status": "Production",
  "links": { "github": "https://github.com/EdwinAlkins/project-name" },
  "experienceId": -1
}
```

---

## 📝 Écriture dans db.json (après "valider")

1. `stats` (db-query) pour le prochain `id` et `order`.
2. Copier le fichier actuel vers `public/db.json.bak`.
3. Écrire en **conservant le format exact** du fichier (indentation 2, non-ASCII échappé en
   `\uXXXX`, pas de saut de ligne final) — `json.dumps(d, indent=2)` en Python le reproduit :

   ```bash
   cp public/db.json public/db.json.bak && python3 - <<'EOF'
   import json
   d = json.load(open('public/db.json', encoding='utf-8'))
   d['projects'].append({...})  # ou modifier le projet existant
   open('public/db.json', 'w', encoding='utf-8').write(json.dumps(d, indent=2))
   EOF
   ```

4. Vérifier : `node .claude/skills/db-query/db.mjs get projects <slug> --fields id,order,title`,
   puis `git diff --stat` (seules les lignes du projet doivent bouger).
5. `npm run build` pour attraper une erreur TypeScript.
6. Donner l'URL : `/portfolio/project/<slug>` (l'ancien format avec l'id numérique marche encore).
   Rappeler que les images peuvent être remplacées plus tard par de vraies captures.

Alternative manuelle : `npm run db-editor` (éditeur local sur http://127.0.0.1:5174).
