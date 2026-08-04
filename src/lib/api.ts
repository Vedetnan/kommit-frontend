const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

async function checkEndpoint(path: string) {
  const response = await fetch(`${API_URL}${path}`)
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}`)
  }
}

export function checkServer() {
  return checkEndpoint('/')
}

export function checkDatabase() {
  return checkEndpoint('/db-health')
}
