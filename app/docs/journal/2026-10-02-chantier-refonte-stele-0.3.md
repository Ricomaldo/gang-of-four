---
title: 'Chantier — Refonte de la stèle (vers 0.3)'
created: '2026-10-02'
updated: '2026-11-11'
version: 0.3.0
status: active
type: chantier
---

# Chantier — Refonte de la stèle (vers 0.3)

**Statut (11/11) : conception consommée → contrat 0.3, A2 (domaine) + A3 (écran).** Ce fichier reste la trace de l'étude ; il ne fait plus foi pour le code. Seul reste ouvert le **canal visuel** (code direct dans le placard, ou brief Claude Design d'abord), à confirmer par Eric.

**Ce que c'était :** le lieu d'étude de la refonte de la stèle. Ici vivent le constat, les décisions d'entrée et les **pistes** — rien n'y est codable. Quand Eric déclare la conception tranchée, le résultat s'écrit en article codable au contrat (`2026-10-01-passe-0.3.md`, A3), pas avant.
**Source :** `FP-09` (`_commission/journal-pierre.md`) · théorie : `signature/ecrans/03-stele.md`, `signature/palmares.md`, `specs/specs-stats.md`.

## Doctrine (Eric, 02/10)

> *La partie a un tir très réglementé ; le palmarès est un champ nouveau, permis par l'app.*

La partie obéit aux règles du jeu (`_commission/regles-jeu.pdf`) — le score, l'arrêt à 100, le départage de fin de partie ne s'inventent pas. Le palmarès, lui, n'existe pas dans le jeu : c'est l'app qui l'ouvre, donc **sa doctrine est à nous** et elle mûrit avec le temps (ex. : `palmares.md` posait le « tenant reste » le 10/07 ; P1 le remet en question le 02/10). Conséquence pour le chantier : **ce qui touche la partie se vérifie contre les règles ; ce qui touche le palmarès se décide.**

## Le constat

Pierre : « Feuille finale pas clair » = la stèle (`journal-pierre`, FP-09). Eric la trouve aussi peu claire. Capture du 02/10 (simulateur, 7 parties de démo — `2026-10-02-stele-0.2.0-capture.png`) : trois joueurs à 2 parties gagnées, Bruno champion par les manches — la règle marche, **rien à l'écran ne le dit** ; en-têtes `P▲ P▼ M▲ M▼` sans clé. En interne aussi c'était flou : la doc se contredisait sur les branlées (réglé → contrat A2).

## Décisions d'entrée (Eric, 02/10) — la conception part de là

- **Refonte complète de l'écran**, chantier en soi (pas une retouche).
- Les en-têtes `P▲ P▼ M▲ M▼` **disparaissent**.
- **La langue de la table, pas celle du code.** « Manche » est une nomenclature de code ; entre joueurs on dit **« prendre / a pris la main »** et **« fini premier / dernier x fois »**. « Partie pliée » n'est pas leur langage. Ajouté le 02/10 (FP-04) : on dit **« a gagné »** (la manche) et **« distribue »**. « Finit dernier » prête à confusion sur la stèle.
- **Hiérarchiser** : distinguer ce qui compte vraiment (première vue) du tableau de stats complet — utile, **pas indispensable** en première vue.
- Les **emoji** restent abandonnés (cohérence de tout le design) ; leur retour **se discute**, il n'est pas acquis.
- **Les branlées ne comptent pas** — signé (→ contrat A2).
- Inchangé par la théorie, sauf piste contraire ci-dessous : deux trônes en miroir indépendants, le « monde étrange » proclamé, seuls les pôles comptent.

## Décisions de forme (Eric, 11/11)

1. **Première vue = les trônes + un tableau synthétique simplifié** dont on **déduit** qui tient les trônes : l'écran montre la preuve, plus besoin de l'expliquer.
2. **Ex aequo possibles** — P1 est **retenue** (ci-dessous). Un trône peut avoir plusieurs tenants ; seule une nouvelle partie les départage.
3. **Les mots** — proposés ci-dessous, à valider.
4. **Le tableau complet est repliable** (fermé par défaut).

## Les mots — proposés (11/11, à valider par Eric)

- **Trônes** : « le champion » / « le looser » (déjà à l'écran) ; à plusieurs : « les champions » / « les loosers », prénoms joints par « · ».
- **Sous le trône** : « 2 parties gagnées » (remplace « parties pliées ») · « dernier 4 fois » (remplace « 4 fois dernier »).
- **Tableau synthétique** (2 colonnes, les seules d'où se déduisent les trônes) : **« gagnées »** · **« dernier »**, sous un chapeau « parties ».
- **Tableau complet, repliable** — libellé **« détails »** (même mot que le filtre de la feuille). Deux groupes sous chapeau : **« parties »** (« jouées » · « gagnées » · « dernier ») et **« mains »** (« prises » · « dernier » — les fois premier / dernier d'une main). *Correction d'Eric (11/11) : « cartes données » écarté — ce qui compte, c'est le nombre de fois premier et dernier, pas les cartes.*

## Pistes

### P1 — Pas de départage forcé : ex aequo assumés *(Eric, 02/10)* — **retenue le 11/11**

Il peut y avoir **2 champions et 2 loosers, ou plus**. Le tie n'a pas besoin d'être forcé : si deux joueurs ont gagné autant de parties, ils sont **à égalité**, et **seule une nouvelle partie peut les départager**.

*Portée si retenue (constat, pas décision) :* ce n'est pas qu'un affichage — la piste **retire tout le départage** des trônes, pas seulement les branlées : les manches (2ᵉ maillon) et le « tenant reste » (`palmares.md` §Départage) tombent aussi. Le domaine changerait (`stats.ts` : un titre = un **ensemble** de prénoms, plus un seul) et les tests du tenant (`__tests__/stats.test.ts:187+`) seraient à réécrire. A2 (branlées hors départage) reste juste dans tous les cas — il deviendrait un pas intermédiaire.

## Ouvert (à concevoir, pas à coder)

- **Mesuré le 11/11** : hors de la stèle, une seule occurrence visible — le cartouche « Saisie de la manche » (`RoundScreen.tsx:361`) ; inchangée en 0.3 (contrat, HORS 0.3).
- ~~À mesurer : l'impact global du mot « manche ».~~ La règle « langue de la table » est posée pour la stèle, mais « manche » vit ailleurs dans l'app (au moins le cartouche du Round : « Saisie de la manche ») et dans les specs. Le chantier mesure où il apparaît à l'écran avant de décider s'il sort partout ou seulement de la stèle.

- Ce qui compte en première vue ; où vit le tableau complet.
- Le mot exact de chaque titre et compteur, dans la langue de la table.
- Si et comment l'égalité / le départage se lit à l'écran (lié à P1).
- Les emoji.
- Canal pressenti : Claude Design (comme le placard).
