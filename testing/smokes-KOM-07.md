# Smokes — KOM-07 (Authentification frontend)

Scénarios écrits **avant** l'implémentation, à partir de `testing/inventaire-KOM-07.md` (CA 🔴
+ complément smoke des CA 🟠). Après le code, `e2e-test-writer` transcrit chacun de ces
scénarios en test Playwright dans `e2e/`.

Précondition commune à tout le fichier, sauf mention contraire : dev server lancé
(`pnpm dev`) **et** backend réel lancé (dépendance BE01, `http://localhost:3000`).

## Points signalés (voir rapport au parent)

- La route `/accueil-connecte` est **temporaire** (props figées en dur dans `App.tsx`) et
  sera supprimée par `write-code` une fois l'accueil connecté fusionné sur `/`. Tous les
  scénarios ci-dessous ciblent donc directement `/` dans son état final (connecté ou non
  selon la session réelle), pas `/accueil-connecte`.
- L'écran statique actuel de l'accueil connecté (`AccueilConnectePage.tsx`) affiche
  « Quoi de neuf aujourd'hui, {prénom} ? », alors que le ticket (CA2) fixe
  « Qu'as-tu fait de beau aujourd'hui, {prénom} ? ». Les scénarios ci-dessous utilisent le
  libellé du **ticket** (source de vérité du CA). Si `write-code` reprend le libellé actuel
  de l'écran statique sans le corriger, SM-2 échouera à l'étape de vérification du texte :
  c'est le signal que le libellé doit être aligné sur le ticket.
- Le même écran affiche le bouton « Se déconnecter », alors que le ticket (CA5) dit
  « Déconnexion ». Même traitement : SM-18 utilise le libellé du ticket.

---

### 1. Page d'accueil

| CA | Inventaire | Ce qu'on vérifie | Scénario |
|---|---|---|---|
| CA1 | 🔴 | Visiteur non connecté : message d'accueil + boutons Se connecter / Créer un compte dans le header | SM-1 |
| CA2 | 🔴 | Utilisateur connecté : « Qu'as-tu fait de beau aujourd'hui, {prénom} ? » | SM-2 |
| CA15 | caduc | *(hors scope)* Lien footer vers github.com/nantedev, nouvel onglet | SM-3 (indicatif, non normatif) |

### SM-1 — Visiteur non connecté : message d'accueil et boutons du header

> ✅ **Ce qu'on vérifie :**
> - le message d'accueil visiteur s'affiche sur `/` quand aucune session n'est active ;
> - les boutons « Se connecter » et « Créer un compte » sont présents dans le header ;
> - ce rendu dépend de la session réelle renvoyée par l'API (`session === null`), donc du
>   vrai backend : pas calculable hors navigateur.

Précondition : dev server + backend lancés, navigateur sans session active (nouvel onglet
en navigation privée, ou cookies de session effacés), page `/` ouverte.

1. Ouvrir `/`.

Attendu : le titre « Prêt(e) pour ton daily standup ? » s'affiche, et le header présente
les boutons « Se connecter » et « Créer un compte » (aucun bouton de déconnexion).

- [ ] Vérifié

---

### SM-2 — Utilisateur connecté : message d'accueil personnalisé

> ✅ **Ce qu'on vérifie :**
> - le titre de l'accueil affiche « Qu'as-tu fait de beau aujourd'hui, {prénom} ? » quand
>   une session est active ;
> - le prénom vient de la vraie réponse de l'API (`SessionUser.name`) : pas calculable sans
>   backend ni sans rendu réel.

Précondition : dev server + backend lancés, session active pour un compte de prénom
« Marc » (obtenue via un signin réel préalable), page `/` ouverte.

1. Ouvrir `/`.

Attendu : le titre affiche exactement « Qu'as-tu fait de beau aujourd'hui, Marc ? », et le
header affiche un bouton de déconnexion (plus de boutons Se connecter / Créer un compte).

- [ ] Vérifié

---

### SM-3 — (indicatif, CA15 caduc) Lien footer vers github.com/nantedev

