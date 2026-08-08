import type { ApiError, Session, SessionUser } from '@/types/apiContract'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

export class AuthApiError extends Error {
  code: ApiError['code']

  constructor(apiError: ApiError) {
    super(apiError.message)
    this.code = apiError.code
  }
}

async function authFetch(path: string, body?: unknown) {
  try {
    const response = await fetch(`${API_URL}${path}`, {
      method: body === undefined ? 'GET' : 'POST',
      credentials: 'include',
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    })

    if (!response.ok) {
      const apiError: ApiError = await response.json()
      throw new AuthApiError(apiError)
    }

    return await response.json()
  } catch (error) {
    if (error instanceof AuthApiError) throw error
    throw new AuthApiError({
      code: 'INTERNAL_ERROR',
      message: 'Le serveur est injoignable. Réessaie.',
    })
  }
}

export function signUp(values: { firstName: string; email: string; password: string }) {
  return authFetch('/api/auth/sign-up/email', {
    name: values.firstName,
    email: values.email,
    password: values.password,
  }) as Promise<{ user: SessionUser }>
}

export function signIn(values: { email: string; password: string }) {
  return authFetch('/api/auth/sign-in/email', values) as Promise<{ user: SessionUser }>
}

export function signOut() {
  return authFetch('/api/auth/sign-out', {}) as Promise<void>
}

export function getSession() {
  return authFetch('/api/auth/get-session') as Promise<Session>
}
