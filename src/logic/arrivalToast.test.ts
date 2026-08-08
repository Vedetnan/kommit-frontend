import { describe, expect, it } from 'vitest'
import { arrivalToastMessage } from './arrivalToast'

describe('arrivalToastMessage — CA3 : toast après création de compte', () => {
  it('compose le message de bienvenue avec le prénom de la session', () => {
    const toastAfterSignup = arrivalToastMessage('signup', 'Marc')

    expect(toastAfterSignup).toBe('Bienvenue Marc, ton compte est créé.')
  })
})

describe('arrivalToastMessage — CA4 : toast après connexion', () => {
  it('compose le message de retour avec le prénom de la session', () => {
    const toastAfterSignin = arrivalToastMessage('signin', 'Marc')

    expect(toastAfterSignin).toBe('Content de te revoir Marc.')
  })
})

describe('arrivalToastMessage — CA24, CA25 : pas de toast sans flag', () => {
  it("ne renvoie aucun message quand il n'y a pas de flag de navigation", () => {
    const toastWithoutFlag = arrivalToastMessage(null, 'Marc')

    expect(toastWithoutFlag).toBe(null)
  })
})
