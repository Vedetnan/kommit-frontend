import { useState } from "react"
import { Link, useNavigate } from "react-router"
import { useMutation } from "@tanstack/react-query"
import { Loader2 } from "lucide-react"
import { Header } from "@/components/ui/Header"
import { Footer } from "@/components/ui/Footer"
import { AuthCard } from "@/components/ui/AuthCard"
import { FormField } from "@/components/ui/FormField"
import { SecurityNotice } from "@/components/ui/SecurityNotice"
import { Button } from "@/components/ui/button"
import { AuthApiError, signIn } from "@/lib/authApi"
import { getAuthErrorMessage } from "@/logic/authErrorMessage"
import { canSubmitSigninForm } from "@/logic/authFormActivation"
import type { SigninFormErrorField } from "@/logic/authValidation"
import { getSigninFormErrorFields } from "@/logic/authValidation"
import { normalizeSigninFormValues } from "@/logic/authFormNormalization"
import type { SigninFormValues } from "@/logic/authFormValues"

const fieldErrorMessages: Record<SigninFormErrorField, string> = {
  email: "Email invalide.",
  password: "Le mot de passe doit contenir au moins 8 caractères.",
}

function SigninPage() {
  const navigate = useNavigate()
  const [values, setValues] = useState<SigninFormValues>({ email: "", password: "" })
  const [errorFields, setErrorFields] = useState<SigninFormErrorField[]>([])

  const signInMutation = useMutation({
    mutationFn: signIn,
    onSuccess: () => {
      navigate("/", { state: { arrivalFlag: "signin" } })
    },
  })

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    const fields = getSigninFormErrorFields(values)
    setErrorFields(fields)
    if (fields.length === 0) {
      signInMutation.mutate(normalizeSigninFormValues(values))
    }
  }

  const serverErrorMessage =
    signInMutation.error instanceof AuthApiError
      ? getAuthErrorMessage(signInMutation.error.code)
      : null

  return (
    <div className="flex min-h-svh w-full flex-col items-center">
      <Header
        actions={<Button render={<Link to="/signup" />} nativeButton={false}>Créer un compte</Button>}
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
          <form className="flex w-full flex-col gap-5" onSubmit={handleSubmit} noValidate>
            <FormField
              id="email"
              type="email"
              label="Email"
              placeholder="jean.dev@gmail.com"
              value={values.email}
              onChange={(event) => setValues({ ...values, email: event.target.value })}
              error={errorFields.includes("email") ? fieldErrorMessages.email : undefined}
            />
            <FormField
              id="password"
              type="password"
              label="Mot de passe"
              value={values.password}
              onChange={(event) => setValues({ ...values, password: event.target.value })}
              error={errorFields.includes("password") ? fieldErrorMessages.password : undefined}
            />
            {serverErrorMessage ? (
              <p className="text-sm text-destructive">{serverErrorMessage}</p>
            ) : null}
            <Button
              type="submit"
              className="w-full"
              disabled={!canSubmitSigninForm(values) || signInMutation.isPending}
            >
              {signInMutation.isPending ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  <span className="sr-only">Connexion en cours</span>
                </>
              ) : (
                "Me connecter"
              )}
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
