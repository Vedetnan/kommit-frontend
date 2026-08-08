import type { SigninFormValues, SignupFormValues } from './authFormValues'

/** Le bouton "Me connecter" n'est actif que quand tous les champs requis sont
 *  renseignés (non vides après trim). Indépendant de la validation de format
 *  faite à la soumission (CA10, CA11, CA20) : elle, ne se déclenche qu'au clic
 *  (CA30). */
export function canSubmitSigninForm(values: SigninFormValues): boolean {
  return values.email.trim() !== '' && values.password.trim() !== ''
}

/** Le bouton "Créer un compte" n'est actif que quand prénom, email et mot de
 *  passe sont tous renseignés (non vides après trim). */
export function canSubmitSignupForm(values: SignupFormValues): boolean {
  return (
    values.firstName.trim() !== '' && values.email.trim() !== '' && values.password.trim() !== ''
  )
}
