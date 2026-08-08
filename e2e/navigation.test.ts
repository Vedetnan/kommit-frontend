import { expect, test } from '@playwright/test'

// Transcription des smokes de la section « 2. Navigation entre les pages »
// (testing/smokes-KOM-07.md). Ne dépend pas du backend : navigation pure
// côté client (React Router).

test('SM-4 — Clic « Créer un compte » depuis l’accueil : arrivée sur /signup', async ({
  page,
}) => {
  await page.goto('/')

  await page.getByRole('button', { name: 'Créer un compte' }).click()

  await expect(page).toHaveURL('/signup')
  await expect(page.getByRole('heading', { name: 'Créer un compte' })).toBeVisible()
})

test('SM-5 — Clic « Se connecter » depuis l’accueil : arrivée sur /signin', async ({
  page,
}) => {
  await page.goto('/')

  await page.getByRole('button', { name: 'Se connecter' }).click()

  await expect(page).toHaveURL('/signin')
  await expect(page.getByRole('heading', { name: 'Se connecter' })).toBeVisible()
})
