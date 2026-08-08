# Inventaire de test — KOM-07 (Authentification frontend)

Découpage repris tel quel du ticket (5 paquets de CA). La doctrine appliquée est celle de
`docs/workflow-frontend.md` (section « Stratégie de test »). Le contrat d'API consulté est
`src/types/apiContract.ts`.

## Points signalés (non tranchés ici, voir la confirmation au parent)

- **CA15** est caduc pour ce projet (le footer ne crédite plus ViDev, décision produit
  assumée). Il est listé ci-dessous pour mémoire, non classé, non testé.
- Le message exact affiché pour `INVALID_CREDENTIALS` (CA13) n'est pas donné dans le
  contrat d'API (seulement « message générique, sans dire lequel ») : à ne pas inventer.
- Les « Trous » du ticket (R7 prénom trop long, R11 session qui expire pendant que
  l'accueil est ouvert, QO5 champs vides au signin bloqués côté front ou délégués au back)
  n'ont aucun CA : rien à coder ni à tester tant qu'ils ne sont pas tranchés.

---

### 1. Page d'accueil

| CA | Ce qu'on vérifie | Testable unitaire ? | Pourquoi | Comment |
|---|---|---|---|---|
| CA1 | Visiteur non connecté : message d'accueil + boutons Se connecter / Créer un compte dans le header | 🔴 | Dépend de la session réelle renvoyée par l'API (`session === null`) et du rendu réel du header ; comportement de dépendance (API + navigateur), pas une décision calculable isolément | Manuel (smoke navigateur) |
| CA2 | Utilisateur connecté : « Qu'as-tu fait de beau aujourd'hui, {prénom} ? » | 🔴 | Dépend de la session réelle (le prénom vient de l'API) et du rendu conditionnel réel de la page ; rien à calculer sans backend et sans rendu | Manuel (smoke navigateur) |
| CA15 | *(caduc, hors scope)* Lien vers github.com/nantedev en nouvel onglet | — | Le ticket demande explicitement de ne pas traiter ce CA tel quel (ancienne cible ViDev abandonnée). Signalé, non classé | Non testé. À vérifier au smoke général si utile : le lien pointe bien vers github.com/nantedev et s'ouvre en nouvel onglet |

### 2. Navigation entre les pages

| CA | Ce qu'on vérifie | Testable unitaire ? | Pourquoi | Comment |
|---|---|---|---|---|
| CA6 | Clic « Créer un compte » → arrivée sur /signup | 🔴 | Navigation réelle via React Router déclenchée par un clic ; comportement propre de la librairie de routing | Manuel (smoke navigateur) |
| CA7 | Clic « Se connecter » → arrivée sur /signin | 🔴 | Idem CA6 | Manuel (smoke navigateur) |

### 3. Formulaire d'authentification

| CA | Ce qu'on vérifie | Testable unitaire ? | Pourquoi | Comment |
|---|---|---|---|---|
| (sans numéro) | Bouton « Me connecter » grisé tant que les champs sont vides | 🟢 | Décision d'état pure (« les champs sont-ils vides ? ») calculable depuis les valeurs du formulaire, sans rendu ni réseau : exemple canonique de la doctrine (« le bouton de soumission est-il activé ») | Unitaire, test-first (fonction dans `src/logic/`) |
| (sans numéro) | Bouton « Créer un compte » grisé tant qu'un champ requis (prénom, email, mot de passe) est vide | 🟢 | Même raisonnement que ci-dessus, appliqué à trois champs | Unitaire, test-first |
| CA10, CA11, CA20 | Validation à la soumission : prénom trimé non vide, email bien formé, mot de passe ≥ 8 caractères | 🟢 | Fonction de validation du formulaire, pure, testable en entrée/sortie dans `src/logic/`. Nuance : si l'implémentation s'appuie sur des primitives Zod (`.email()`, `.min(8)`), ces primitives elles-mêmes ne sont pas re-testées isolément (garanties par la librairie, cf. `tests.md`) — on teste l'assemblage propre au repo (trim, champs requis, mapping champ → erreur) | Unitaire, test-first |
| CA30 | La vérification des champs se fait à la soumission, pas pendant la saisie | 🔴 | C'est un timing de rendu (l'erreur n'apparaît qu'après soumission) qui relève du câblage react-hook-form (mode de validation), explicitement exclu des tests unitaires par `tests.md` | Manuel (smoke navigateur) |
| CA8, CA12 | Succès signup/signin → retour à l'accueil, connecté | 🔴 | Appel API réel (compte créé / session posée) + navigation réelle vers l'accueil ; comportement de dépendance (API + router) | Manuel (smoke navigateur) |
| CA17 | Pendant l'appel : bouton désactivé, spinner au lieu du libellé, texte aria caché (« Connexion en cours » / « Création du compte en cours ») | 🔴 | État visuel pendant un appel réseau réel ; rendu réel et timing d'un appel asynchrone, pas calculable hors navigateur | Manuel (smoke navigateur, vérifier aussi le texte aria via l'inspecteur) |
| CA16 | Double-clic sur le bouton → une seule requête part | 🔴 | Conséquence du bouton désactivé de CA17 ; seule l'observation du réseau réel dans le navigateur confirme qu'une seule requête part | Manuel (smoke navigateur, onglet réseau) |
| CA9, CA13 | Erreur métier : message affiché selon le `code` de l'`ApiError` (email déjà pris / identifiants invalides, message générique) | 🟠 | La fonction de mapping code → message est pure et testable en unitaire (les codes `EMAIL_ALREADY_EXISTS` et `INVALID_CREDENTIALS` sont confirmés dans `apiContract.ts`), mais le test doit mocker la forme renvoyée par l'API : aucun smoke ne confirme encore que le vrai backend renvoie exactement ce code. Point signalé : le message exact pour `INVALID_CREDENTIALS` n'est pas donné dans le contrat, à ne pas inventer | Unitaire (mapping) + smoke manuel (déclencher un vrai email déjà pris et de vrais identifiants faux, vérifier le code renvoyé et le message affiché) |

### 4. Le toast d'arrivée

| CA | Ce qu'on vérifie | Testable unitaire ? | Pourquoi | Comment |
|---|---|---|---|---|
| CA3, CA4 | Toast « Bienvenue {prénom}, ton compte est créé. » après signup, « Content de te revoir {prénom}. » après signin | 🟠 | La fonction qui choisit le texte du toast à partir du flag de navigation à usage unique et du prénom est pure et testable en unitaire. Mais ce flag est transporté via l'état de React Router (dépendance externe) : aucun smoke ne confirme sans vérification réelle que la navigation après signup/signin porte bien ce flag et que le toast s'affiche avec le bon texte. Le ticket signale lui-même ce point comme « la partie la plus fragile » | Unitaire (fonction de choix du message) + smoke manuel (parcours signup réel, parcours signin réel, vérifier le texte exact du toast) |
| CA24 | Pas de réapparition du toast au reload ou au « retour » navigateur | 🟠 | La consommation du flag (« lu une seule fois ») est testable isolément : lire deux fois de suite doit renvoyer vide la deuxième fois. Mais confirmer que le rechargement de page ou le bouton retour du navigateur ne fait pas réapparaître le toast dépend du comportement réel de l'historique du navigateur et de React Router, pas calculable hors navigateur | Unitaire (consommation du flag) + smoke manuel (recharger la page, puis « retour » navigateur, vérifier l'absence de toast) |
| CA25 | Session persistée : accueil personnalisé au chargement direct, sans toast | 🔴 | Dépend d'une session réellement persistée (cookie, backend) pour afficher la page personnalisée. L'absence de toast est ici le comportement par défaut (aucun flag posé), il n'y a pas de logique dédiée à re-tester : la vérification porte sur le rendu réel avec une vraie session | Manuel (smoke navigateur, ouvrir directement l'accueil avec une session déjà active) |

