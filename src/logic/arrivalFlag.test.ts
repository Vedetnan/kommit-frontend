import { describe, expect, it } from 'vitest'
import { consumeArrivalFlag } from './arrivalFlag'

describe('consumeArrivalFlag — CA24 : lecture à usage unique du flag de navigation', () => {
  it('renvoie le flag "signup" posé après un clic sur "Créer un compte"', () => {
    const consumedAfterSignup = consumeArrivalFlag('signup')

    expect(consumedAfterSignup.flag).toBe('signup')
  })

  it('renvoie le flag "signin" posé après un clic sur "Se connecter"', () => {
    const consumedAfterSignin = consumeArrivalFlag('signin')

    expect(consumedAfterSignin.flag).toBe('signin')
  })

  it("ne renvoie aucun flag quand rien n'a été posé (arrivée directe sur l'accueil)", () => {
    const consumedWithoutFlag = consumeArrivalFlag(null)

    expect(consumedWithoutFlag.flag).toBe(null)
  })

  it('vide toujours le flag restant après une consommation, quel que soit le flag lu', () => {
    const consumedAfterSignup = consumeArrivalFlag('signup')

    expect(consumedAfterSignup.remainingFlag).toBe(null)
  })

  it('une deuxième lecture à la suite ne retrouve plus le flag consommé (CA24)', () => {
    const firstReadAfterSignup = consumeArrivalFlag('signup')
    const secondRead = consumeArrivalFlag(firstReadAfterSignup.remainingFlag)

    expect(secondRead.flag).toBe(null)
  })
})
