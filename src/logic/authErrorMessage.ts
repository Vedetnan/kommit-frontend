import type { ApiError } from '@/types/apiContract'

/** Message d'erreur affiché sous le formulaire d'authentification, choisi
 *  uniquement à partir du `code` renvoyé par l'API (jamais depuis
 *  `ApiError.message`, propre au back) — CA9, CA13.
 *
 *  Le texte pour INVALID_CREDENTIALS n'est pas fixé par le contrat d'API : à
 *  confirmer, voir le rapport de `unit-test-writer`. */
export function getAuthErrorMessage(code: ApiError['code']): string {
  switch (code) {
    case 'EMAIL_ALREADY_EXISTS':
      return 'Un compte avec cet email existe déjà'
    case 'INVALID_CREDENTIALS':
      return 'Email ou mot de passe incorrect.'
    default:
      return 'Une erreur est survenue. Réessaie.'
  }
}
