import { expect, test } from '@playwright/test'
import { signUpViaUi, uniqueEmail } from './support/auth'

// Transcription des smokes de la section « 3. Formulaire d'authentification »
// (côté signup) et « 4. Le toast d'arrivée » (SM-14), testing/smokes-KOM-07.md.
// SM-6 ne dépend pas du backend. Les autres exigent le vrai backend
// (http://localhost:3000) : signup réel, réponses d'erreur réelles.

test('SM-6 — Validation à la soumission, pas pendant la saisie', async ({ page }) => {
  await page.goto('/signup')

  // Adaptation du scénario : le bouton « Créer un compte » reste désactivé
  // (canSubmitSignupForm) tant que les 3 champs ne sont pas tous renseignés,
  // donc le smoke littéral (Prénom et Mot de passe vides) ne permet pas de
  // cliquer. On remplit les 3 champs pour activer le bouton, mais avec des
  // formats invalides sur Email et Mot de passe, ce qui teste le même point :
  // aucune erreur avant soumission, des erreurs après. Voir le rapport.
  await page.getByLabel('Prénom*').fill('Marc')
  await page.getByLabel('Email*').fill('email-invalide')
  await page.getByLabel('Email*').blur()

  await expect(page.getByText('Email invalide.')).toHaveCount(0)
  await expect(page.getByText('Le mot de passe doit contenir au moins 8 caractères.')).toHaveCount(
    0,
  )

  await page.getByLabel('Mot de passe*').fill('abc')
  await page.getByRole('button', { name: 'Créer un compte' }).click()

  await expect(page.getByText('Email invalide.')).toBeVisible()
  await expect(page.getByText('Le mot de passe doit contenir au moins 8 caractères.')).toBeVisible()
  await expect(page).toHaveURL('/signup')
})

test('SM-7 — Signup réussi : retour à l’accueil connecté', async ({ page }) => {
  const email = uniqueEmail('marc.signup-reussi')

  await signUpViaUi(page, { firstName: 'Marc', email, password: 'Password123!' })

  await expect(page).toHaveURL('/')
  await expect(
    page.getByRole('heading', { name: "Quoi de neuf aujourd'hui, Marc ?" }),
  ).toBeVisible()
  await expect(page.getByRole('button', { name: 'Se déconnecter' })).toBeVisible()
})

test('SM-9 — État de chargement du bouton pendant le signup', async ({ page }) => {
  // On retarde l'envoi de la vraie requête (pas de mock de la réponse) pour
  // disposer d'une fenêtre d'observation fiable de l'état de chargement.
  await page.route('**/api/auth/sign-up/email', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    await route.continue()
  })

  const email = uniqueEmail('marc.chargement-signup')
  await page.goto('/signup')
  await page.getByLabel('Prénom*').fill('Marc')
  await page.getByLabel('Email*').fill(email)
  await page.getByLabel('Mot de passe*').fill('Password123!')

  await page.getByRole('button', { name: 'Créer un compte' }).click()

  const loadingButton = page.getByRole('button', { name: 'Création du compte en cours' })
  await expect(loadingButton).toBeVisible()
  await expect(loadingButton).toBeDisabled()

  await page.waitForURL('/')
})

test('SM-11 — Double-clic sur « Créer un compte » : une seule requête part', async ({
  page,
}) => {
  const signupRequests: string[] = []
  page.on('request', (request) => {
    if (request.method() === 'POST' && request.url().includes('/api/auth/sign-up/email')) {
      signupRequests.push(request.url())
    }
  })

  const email = uniqueEmail('marc.double-clic')
  await page.goto('/signup')
  await page.getByLabel('Prénom*').fill('Marc')
  await page.getByLabel('Email*').fill(email)
  await page.getByLabel('Mot de passe*').fill('Password123!')

  await page.getByRole('button', { name: 'Créer un compte' }).dblclick()
  await page.waitForURL('/')

  expect(signupRequests).toHaveLength(1)
})

test('SM-12 — Erreur métier signup : email déjà pris', async ({ page }) => {
  const email = uniqueEmail('marc.email-deja-pris')
  await signUpViaUi(page, { firstName: 'Marc', email, password: 'Password123!' })

  await page.goto('/signup')
  await page.getByLabel('Prénom*').fill('Marc')
  await page.getByLabel('Email*').fill(email)
  await page.getByLabel('Mot de passe*').fill('AutrePassword123!')
  await page.getByRole('button', { name: 'Créer un compte' }).click()

  await expect(page.getByText('Un compte avec cet email existe déjà')).toBeVisible()
  await expect(page).toHaveURL('/signup')
})

test('SM-14 — Toast d’arrivée après un signup réussi', async ({ page }) => {
  const email = uniqueEmail('marc.toast-signup')

  await signUpViaUi(page, { firstName: 'Marc', email, password: 'Password123!' })

  await expect(page.getByRole('status')).toHaveText('Bienvenue Marc, ton compte est créé.')
})
