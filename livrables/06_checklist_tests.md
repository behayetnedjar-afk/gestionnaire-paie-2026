# Checklist de tests — modernisation du site

Le test automatisé de bout en bout (Edge sans fenêtre) couvre les points marqués **[auto]**. Il passe à 74/74 dans trois configurations : 1 280 px, 400 px, et 400 px avec mouvement réduit.

## Non-régression (fonctions existantes)

- [ ] [auto] Accueil : 8 cartes d'outils et 10 modules ; chiffres légaux 2026 affichés **sans animation**.
- [ ] [auto] QCM module 1 : filtres (niveau, calcul, dernières erreurs, thème), correction, référence, piège, résultat.
- [ ] [auto] Examen blanc : chronomètre, grille, « à revoir », remise de la copie, correction ; temps majoré d'un tiers.
- [ ] [auto] Flashcards : répétition espacée, raccourcis Espace et 1 à 4.
- [ ] [auto] Glossaire (65 termes, ancres), calendrier (report des échéances, jours fériés), recherche.
- [ ] [auto] Suivi de lecture du cours.
- [ ] Simulateur de bulletin : exemple « Mme Martin », net payé 2 006,17 € ; impression.
- [ ] Calculateurs : les 8 formulaires.
- [ ] Paramètres 2026 : filtre « À VÉRIFIER » ; avertissement légal présent en pied de page.
- [ ] Export, import et effacement de la progression.

## Design et accessibilité

- [ ] [auto] Bascule clair / sombre : `aria-pressed` change, le choix est mémorisé, retour au thème initial.
- [ ] Sans choix mémorisé, le site suit le réglage clair / sombre du système.
- [ ] Contrastes AA (calculés) : texte 16:1, texte secondaire ≥ 6,2:1, boutons ≥ 5,7:1, pastilles BC01 / BC02 ≥ 4,6:1, dans les deux thèmes.
- [ ] Navigation au clavier :
  - Tab sur tout le site ;
  - Échap ferme les menus ;
  - focus visible ;
  - points de la courbe atteignables au clavier, avec infobulle.
- [ ] Lecteur d'écran :
  - compte à rebours lisible ;
  - jauges en `role="progressbar"` ;
  - annonces d'oral et d'examen ;
  - toasts annoncés.
- [ ] [auto] Aucune page ne déborde à 400 px.
- [ ] La police Inter se charge (et le site reste correct hors ligne, avec la police système).

## Animations

