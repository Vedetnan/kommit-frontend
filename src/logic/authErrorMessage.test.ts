import { describe, expect, it } from 'vitest'
import { getAuthErrorMessage } from './authErrorMessage'

describe('getAuthErrorMessage — CA9 : email déjà pris (signup)', () => {
  it('affiche le message confirmé dans le contrat pour EMAIL_ALREADY_EXISTS', () => {
    const emailAlreadyExistsMessage = getAuthErrorMessage('EMAIL_ALREADY_EXISTS')

    expect(emailAlreadyExistsMessage).toBe('Un compte avec cet email existe déjà')
  })
})

describe('getAuthErrorMessage — CA13 : identifiants invalides (signin)', () => {
  it('affiche un message générique qui ne désigne pas le champ fautif pour INVALID_CREDENTIALS', () => {
    const invalidCredentialsMessage = getAuthErrorMessage('INVALID_CREDENTIALS')

    expect(invalidCredentialsMessage).toBe('Email ou mot de passe incorrect.')
  })
})

describe('getAuthErrorMessage — code non géré par le formulaire d’auth', () => {
  it('retombe sur un message générique pour un code inconnu du formulaire (ex. INTERNAL_ERROR)', () => {
    const internalErrorMessage = getAuthErrorMessage('INTERNAL_ERROR')

    expect(internalErrorMessage).toBe('Une erreur est survenue. Réessaie.')
  })
})
