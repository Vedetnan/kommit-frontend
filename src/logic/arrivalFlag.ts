/** Le bouton cliqué qui a amené vers /signup ou /signin : flag de navigation
 *  purement front (absent du contrat d'API), posé par le clic du bouton et
 *  consommé une seule fois à l'arrivée sur l'accueil (CA3, CA4, CA24). */
export type ArrivalFlag = 'signup' | 'signin' | null

/** Consomme le flag : renvoie sa valeur (`flag`) et le flag qu'il reste à
 *  reposer dans l'état de navigation (`remainingFlag`), toujours vide. C'est
 *  ce `remainingFlag` systématiquement `null` qui rend la lecture à usage
 *  unique (CA24) : une deuxième lecture ne peut plus retrouver un flag posé. */
export function consumeArrivalFlag(
  currentFlag: ArrivalFlag,
): { flag: ArrivalFlag; remainingFlag: ArrivalFlag } {
  return { flag: currentFlag, remainingFlag: null }
}
