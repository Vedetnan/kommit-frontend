import { Lock } from "lucide-react"

function SecurityNotice() {
  return (
    <div className="flex items-center gap-2 pt-8">
      <Lock className="size-3 text-footer-text/60" />
      <p className="text-[10px] font-medium tracking-[1px] text-footer-text/60 uppercase">
        Authentification sécurisée
      </p>
    </div>
  )
}

export { SecurityNotice }
