import { CircleCheck, X } from "lucide-react"

function Toast({ message, onClose }: { message: string; onClose?: () => void }) {
  return (
    <div
      role="status"
      className="border-success-border bg-success-bg flex w-full items-center gap-4 rounded-[8px] border px-6 py-3 sm:w-auto"
    >
      <div className="flex items-center gap-2">
        <CircleCheck className="text-success-border size-6" />
        <p className="text-success-border text-base font-semibold">{message}</p>
      </div>
      <button type="button" aria-label="Fermer la notification" onClick={onClose}>
        <X className="text-success-border size-6" />
      </button>
    </div>
  )
}

export { Toast }
