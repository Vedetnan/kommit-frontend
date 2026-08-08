import { Link } from "react-router"
import { Header } from "@/components/ui/Header"
import { Footer } from "@/components/ui/Footer"
import { AuthCard } from "@/components/ui/AuthCard"
import { FormField } from "@/components/ui/FormField"
import { SecurityNotice } from "@/components/ui/SecurityNotice"
import { Button } from "@/components/ui/button"

function SigninPage() {
  return (
    <div className="flex min-h-svh w-full flex-col items-center">
      <Header
        actions={
          <Button render={<Link to="/signup" />} nativeButton={false}>
            Créer un compte
          </Button>
        }
      />
      <div className="flex w-full flex-1 flex-col items-center px-4 py-8">
        <AuthCard
          title="Se connecter"
          footerLink={
            <>
              Pas de compte ?{" "}
              <Link to="/signup" className="text-primary">
                Créer un compte maintenant
              </Link>
              .
            </>
          }
        >
          <form className="flex w-full flex-col gap-5" noValidate>
            <FormField
              id="email"
              type="email"
              label="Email"
              placeholder="jean.dev@gmail.com"
            />
            <FormField id="password" type="password" label="Mot de passe" />
            <Button type="submit" className="w-full">
              Me connecter
            </Button>
          </form>
        </AuthCard>
        <SecurityNotice />
      </div>
      <Footer />
    </div>
  )
}

export default SigninPage
