import { expect, test } from '@playwright/test'
import { signInViaUi, signOutViaUi, signUpViaUi, uniqueEmail } from './support/auth'

// Transcription des smokes de la section « 3. Formulaire d'authentification »
// (côté signin) et « 4. Le toast d'arrivée » (SM-15, SM-16),
// testing/smokes-KOM-07.md. Tous ces scénarios exigent le vrai backend
// (http://localhost:3000).

test('SM-8 — Signin réussi : retour à l’accueil connecté', async ({ page }) => {
  const email = uniqueEmail('marc.signin-reussi')
  const password = 'Password123!'

  await signUpViaUi(page, { firstName: 'Marc', email, password })
  await signOutViaUi(page)

  await signInViaUi(page, { email, password })

  await expect(page).toHaveURL('/')
  await expect(
    page.getByRole('heading', { name: "Quoi de neuf aujourd'hui, Marc ?" }),
  ).toBeVisible()
  await expect(page.getByRole('button', { name: 'Se déconnecter' })).toBeVisible()
})

test('SM-10 — État de chargement du bouton pendant le signin', async ({ page }) => {
  const email = uniqueEmail('marc.chargement-signin')
  const password = 'Password123!'

  await signUpViaUi(page, { firstName: 'Marc', email, password })
  await signOutViaUi(page)

  // On retarde l'envoi de la vraie requête (pas de mock de la réponse) pour
  // disposer d'une fenêtre d'observation fiable de l'état de chargement.
  await page.route('**/api/auth/sign-in/email', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    await route.continue()
  })

  await page.goto('/signin')
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Mot de passe').fill(password)
  await page.getByRole('button', { name: 'Me connecter' }).click()

  const loadingButton = page.getByRole('button', { name: 'Connexion en cours' })
  await expect(loadingButton).toBeVisible()
  await expect(loadingButton).toBeDisabled()

  await page.waitForURL('/')
})

test('SM-13 — Erreur métier signin : identifiants faux', async ({ page }) => {
  await page.goto('/signin')

  await page.getByLabel('Email').fill(uniqueEmail('marc.identifiants-faux'))
  await page.getByLabel('Mot de passe').fill('MotDePasseFaux123!')
  await page.getByRole('button', { name: 'Me connecter' }).click()

  // Le contrat d'API (apiContract.ts) ne fixe pas le texte exact pour
  // INVALID_CREDENTIALS (seulement « message générique, sans dire lequel »).
  // On cible ici le texte réellement rendu par le code (authErrorMessage.ts).
  // Voir le rapport : ce texte est à ajuster si l'implémentation change.
  await expect(page.getByText('Email ou mot de passe incorrect.')).toBeVisible()
  await expect(page).toHaveURL('/signin')
})

test('SM-15 — Toast d’arrivée après un signin réussi', async ({ page }) => {
  const email = uniqueEmail('marc.toast-signin')
  const password = 'Password123!'

  await signUpViaUi(page, { firstName: 'Marc', email, password })
  await signOutViaUi(page)

  await signInViaUi(page, { email, password })

  await expect(page.getByRole('status')).toHaveText('Content de te revoir Marc.')
})

test('SM-16 — Le toast ne réapparaît pas au reload ni au retour navigateur', async ({
  page,
}) => {
  const email = uniqueEmail('marc.toast-persistance')
  const password = 'Password123!'

  await signUpViaUi(page, { firstName: 'Marc', email, password })
  await signOutViaUi(page)
  await signInViaUi(page, { email, password })
  await expect(page.getByRole('status')).toBeVisible()

  await page.reload()
  await expect(page.getByRole('status')).toHaveCount(0)

  await page.goBack()
  await expect(page).toHaveURL('/signin')
  await expect(page.getByRole('status')).toHaveCount(0)

  await page.goForward()
  await expect(page).toHaveURL('/')
  await expect(page.getByRole('status')).toHaveCount(0)
})
