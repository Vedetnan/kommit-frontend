import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { checkDatabase, checkServer } from '@/lib/api'

type CheckStatus = 'idle' | 'loading' | 'ok' | 'error'

function useConnectionCheck(check: () => Promise<void>) {
  const [status, setStatus] = useState<CheckStatus>('idle')

  const run = async () => {
    setStatus('loading')
    try {
      await check()
      setStatus('ok')
    } catch {
      setStatus('error')
    }
  }

  return { status, run }
}

function statusLabel(status: CheckStatus) {
  switch (status) {
    case 'loading':
      return 'Vérification...'
    case 'ok':
      return 'Connecté'
    case 'error':
      return 'Échec de connexion'
    default:
      return null
  }
}

function App() {
  const server = useConnectionCheck(checkServer)
  const database = useConnectionCheck(checkDatabase)

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6">
      <h1 className="text-2xl font-medium">kommit-frontend</h1>
      <div className="flex flex-col items-center gap-2">
        <Button onClick={server.run}>Vérifier la connexion au serveur</Button>
        <p className="text-sm text-muted-foreground">
          {statusLabel(server.status)}
        </p>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Button onClick={database.run}>
          Vérifier la connexion à la base de données
        </Button>
        <p className="text-sm text-muted-foreground">
          {statusLabel(database.status)}
        </p>
      </div>
    </main>
  )
}

export default App