> ✅ **Ce qu'on vérifie :**
> - CA15 est caduc pour ce projet (décision produit : le footer ne crédite plus ViDev).
>   Ce scénario est indicatif seulement, pas un CA du ticket à faire échouer/réussir
>   formellement.

Précondition : dev server lancé, page `/` ouverte.

1. Cliquer sur le lien « nantedev » dans le footer.

Attendu : un nouvel onglet s'ouvre vers `https://github.com/nantedev`.

- [ ] Vérifié

---

### 2. Navigation entre les pages

| CA | Inventaire | Ce qu'on vérifie | Scénario |
|---|---|---|---|
| CA6 | 🔴 | Clic « Créer un compte » → arrivée sur /signup | SM-4 |
| CA7 | 🔴 | Clic « Se connecter » → arrivée sur /signin | SM-5 |

### SM-4 — Clic « Créer un compte » depuis l'accueil : arrivée sur /signup

> ✅ **Ce qu'on vérifie :**
> - le clic sur le bouton « Créer un compte » de l'accueil navigue réellement vers
>   `/signup` ;
> - c'est le comportement propre de React Router déclenché par un clic, pas calculable
>   hors navigateur.

Précondition : dev server lancé, page `/` ouverte, visiteur non connecté.

1. Cliquer sur le bouton « Créer un compte » du header.

Attendu : l'URL passe à `/signup` et le formulaire « Créer un compte » s'affiche.

- [ ] Vérifié

---

### SM-5 — Clic « Se connecter » depuis l'accueil : arrivée sur /signin

> ✅ **Ce qu'on vérifie :**
> - le clic sur le bouton « Se connecter » de l'accueil navigue réellement vers `/signin` ;
> - même raisonnement que SM-4.

Précondition : dev server lancé, page `/` ouverte, visiteur non connecté.

1. Cliquer sur le bouton « Se connecter » du header.

Attendu : l'URL passe à `/signin` et le formulaire « Se connecter » s'affiche.

- [ ] Vérifié

---

### 3. Formulaire d'authentification

| CA | Inventaire | Ce qu'on vérifie | Scénario |
|---|---|---|---|
| (sans numéro) | 🟢 | Bouton « Me connecter » grisé tant que les champs sont vides | aucun smoke, couvert en unitaire |
| (sans numéro) | 🟢 | Bouton « Créer un compte » grisé tant qu'un champ requis est vide | aucun smoke, couvert en unitaire |
| CA10, CA11, CA20 | 🟢 | Validation à la soumission : prénom trimé, email bien formé, mot de passe ≥ 8 caractères | aucun smoke, couvert en unitaire |
| CA30 | 🔴 | La vérification des champs se fait à la soumission, pas pendant la saisie | SM-6 |
| CA8 | 🔴 | Succès signup → retour à l'accueil, connecté | SM-7 |
| CA12 | 🔴 | Succès signin → retour à l'accueil, connecté | SM-8 |
| CA17 | 🔴 | État de chargement du bouton (signup) : désactivé, spinner, texte aria caché | SM-9 |
| CA17 | 🔴 | État de chargement du bouton (signin) : désactivé, spinner, texte aria caché | SM-10 |
| CA16 | 🔴 | Double-clic sur le bouton → une seule requête part | SM-11 |
| CA9 | 🟠 (complément smoke) | Erreur métier signup : email déjà pris | SM-12 |
| CA13 | 🟠 (complément smoke) | Erreur métier signin : identifiants faux | SM-13 |

### SM-6 — Validation à la soumission, pas pendant la saisie

> ✅ **Ce qu'on vérifie :**
> - aucune erreur ne s'affiche tant que le formulaire n'a pas été soumis, même après avoir
>   quitté un champ mal rempli ;
> - c'est un timing de rendu (mode de validation react-hook-form), exclu des tests
>   unitaires par `tests.md`.

Précondition : dev server lancé, page `/signup` ouverte.

1. Saisir « email-invalide » dans le champ « Email* », puis cliquer en dehors du champ
   (perte du focus).
2. Cliquer sur le bouton « Créer un compte » sans avoir rempli « Prénom* » ni
   « Mot de passe* ».

