import { Link } from "react-router"
import { Header } from "@/components/ui/Header"
import { Footer } from "@/components/ui/Footer"
import { AuthCard } from "@/components/ui/AuthCard"
import { FormField } from "@/components/ui/FormField"
import { SecurityNotice } from "@/components/ui/SecurityNotice"
import { Button } from "@/components/ui/button"

function SignupPage() {
  return (
    <div className="flex min-h-svh w-full flex-col items-center">
      <Header
        actions={
          <Button render={<Link to="/signin" />} nativeButton={false} variant="outline">
            Se connecter
          </Button>
        }
      />
      <div className="flex w-full flex-1 flex-col items-center px-4 py-8">
        <AuthCard
          title="Créer un compte"
          footerLink={
            <>
              Tu as déjà un compte ?{" "}
              <Link to="/signin" className="text-primary">
                Connecte-toi.
              </Link>
            </>
          }
        >
          <form className="flex w-full flex-col gap-5" noValidate>
            <FormField id="firstName" label="Prénom*" placeholder="Jean" />
            <FormField
              id="email"
              type="email"
              label="Email*"
              placeholder="jean.dev@gmail.com"
            />
            <FormField id="password" type="password" label="Mot de passe*" />
            <Button type="submit" className="w-full">
              Créer un compte
            </Button>
          </form>
        </AuthCard>
        <SecurityNotice />
      </div>
      <Footer />
    </div>
  )
}

export default SignupPage
