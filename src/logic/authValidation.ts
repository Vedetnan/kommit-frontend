import { z } from 'zod'
import type { SigninFormValues, SignupFormValues } from './authFormValues'

/** Champs du formulaire signup qui peuvent porter une erreur de soumission. */
export type SignupFormErrorField = 'firstName' | 'email' | 'password'

/** Champs du formulaire signin qui peuvent porter une erreur de soumission. */
export type SigninFormErrorField = 'email' | 'password'

const emailSchema = z.string().trim().email()
const passwordSchema = z.string().min(8)

/** Champs en erreur à la soumission du formulaire de création de compte
 *  (CA10 : prénom trimé non vide ; CA11 : email bien formé ; CA20 : mot de
 *  passe d'au moins 8 caractères). Tableau vide = formulaire valide. */
export function getSignupFormErrorFields(values: SignupFormValues): SignupFormErrorField[] {
  const errorFields: SignupFormErrorField[] = []

  if (values.firstName.trim() === '') errorFields.push('firstName')
  if (!emailSchema.safeParse(values.email).success) errorFields.push('email')
  if (!passwordSchema.safeParse(values.password).success) errorFields.push('password')

  return errorFields
}

/** Champs en erreur à la soumission du formulaire de connexion (CA11 : email
 *  bien formé ; CA20 : mot de passe d'au moins 8 caractères). */
export function getSigninFormErrorFields(values: SigninFormValues): SigninFormErrorField[] {
  const errorFields: SigninFormErrorField[] = []

  if (!emailSchema.safeParse(values.email).success) errorFields.push('email')
  if (!passwordSchema.safeParse(values.password).success) errorFields.push('password')

  return errorFields
}
