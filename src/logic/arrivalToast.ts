import type { ArrivalFlag } from './arrivalFlag'

/** Texte du toast affiché à l'arrivée sur l'accueil, choisi à partir du flag
 *  de navigation à usage unique et du prénom de la session (CA3, CA4). Pas de
 *  flag (`null`, ex. reload direct de l'accueil) → pas de toast (CA24, CA25). */
export function arrivalToastMessage(flag: ArrivalFlag, firstName: string): string | null {
  switch (flag) {
    case 'signup':
      return `Bienvenue ${firstName}, ton compte est créé.`
    case 'signin':
      return `Content de te revoir ${firstName}.`
    default:
      return null
  }
}
