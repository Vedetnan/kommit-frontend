import { useEffect, useRef, useState } from "react"
import { useLocation, useNavigate } from "react-router"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { getSession, signOut } from "@/lib/authApi"
import { consumeArrivalFlag, type ArrivalFlag } from "@/logic/arrivalFlag"
import { arrivalToastMessage } from "@/logic/arrivalToast"
import AccueilDeconnectePage from "@/components/pages/AccueilDeconnecte/AccueilDeconnectePage"
import AccueilConnectePage from "@/components/pages/AccueilConnecte/AccueilConnectePage"

function AccueilPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const hasConsumedArrivalFlag = useRef(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const sessionQuery = useQuery({ queryKey: ["session"], queryFn: getSession, retry: false })
  const session = sessionQuery.data ?? null

  useEffect(() => {
    if (hasConsumedArrivalFlag.current || sessionQuery.isLoading) return
    hasConsumedArrivalFlag.current = true

    const postedFlag =
      (location.state as { arrivalFlag?: ArrivalFlag } | null)?.arrivalFlag ?? null
    const { flag, remainingFlag } = consumeArrivalFlag(postedFlag)

    if (session) {
      setToastMessage(arrivalToastMessage(flag, session.user.name))
    }

    navigate(location.pathname, { replace: true, state: { arrivalFlag: remainingFlag } })
  }, [sessionQuery.isLoading, session, location, navigate])

  const signOutMutation = useMutation({
    mutationFn: signOut,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["session"] }),
  })

  if (sessionQuery.isLoading) return null

  if (!session) {
    return <AccueilDeconnectePage />
  }

  return (
    <AccueilConnectePage
      firstName={session.user.name}
      toastMessage={toastMessage}
      onCloseToast={() => setToastMessage(null)}
      onSignOut={() => signOutMutation.mutate()}
    />
  )
}

export default AccueilPage
