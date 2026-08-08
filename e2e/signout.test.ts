import { expect, test } from '@playwright/test'
import { signOutViaUi, signUpViaUi, uniqueEmail } from './support/auth'

// Transcription du smoke de la section « 5. Sign out » (testing/smokes-KOM-07.md).
// Exige le vrai backend (http://localhost:3000) : déconnexion réelle.

test('SM-18 — Déconnexion silencieuse', async ({ page }) => {
  const email = uniqueEmail('marc.deconnexion')

  await signUpViaUi(page, { firstName: 'Marc', email, password: 'Password123!' })
  await expect(page.getByRole('button', { name: 'Se déconnecter' })).toBeVisible()

  await signOutViaUi(page)

  await expect(page).toHaveURL('/')
  await expect(page.getByRole('button', { name: 'Se connecter' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Créer un compte' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Se déconnecter' })).toHaveCount(0)
  await expect(page.getByRole('status')).toHaveCount(0)
  await expect(page.getByRole('dialog')).toHaveCount(0)
})
