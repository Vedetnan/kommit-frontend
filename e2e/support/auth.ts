import type { Page } from '@playwright/test'

/** Email unique par appel, pour qu'un signup réel n'entre jamais en collision
 *  avec un compte créé par un run précédent. */
export function uniqueEmail(prefix: string): string {
  return `${prefix}+${Date.now()}-${Math.floor(Math.random() * 100_000)}@test.dev`
}

export type SignupValues = { firstName: string; email: string; password: string }
export type SigninValues = { email: string; password: string }

/** Signup réel via l'UI : ouvre /signup, remplit le formulaire, soumet, attend
 *  le retour sur l'accueil (session posée par le vrai backend). */
export async function signUpViaUi(page: Page, values: SignupValues): Promise<void> {
  await page.goto('/signup')
  await page.getByLabel('Prénom*').fill(values.firstName)
  await page.getByLabel('Email*').fill(values.email)
  await page.getByLabel('Mot de passe*').fill(values.password)
  await page.getByRole('button', { name: 'Créer un compte' }).click()
  await page.waitForURL('/')
}

/** Signin réel via l'UI : ouvre /signin, remplit le formulaire, soumet,
 *  attend le retour sur l'accueil. */
export async function signInViaUi(page: Page, values: SigninValues): Promise<void> {
  await page.goto('/signin')
  await page.getByLabel('Email').fill(values.email)
  await page.getByLabel('Mot de passe').fill(values.password)
  await page.getByRole('button', { name: 'Me connecter' }).click()
  await page.waitForURL('/')
}

/** Déconnexion réelle via l'UI, depuis l'accueil connecté. */
export async function signOutViaUi(page: Page): Promise<void> {
  await page.getByRole('button', { name: 'Se déconnecter' }).click()
}
