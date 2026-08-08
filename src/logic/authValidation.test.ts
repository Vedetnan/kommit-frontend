import { describe, expect, it } from 'vitest'
import { getSigninFormErrorFields, getSignupFormErrorFields } from './authValidation'

describe('getSignupFormErrorFields — CA10, CA11, CA20 : validation à la soumission (signup)', () => {
  it('CA10 — signale le prénom en erreur quand il est vide', () => {
    const signupValuesWithEmptyFirstName = {
      firstName: '',
      email: 'marc@test.dev',
      password: 'motdepasse123',
    }

    expect(getSignupFormErrorFields(signupValuesWithEmptyFirstName)).toEqual(['firstName'])
  })

  it('CA10 — signale le prénom en erreur quand il ne contient que des espaces', () => {
    const signupValuesWithBlankFirstName = {
      firstName: '   ',
      email: 'marc@test.dev',
      password: 'motdepasse123',
    }

    expect(getSignupFormErrorFields(signupValuesWithBlankFirstName)).toEqual(['firstName'])
  })

  it('CA10 — ne signale pas le prénom en erreur une fois trimé non vide', () => {
    const signupValuesWithPaddedFirstName = {
      firstName: '  Marc  ',
      email: 'marc@test.dev',
      password: 'motdepasse123',
    }

    expect(getSignupFormErrorFields(signupValuesWithPaddedFirstName)).toEqual([])
  })

  it("CA11 — signale l'email en erreur quand il n'a pas de @", () => {
    const signupValuesWithMalformedEmail = {
      firstName: 'Marc',
      email: 'marc-test.dev',
      password: 'motdepasse123',
    }

    expect(getSignupFormErrorFields(signupValuesWithMalformedEmail)).toEqual(['email'])
  })

  it("CA11 — signale l'email en erreur quand il est vide", () => {
    const signupValuesWithEmptyEmail = {
      firstName: 'Marc',
      email: '',
      password: 'motdepasse123',
    }

    expect(getSignupFormErrorFields(signupValuesWithEmptyEmail)).toEqual(['email'])
  })

  it('CA20 — signale le mot de passe en erreur à 7 caractères', () => {
    const signupValuesWithShortPassword = {
      firstName: 'Marc',
      email: 'marc@test.dev',
      password: '1234567',
    }

    expect(getSignupFormErrorFields(signupValuesWithShortPassword)).toEqual(['password'])
  })

  it('CA20 — ne signale pas le mot de passe en erreur à exactement 8 caractères', () => {
    const signupValuesWithEightCharsPassword = {
      firstName: 'Marc',
      email: 'marc@test.dev',
      password: '12345678',
    }

    expect(getSignupFormErrorFields(signupValuesWithEightCharsPassword)).toEqual([])
  })

  it('cumule plusieurs champs en erreur en même temps', () => {
    const signupValuesAllInvalid = { firstName: '', email: 'invalide', password: '123' }

    expect(getSignupFormErrorFields(signupValuesAllInvalid)).toEqual([
      'firstName',
      'email',
      'password',
    ])
  })

  it('ne signale aucune erreur quand les trois champs sont valides', () => {
    const validSignupValues = {
      firstName: 'Marc',
      email: 'marc@test.dev',
      password: 'motdepasse123',
    }

    expect(getSignupFormErrorFields(validSignupValues)).toEqual([])
  })
})

describe('getSigninFormErrorFields — CA11, CA20 : validation à la soumission (signin)', () => {
  it("CA11 — signale l'email en erreur quand il n'a pas de @", () => {
    const signinValuesWithMalformedEmail = { email: 'marc-test.dev', password: 'motdepasse123' }

    expect(getSigninFormErrorFields(signinValuesWithMalformedEmail)).toEqual(['email'])
  })

  it("CA11 — signale l'email en erreur quand il est vide", () => {
    const signinValuesWithEmptyEmail = { email: '', password: 'motdepasse123' }

    expect(getSigninFormErrorFields(signinValuesWithEmptyEmail)).toEqual(['email'])
  })

  it('CA20 — signale le mot de passe en erreur à 7 caractères', () => {
    const signinValuesWithShortPassword = { email: 'marc@test.dev', password: '1234567' }

    expect(getSigninFormErrorFields(signinValuesWithShortPassword)).toEqual(['password'])
  })

  it('CA20 — ne signale pas le mot de passe en erreur à exactement 8 caractères', () => {
    const signinValuesWithEightCharsPassword = { email: 'marc@test.dev', password: '12345678' }

    expect(getSigninFormErrorFields(signinValuesWithEightCharsPassword)).toEqual([])
  })

  it('cumule email et mot de passe en erreur en même temps', () => {
    const signinValuesAllInvalid = { email: 'invalide', password: '123' }

    expect(getSigninFormErrorFields(signinValuesAllInvalid)).toEqual(['email', 'password'])
  })

  it('ne signale aucune erreur quand email et mot de passe sont valides', () => {
    const validSigninValues = { email: 'marc@test.dev', password: 'motdepasse123' }

    expect(getSigninFormErrorFields(validSigninValues)).toEqual([])
  })
})
