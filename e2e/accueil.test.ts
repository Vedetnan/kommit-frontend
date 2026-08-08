import { expect, test } from '@playwright/test'
import { signUpViaUi, uniqueEmail } from './support/auth'

// Transcription des smokes de la section « 1. Page d'accueil »
// (testing/smokes-KOM-07.md). SM-1 et SM-3 ne dépendent pas du backend et
// tournent en l'état. SM-2 et SM-17 exigent une session réelle (signup).

test('SM-1 — Visiteur non connecté : message d’accueil et boutons du header', async ({
  page,
}) => {
  await page.goto('/')

  await expect(
    page.getByRole('heading', { name: "Prêt(e) pour ton daily standup ?" }),
  ).toBeVisible()
  await expect(page.getByRole('button', { name: 'Se connecter' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Créer un compte' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Se déconnecter' })).toHaveCount(0)
})

test('SM-2 — Utilisateur connecté : message d’accueil personnalisé', async ({ page }) => {
  const email = uniqueEmail('marc.accueil-connecte')

  await signUpViaUi(page, { firstName: 'Marc', email, password: 'Password123!' })

  // Texte de la maquette Figma, tranché comme définitif (pas celui du ticket).
  await expect(
    page.getByRole('heading', { name: "Quoi de neuf aujourd'hui, Marc ?" }),
  ).toBeVisible()
  await expect(page.getByRole('button', { name: 'Se déconnecter' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Se connecter' })).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Créer un compte' })).toHaveCount(0)
})

test('SM-3 — (indicatif, CA15 caduc) Lien footer vers github.com/nantedev', async ({
  page,
  context,
}) => {
  await page.goto('/')

  const newPagePromise = context.waitForEvent('page')
  await page.getByRole('link', { name: 'nantedev' }).click()
  const newPage = await newPagePromise
  await newPage.waitForLoadState()

  expect(newPage.url()).toBe('https://github.com/nantedev')
})

test('SM-17 — Session persistée : accueil personnalisé sans toast', async ({ page }) => {
  const email = uniqueEmail('marc.session-persistee')

  await signUpViaUi(page, { firstName: 'Marc', email, password: 'Password123!' })
  // Arrivée fraîche depuis le signup : le toast est présent (SM-14).
  await expect(page.getByRole('status')).toBeVisible()

  // Rechargement complet : plus de flag de navigation, session déjà posée
  // côté backend (cookie) → accueil personnalisé, sans toast.
  await page.reload()

  await expect(
    page.getByRole('heading', { name: "Quoi de neuf aujourd'hui, Marc ?" }),
  ).toBeVisible()
  await expect(page.getByRole('status')).toHaveCount(0)
})
