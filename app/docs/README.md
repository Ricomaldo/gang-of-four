---
title: 'GANG — docs (porte d''entrée)'
created: '2026-07-10'
updated: '2026-11-11'
version: 0.2.4
status: active
type: index
---

# GANG — `docs/`

> **Où suis-je ?** La porte d'entrée du dossier. Cinq zones, chacune sa maison.
> Le **versioning marque l'ère** : `0.1.x` = build **alpha-core** (tag git
> `v0.1`, commit `f73a326`) · `0.2.x` = **alpha-signature** (le placard, tag
> `v0.2`, 0.2.0 sortie le 11/08).

## Les zones

| zone | ce qu'elle tient | ère |
|---|---|---|
| **`specs/`** | source de vérité du build (8 specs — voir table) | 0.2.x |
| **`signature/`** | l'identité (colonne + 5 piliers). Porte interne : `reshape.md` | 0.2.x |
| **`journal/`** | les traces datées (passes, rapport de soirée, handoffs) | mixte |
| **`claude_design/`** | handoff externe, **un dossier par round** (`brief/` envoyé · `retour/` revenu) : `1-alpha-core` (consommé) · `2-alpha-signature` (**clos 12/07**, convergé en 4 passes) | — |
| **`bugs.md`** | registre vivant des bugs (`BUG-NN`), à la racine | 0.1.0 |

→ hors `docs/` : `app/changelog.md` (versions produit).

## `specs/` — statut & maturité

Toutes **`active`** — **passe de révision 0.2 faite le 12/07, pilotée par la
signature** (fourches tranchées, cf. `signature/reshape.md`). La **maturité se
lit à la version.**

| spec | version | tient |
|---|---|---|
| `modele-donnees.md` | 0.2.3 | le modèle de données (siège, roster, partie, vrac) |
| `specs-techniques.md` | 0.2.1 | la stack, l'archi, les choix techniques |
| `logique-comptage.md` | 0.2.2 | la logique de score, noms de fonctions |
| `cas-reference-score.md` | 0.2.4 | les cas de référence (prouvés ; titres ex aequo depuis le 11/11) |
| `specs-anim-frime.md` | 0.2.3 | l'anim frime (le Gong) |
| `specs-partage.md` | 0.2.2 | le partage natif de la feuille |
| `specs-stats.md` | 0.3.0 | les stats & la frontière P1/P2 |
| `specs-ecrans.md` | 0.2.3 | l'IA, l'architecture d'écran et le thème *(née de la passe reshape)* |

## Le fil

`signature/` (l'identité, ce que l'app **est**) → `specs/` (le build, comment on
le **fait**) → le code (`app/src/`). Les specs **découlent** de la signature,
jamais l'inverse. `journal/` garde la trace, `bugs.md` le registre vivant.
