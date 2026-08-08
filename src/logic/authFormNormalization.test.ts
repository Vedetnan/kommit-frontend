import { describe, expect, test } from 'vitest'
import { normalizeSigninFormValues, normalizeSignupFormValues } from './authFormNormalization'

describe('normalizeSigninFormValues', () => {
  test('trim et met en minuscules l’email, laisse le mot de passe intact', () => {
    const values = { email: '  Jean.Dev@Gmail.com  ', password: 'Password123!' }

    expect(normalizeSigninFormValues(values)).toEqual({
      email: 'jean.dev@gmail.com',
      password: 'Password123!',
    })
  })
})

describe('normalizeSignupFormValues', () => {
  test('trim le prénom et l’email, met l’email en minuscules, laisse le mot de passe intact', () => {
    const values = {
      firstName: '  Jean  ',
      email: '  Jean.Dev@Gmail.com  ',
      password: 'Password123!',
    }

    expect(normalizeSignupFormValues(values)).toEqual({
      firstName: 'Jean',
      email: 'jean.dev@gmail.com',
      password: 'Password123!',
    })
  })
})