- [ ] Transition à chaque changement de page ; cartes en cascade ; blocs qui apparaissent au défilement.
- [ ] [auto] QCM : animation verte sur la bonne réponse, secousse rouge sur la mauvaise.
- [ ] Confettis toutes les 5 bonnes réponses d'affilée, et en fin de QCM ou d'examen à 80 % ou plus.
- [ ] [auto] Flashcard : retournement 3D (cliquer sur la carte ou appuyer sur Espace).
- [ ] Jauges et compteurs animés dans le tableau de bord.
- [ ] [auto] **Mouvement réduit** (réglage Windows « Effets d'animation » désactivé) : aucune animation, aucun confetti, tout le contenu visible.

## Progression et tableau de bord

- [ ] [auto] Journal du jour : questions et cartes comptées.
- [ ] Temps d'étude : il augmente quand l'onglet est visible et utilisé, pas quand il est inactif.
- [ ] [auto] Série de jours consécutifs ; [auto] objectif quotidien modifiable.
- [ ] [auto] Progression par bloc BC01 / BC02 ; [auto] courbe des scores à 2 séries, avec tableau de données.
- [ ] [auto] 12 badges ; [auto] boîtes de type Leitner ; [auto] statistiques de l'oral.
- [ ] Rappel :
  - notification à la première ouverture du jour (après autorisation) ;
  - [auto] fichier agenda `.ics` quotidien jusqu'au 26/01/2027, plus l'épreuve le 27/01/2027.

## Compte à rebours et planning

- [ ] [auto] « J-n » dans l'en-tête et sur le tableau de bord, cohérents avec le planning.
- [ ] [auto] Un jour de planning par jour restant ; examen blanc tous les 7 jours ; veille allégée.
- [ ] Après des erreurs (thème à moins de 60 % sur au moins 3 réponses), « Point faible : … » passe en tête, avec un lien « QCM ciblé ».
- [ ] [auto] Cases « fait » mémorisées.

## Oral

- [ ] [auto] Tirage, chronomètre 10 / 20 min, réponse-modèle, points clés, piège, Acquis / À revoir, bilan.
- [ ] Remplacer `packages/contenu/oral.json` par le vrai fichier : les filtres bloc et thème se remplissent seuls.

## Thèmes, gamification, QCM du référentiel

- [ ] [auto] Néon violet, Océan cyan et Aurore rose appliqués et mémorisés ; « Automatique » revient au réglage du système.
- [ ] Contrastes AA vérifiés par calcul : en-têtes en dégradé ≥ 5,2:1, couleurs d'univers ≥ 4,8:1, statuts ≥ 4,8:1, dans les quatre thèmes.
- [ ] [auto] Accueil :
  - 10 cartes d'outils réparties en 6 univers de couleur ;
  - décompte en jours / heures / minutes / secondes ;
  - faux terminal ;
  - astuce du jour.
- [ ] [auto] Recherche depuis l'en-tête ; bouton Connexion, puis avatar 3D dès qu'un prénom est enregistré.
- [ ] [auto] Cours :
  - barre de lecture ;
  - coches dans le sommaire ;
  - statut passé automatiquement à « en cours », puis « maîtrisé » ;
  - statut à 3 états sur chaque fiche et sur le cas pratique.
- [ ] [auto] XP : visite du jour, QCM ; « LEVEL UP ! » au passage de niveau (vérifié à 250 XP).
- [ ] [auto] Page « Mes badges » : 15 badges, niveau, barème d'XP.
- [ ] [auto] QCM du référentiel :
  - 200 questions ;
  - filtres par bloc, module et thème, y compris depuis l'adresse ;
  - séries tirées au hasard ;
  - historique.
- [ ] [auto] Examen blanc au format complet : 60 questions, 90 min.
- [ ] Banque contrôlée à l'assemblage :
  - 20 questions par module ;
  - 80 faciles, 80 moyennes, 40 difficiles ;
  - pas de doublon ;
  - bonnes réponses réparties sur A, B, C et D.

## Conventions collectives et sujets d'examen

- [ ] [auto] Page Conventions :
  - 5 fiches et un tableau comparatif ;
  - un statut par convention ;
  - 5 liens Légifrance ;
  - encadrés « Piège d'examen » ;
  - ancres depuis les sujets.
- [ ] Chaque règle conventionnelle chiffrée est marquée **À VÉRIFIER** : la relire sur Légifrance avant toute mise en production.
- [ ] [auto] 5 sujets d'examen :
  - chronomètre ;
  - auto-vérification du brut et du net (exact ou écart) ;
  - corrigé avec brut détaillé, bulletin du moteur et réponses ;
  - XP et historique.
- [ ] [auto] Tests du moteur : pour chaque sujet, le brut du corrigé est égal, ligne par ligne, au brut calculé par le moteur (`tests/cas-examen.test.ts`).
- [ ] [auto] Moteur : heures majorées à taux conventionnel (10 %, 20 %…) et cotisations conventionnelles de prévoyance (assiette CSG, forfait social), testées dans `tests/conventions.test.ts`.

## Compte (après configuration de Supabase)

- [ ] [auto] Sans configuration : page « Mode local » ; [auto] fusion de deux progressions.
- [ ] Inscription, e-mail de confirmation, connexion, déconnexion, mot de passe oublié, nouveau mot de passe.
- [ ] Synchronisation entre deux navigateurs ; une ligne Supabase par compte.
- [ ] Le rôle `anon` ne lit rien (voir 06_configuration_compte_supabase.md, étape 6).
