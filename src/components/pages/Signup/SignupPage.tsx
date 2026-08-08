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
import { AuthApiError, signUp } from "@/lib/authApi"
import { getAuthErrorMessage } from "@/logic/authErrorMessage"
import { canSubmitSignupForm } from "@/logic/authFormActivation"
import type { SignupFormErrorField } from "@/logic/authValidation"
import { getSignupFormErrorFields } from "@/logic/authValidation"
import { normalizeSignupFormValues } from "@/logic/authFormNormalization"
import type { SignupFormValues } from "@/logic/authFormValues"

const fieldErrorMessages: Record<SignupFormErrorField, string> = {
  firstName: "Le prénom est requis.",
  email: "Email invalide.",
  password: "Le mot de passe doit contenir au moins 8 caractères.",
}

function SignupPage() {
  const navigate = useNavigate()
  const [values, setValues] = useState<SignupFormValues>({
    firstName: "",
    email: "",
    password: "",
  })
  const [errorFields, setErrorFields] = useState<SignupFormErrorField[]>([])

  const signUpMutation = useMutation({
    mutationFn: signUp,
    onSuccess: () => {
      navigate("/", { state: { arrivalFlag: "signup" } })
    },
  })

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    const fields = getSignupFormErrorFields(values)
    setErrorFields(fields)
    if (fields.length === 0) {
      signUpMutation.mutate(normalizeSignupFormValues(values))
    }
  }

  const serverErrorMessage =
    signUpMutation.error instanceof AuthApiError
      ? getAuthErrorMessage(signUpMutation.error.code)
      : null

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
          <form className="flex w-full flex-col gap-5" onSubmit={handleSubmit} noValidate>
            <FormField
              id="firstName"
              label="Prénom*"
              placeholder="Jean"
              value={values.firstName}
              onChange={(event) => setValues({ ...values, firstName: event.target.value })}
              error={
                errorFields.includes("firstName") ? fieldErrorMessages.firstName : undefined
              }
            />
            <FormField
              id="email"
              type="email"
              label="Email*"
              placeholder="jean.dev@gmail.com"
              value={values.email}
              onChange={(event) => setValues({ ...values, email: event.target.value })}
              error={errorFields.includes("email") ? fieldErrorMessages.email : undefined}
            />
            <FormField
              id="password"
              type="password"
              label="Mot de passe*"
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
              disabled={!canSubmitSignupForm(values) || signUpMutation.isPending}
            >
              {signUpMutation.isPending ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  <span className="sr-only">Création du compte en cours</span>
                </>
              ) : (
                "Créer un compte"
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

export default SignupPage
