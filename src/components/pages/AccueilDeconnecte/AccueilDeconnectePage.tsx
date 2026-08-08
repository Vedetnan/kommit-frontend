import { Link } from "react-router"
import { Header } from "@/components/ui/Header"
import { Footer } from "@/components/ui/Footer"
import { Button } from "@/components/ui/button"

function AccueilDeconnectePage() {
  return (
    <div className="flex min-h-svh w-full flex-col items-center">
      <Header
        actions={
          <>
            <Button render={<Link to="/signin" />} nativeButton={false} variant="outline">
              Se connecter
            </Button>
            <Button render={<Link to="/signup" />} nativeButton={false}>
              Créer un compte
            </Button>
          </>
        }
      />
      <div className="flex w-full flex-col items-center gap-3 px-6 py-[60px] text-center sm:px-12 lg:px-[200px]">
        <h1 className="text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
          Prêt(e) pour ton <span className="text-accent-text">daily standup ?</span>
        </h1>
        <p className="max-w-[544px] text-lg text-muted-foreground">
          Track tes résultats pour que les jours ne se ressemblent pas.
        </p>
      </div>
      <div className="flex-1" />
      <Footer />
    </div>
  )
}

export default AccueilDeconnectePage