Attendu : après l'étape 1 (perte de focus, avant tout clic sur le bouton), aucun message
d'erreur n'apparaît sous les champs. Après l'étape 2 (clic sur « Créer un compte »), des
messages d'erreur apparaissent sous les champs concernés (contenu exact couvert par les
tests unitaires CA10/CA11/CA20) et on reste sur `/signup`.

- [ ] Vérifié

---

### SM-7 — Signup réussi : retour à l'accueil connecté

> ✅ **Ce qu'on vérifie :**
> - un signup réel crée vraiment le compte côté backend et pose vraiment la session ;
> - la navigation de retour vers `/` est réelle (React Router) ; comportement de
>   dépendance (API + router), non calculable hors navigateur.

Précondition : dev server + backend lancés, page `/signup` ouverte, aucune session active.

1. Saisir « Marc » dans le champ « Prénom* ».
2. Saisir un email unique (ex. `marc.smoke+<horodatage>@test.dev`) dans le champ « Email* ».
3. Saisir « Password123! » dans le champ « Mot de passe* ».
4. Cliquer sur le bouton « Créer un compte ».

Attendu : on est redirigé vers `/`, la page affiche l'état connecté (« Qu'as-tu fait de
beau aujourd'hui, Marc ? ») et le header affiche un bouton de déconnexion.

- [ ] Vérifié

---

### SM-8 — Signin réussi : retour à l'accueil connecté

> ✅ **Ce qu'on vérifie :**
> - un signin réel pose vraiment la session côté backend sur un compte existant ;
> - même raisonnement que SM-7, côté signin.

Précondition : dev server + backend lancés, un compte existe déjà (ex. celui créé en SM-7,
prénom « Marc »), page `/signin` ouverte, aucune session active.

1. Saisir l'email du compte existant dans le champ « Email ».
2. Saisir le mot de passe du compte existant dans le champ « Mot de passe ».
3. Cliquer sur le bouton « Me connecter ».

Attendu : on est redirigé vers `/`, la page affiche l'état connecté (« Qu'as-tu fait de
beau aujourd'hui, Marc ? ») et le header affiche un bouton de déconnexion.

- [ ] Vérifié

---

### SM-9 — État de chargement du bouton pendant le signup