### 5. Sign out

| CA | Ce qu'on vérifie | Testable unitaire ? | Pourquoi | Comment |
|---|---|---|---|---|
| CA5 | Clic « Déconnexion » → session fermée, accueil repasse en non connecté, sans modale ni toast | 🔴 | Appel réel à l'API de déconnexion (session vraiment fermée côté serveur), rendu réel de retour à l'état non connecté, absence réelle de modale/toast à constater à l'écran | Manuel (smoke navigateur) |

---

## Récap

**Unitaire automatisé (→ `unit-test-writer`)**

- Bouton « Me connecter » grisé si champs vides
- Bouton « Créer un compte » grisé si champ requis vide
- CA10, CA11, CA20 — validation à la soumission (prénom trimé, email, mot de passe)
- Volet unitaire de CA9, CA13 — mapping code d'erreur → message
- Volet unitaire de CA3, CA4 — choix du texte du toast selon flag + prénom
- Volet unitaire de CA24 — consommation à usage unique du flag de navigation

**Couverture partielle 🟠 (unitaire + smoke manuel nommé)**

- CA9, CA13 — smoke : provoquer un vrai email déjà pris (signup) et de vrais identifiants
  faux (signin), vérifier le code renvoyé par le backend et le message affiché
- CA3, CA4 — smoke : parcours signup réel jusqu'à l'accueil (toast « Bienvenue… »),
  parcours signin réel jusqu'à l'accueil (toast « Content de te revoir… »)
- CA24 — smoke : recharger la page puis faire « retour » navigateur après une arrivée
  avec toast, vérifier que le toast ne réapparaît pas

**Manuel uniquement (→ `smoke-test-writer`)**

- CA1, CA2 — accueil visiteur / connecté
- CA6, CA7 — navigation vers signup / signin
- CA30 — timing de la validation (à la soumission, pas en saisie)
- CA8, CA12 — succès signup/signin, retour à l'accueil connecté
- CA17 — état de chargement du bouton (spinner, désactivé, texte aria)
- CA16 — double-clic, une seule requête
- CA25 — session persistée, accueil personnalisé sans toast
- CA5 — déconnexion silencieuse
- CA15 (caduc) — à titre indicatif seulement, si vérifié : lien vers github.com/nantedev
  en nouvel onglet
