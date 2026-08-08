import type { SigninFormValues, SignupFormValues } from './authFormValues'

/** Normalise les valeurs du formulaire de connexion avant envoi à l'API
 *  (trim + minuscules sur l'email) pour éviter les doublons de compte liés
 *  à la casse ou aux espaces superflus. */
export function normalizeSigninFormValues(values: SigninFormValues): SigninFormValues {
  return {
    ...values,
    email: values.email.trim().toLowerCase(),
  }
}

/** Normalise les valeurs du formulaire de création de compte avant envoi à
 *  l'API (trim du prénom, trim + minuscules sur l'email). */
export function normalizeSignupFormValues(values: SignupFormValues): SignupFormValues {
  return {
    ...values,
    firstName: values.firstName.trim(),
    email: values.email.trim().toLowerCase(),
  }
}