> ✅ **Ce qu'on vérifie :**
> - pendant l'appel réseau réel, le bouton « Créer un compte » se désactive et son libellé
>   est remplacé par un spinner ;
> - un texte accessible caché « Création du compte en cours » est présent (non visible à
>   l'écran) ;
> - état visuel et timing d'un appel asynchrone réel, non calculable hors navigateur.

Précondition : dev server + backend lancés, page `/signup` ouverte, formulaire rempli avec
des valeurs valides (Prénom, email unique, mot de passe ≥ 8 caractères). Si le backend
répond trop vite pour observer l'état, ralentir le réseau via l'onglet Réseau du
navigateur (throttling).

1. Cliquer sur le bouton « Créer un compte ».
2. Observer immédiatement l'état du bouton, avant que la réponse ne revienne.

Attendu : le bouton est désactivé, son libellé « Créer un compte » est remplacé par un
spinner, et un texte accessible caché « Création du compte en cours » est présent dans le
DOM (visible via l'inspecteur, non visible à l'écran).

- [ ] Vérifié

---

### SM-10 — État de chargement du bouton pendant le signin

> ✅ **Ce qu'on vérifie :**
> - même comportement que SM-9, côté signin, avec un texte accessible différent.

Précondition : dev server + backend lancés, page `/signin` ouverte, formulaire rempli avec
des identifiants valides. Ralentir le réseau si besoin (throttling) pour observer l'état.

1. Cliquer sur le bouton « Me connecter ».
2. Observer immédiatement l'état du bouton, avant que la réponse ne revienne.

Attendu : le bouton est désactivé, son libellé « Me connecter » est remplacé par un
spinner, et un texte accessible caché « Connexion en cours » est présent dans le DOM
(visible via l'inspecteur, non visible à l'écran).

- [ ] Vérifié

---

### SM-11 — Double-clic sur « Créer un compte » : une seule requête part

> ✅ **Ce qu'on vérifie :**
> - un double-clic sur le bouton ne déclenche qu'une seule requête réseau, grâce au bouton
>   désactivé dès le premier clic (SM-9) ;
> - seule l'observation du réseau réel dans le navigateur le confirme.

Précondition : dev server + backend lancés, page `/signup` ouverte, formulaire rempli avec
des valeurs valides (email unique), onglet Réseau du navigateur ouvert.

1. Remplir le formulaire avec des valeurs valides.
2. Double-cliquer rapidement sur le bouton « Créer un compte ».

Attendu : une seule requête POST vers l'API de signup apparaît dans l'onglet Réseau (pas
deux).

- [ ] Vérifié

---

### SM-12 — Erreur métier signup : email déjà pris

> ✅ **Ce qu'on vérifie :**
> - le vrai backend renvoie bien le code `EMAIL_ALREADY_EXISTS` pour un email déjà utilisé,
>   et le message affiché correspond à celui du contrat d'API
>   (« Un compte avec cet email existe déjà », `apiContract.ts`) ;
> - le mapping code → message est testé en unitaire, mais aucun smoke ne confirme encore
>   que le vrai backend renvoie exactement ce code : c'est ce que ce scénario couvre.

Précondition : dev server + backend lancés, un compte existe déjà avec un email connu (ex.
celui créé en SM-7), page `/signup` ouverte.

1. Saisir « Marc » dans le champ « Prénom* ».
2. Saisir l'email déjà utilisé dans le champ « Email* ».
3. Saisir un mot de passe valide dans le champ « Mot de passe* ».
4. Cliquer sur le bouton « Créer un compte ».

Attendu : le message « Un compte avec cet email existe déjà » s'affiche, et on reste sur
`/signup` (aucune navigation).

- [ ] Vérifié

---

### SM-13 — Erreur métier signin : identifiants faux

> ✅ **Ce qu'on vérifie :**
> - le vrai backend renvoie bien le code `INVALID_CREDENTIALS` pour un email ou un mot de
>   passe faux, et un message d'erreur générique s'affiche ;
> - point signalé : le contrat d'API (`apiContract.ts`) ne fixe pas le texte exact de ce
>   message (seulement « message générique, sans dire lequel ») — ce scénario vérifie
>   seulement qu'un message apparaît et qu'il ne révèle pas si c'est l'email ou le mot de
>   passe qui est en cause, pas un texte précis.

Précondition : dev server + backend lancés, page `/signin` ouverte.

1. Saisir un email inexistant (ou existant, au choix) dans le champ « Email ».
2. Saisir un mot de passe incorrect dans le champ « Mot de passe ».
3. Cliquer sur le bouton « Me connecter ».

Attendu : un message d'erreur générique s'affiche (texte exact non fixé par le contrat
d'API, à ne pas figer ici), sans indiquer si c'est l'email ou le mot de passe qui est
fautif, et on reste sur `/signin` (aucune navigation).

- [ ] Vérifié

---

### 4. Le toast d'arrivée

| CA | Inventaire | Ce qu'on vérifie | Scénario |
|---|---|---|---|
| CA3 | 🟠 (complément smoke) | Toast « Bienvenue {prénom}, ton compte est créé. » après signup | SM-14 |
| CA4 | 🟠 (complément smoke) | Toast « Content de te revoir {prénom}. » après signin | SM-15 |
| CA24 | 🟠 (complément smoke) | Pas de réapparition du toast au reload ou au « retour » navigateur | SM-16 |
| CA25 | 🔴 | Session persistée : accueil personnalisé au chargement direct, sans toast | SM-17 |

### SM-14 — Toast d'arrivée après un signup réussi

> ✅ **Ce qu'on vérifie :**
> - le texte exact du toast affiché après un signup réel ;
> - la fonction de choix du texte est testée en unitaire, mais le flag qui la déclenche est
>   transporté via l'état de React Router (dépendance externe) : aucun test unitaire ne
>   confirme que la navigation réelle après signup porte bien ce flag. Le ticket signale
>   lui-même ce point comme « la partie la plus fragile ».

Précondition : dev server + backend lancés, page `/signup` ouverte, aucune session active.

1. Saisir « Marc » dans le champ « Prénom* ».
2. Saisir un email unique dans le champ « Email* ».
3. Saisir un mot de passe valide dans le champ « Mot de passe* ».
4. Cliquer sur le bouton « Créer un compte ».

Attendu : après redirection vers `/`, un toast (`role="status"`) affiche exactement
« Bienvenue Marc, ton compte est créé. ».

- [ ] Vérifié

---

### SM-15 — Toast d'arrivée après un signin réussi

> ✅ **Ce qu'on vérifie :**
> - même raisonnement que SM-14, côté signin.

Précondition : dev server + backend lancés, un compte existe déjà (prénom « Marc »), page
`/signin` ouverte, aucune session active.

1. Saisir l'email du compte existant dans le champ « Email ».
2. Saisir le mot de passe du compte existant dans le champ « Mot de passe ».
3. Cliquer sur le bouton « Me connecter ».

Attendu : après redirection vers `/`, un toast (`role="status"`) affiche exactement
« Content de te revoir Marc. ».

- [ ] Vérifié

---

### SM-16 — Le toast ne réapparaît pas au reload ni au retour navigateur

> ✅ **Ce qu'on vérifie :**
> - le flag de navigation qui déclenche le toast est bien consommé une seule fois ;
> - la consommation du flag est testée en unitaire, mais le comportement réel du
>   rechargement de page et de l'historique du navigateur (bfcache, React Router) ne l'est
>   pas : c'est ce que ce scénario couvre.

Précondition : venir d'arriver sur `/` avec le toast visible, immédiatement après un signin
réussi (suite directe de SM-15).

1. Recharger la page (F5) sur `/`.
2. Cliquer sur le bouton « Précédent » du navigateur (retour vers `/signin`).
3. Cliquer sur le bouton « Suivant » du navigateur (retour vers `/`).

Attendu : après le rechargement de l'étape 1, le toast n'est plus affiché. Après
l'aller-retour arrière/avant des étapes 2 et 3, le toast ne réapparaît pas non plus sur
`/`.

- [ ] Vérifié

---

### SM-17 — Session persistée : accueil personnalisé sans toast

> ✅ **Ce qu'on vérifie :**
> - un utilisateur dont la session est déjà persistée (cookie de session valide, hors flux
>   signup/signin fraîchement soumis) voit l'accueil personnalisé sans toast ;
> - dépend d'une session réellement persistée par le backend (cookie), non calculable hors
>   navigateur.

Précondition : dev server + backend lancés, session déjà active dans le navigateur (ex.
depuis un signin antérieur dans le même onglet), pas d'arrivée fraîche via un formulaire
signup/signin.

1. Ouvrir directement l'URL `/` (nouvel onglet ou rechargement complet).

Attendu : la page affiche l'état connecté (« Qu'as-tu fait de beau aujourd'hui, Marc ? »)
et aucun toast n'apparaît à l'écran.

- [ ] Vérifié

---

### 5. Sign out

| CA | Inventaire | Ce qu'on vérifie | Scénario |
|---|---|---|---|
| CA5 | 🔴 | Clic « Déconnexion » → session fermée, accueil repasse en non connecté, sans modale ni toast | SM-18 |

### SM-18 — Déconnexion silencieuse

> ✅ **Ce qu'on vérifie :**
> - un clic sur « Déconnexion » ferme réellement la session côté backend et ramène l'accueil
>   à l'état non connecté, sans aucune modale ni toast ;
> - appel réel à l'API de déconnexion, rendu réel du retour à l'état non connecté :
>   comportement de dépendance non calculable hors navigateur.

Précondition : dev server + backend lancés, session active, page `/` ouverte en état
connecté (suite directe de SM-7, SM-8, SM-15 ou SM-17).

1. Cliquer sur le bouton « Déconnexion » du header.

Attendu : on reste sur `/`, la page repasse immédiatement en état non connecté (boutons
« Se connecter » et « Créer un compte » réaffichés dans le header, message d'accueil
visiteur), sans aucune modale de confirmation ni toast affiché.

- [ ] Vérifié
