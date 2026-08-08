import { LogOut } from "lucide-react"
import { Header } from "@/components/ui/Header"
import { Footer } from "@/components/ui/Footer"
import { Toast } from "@/components/ui/Toast"
import { Button } from "@/components/ui/button"

type AccueilConnectePageProps = {
  firstName: string
  toastMessage?: string | null
  onCloseToast?: () => void
  onSignOut: () => void
}

function AccueilConnectePage({
  firstName,
  toastMessage,
  onCloseToast,
  onSignOut,
}: AccueilConnectePageProps) {
  return (
    <div className="relative flex min-h-svh w-full flex-col items-center">
      <Header
        actions={
          <Button
            variant="secondary"
            className="h-auto rounded-[8px] py-3 pr-3 pl-4"
            onClick={onSignOut}
          >
            <LogOut className="size-6 text-muted-foreground" />
            Se déconnecter
          </Button>
        }
      />
      <div className="flex w-full flex-col items-center gap-3 px-6 py-[60px] text-center sm:px-12 lg:px-[200px]">
        <h1 className="text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
          Quoi de neuf aujourd'hui, <span className="text-accent-text">{firstName} ?</span>
        </h1>
        <p className="max-w-[504px] text-lg text-muted-foreground">
          Renseigne ton daily du jour ci-dessous.
        </p>
      </div>
      <div className="flex-1" />
      <Footer />
      {toastMessage ? <Toast message={toastMessage} onClose={onCloseToast} /> : null}
    </div>
  )
}

export default AccueilConnectePage
