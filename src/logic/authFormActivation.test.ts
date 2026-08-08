import { describe, expect, it } from 'vitest'
import { canSubmitSigninForm, canSubmitSignupForm } from './authFormActivation'

describe('canSubmitSigninForm — bouton "Me connecter" grisé si champs vides', () => {
  it('désactive le bouton quand email et mot de passe sont vides', () => {
    const emptySigninValues = { email: '', password: '' }

    expect(canSubmitSigninForm(emptySigninValues)).toBe(false)
  })

  it('désactive le bouton quand seul le mot de passe est renseigné', () => {
    const signinValuesWithoutEmail = { email: '', password: 'motdepasse123' }

    expect(canSubmitSigninForm(signinValuesWithoutEmail)).toBe(false)
  })

  it("désactive le bouton quand seul l'email est renseigné", () => {
    const signinValuesWithoutPassword = { email: 'marc@test.dev', password: '' }

    expect(canSubmitSigninForm(signinValuesWithoutPassword)).toBe(false)
  })

  it("désactive le bouton quand l'email n'est fait que d'espaces", () => {
    const signinValuesWithBlankEmail = { email: '   ', password: 'motdepasse123' }

    expect(canSubmitSigninForm(signinValuesWithBlankEmail)).toBe(false)
  })

  it('active le bouton quand email et mot de passe sont renseignés', () => {
    const filledSigninValues = { email: 'marc@test.dev', password: 'motdepasse123' }

    expect(canSubmitSigninForm(filledSigninValues)).toBe(true)
  })
})

describe('canSubmitSignupForm — bouton "Créer un compte" grisé si champ requis vide', () => {
  it('désactive le bouton quand tous les champs sont vides', () => {
    const emptySignupValues = { firstName: '', email: '', password: '' }

    expect(canSubmitSignupForm(emptySignupValues)).toBe(false)
  })

  it('désactive le bouton quand le prénom est vide', () => {
    const signupValuesWithoutFirstName = {
      firstName: '',
      email: 'marc@test.dev',
      password: 'motdepasse123',
    }

    expect(canSubmitSignupForm(signupValuesWithoutFirstName)).toBe(false)
  })

  it("désactive le bouton quand le prénom n'est fait que d'espaces", () => {
    const signupValuesWithBlankFirstName = {
      firstName: '   ',
      email: 'marc@test.dev',
      password: 'motdepasse123',
    }

    expect(canSubmitSignupForm(signupValuesWithBlankFirstName)).toBe(false)
  })

  it("désactive le bouton quand l'email est vide", () => {
    const signupValuesWithoutEmail = {
      firstName: 'Marc',
      email: '',
      password: 'motdepasse123',
    }

    expect(canSubmitSignupForm(signupValuesWithoutEmail)).toBe(false)
  })

  it('désactive le bouton quand le mot de passe est vide', () => {
    const signupValuesWithoutPassword = {
      firstName: 'Marc',
      email: 'marc@test.dev',
      password: '',
    }

    expect(canSubmitSignupForm(signupValuesWithoutPassword)).toBe(false)
  })

  it('active le bouton quand prénom, email et mot de passe sont tous renseignés', () => {
    const filledSignupValues = {
      firstName: 'Marc',
      email: 'marc@test.dev',
      password: 'motdepasse123',
    }

    expect(canSubmitSignupForm(filledSignupValues)).toBe(true)
  })
})
