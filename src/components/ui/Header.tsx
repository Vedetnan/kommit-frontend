import type { ReactNode } from "react"
import { Logo } from "@/components/ui/Logo"

function Header({ actions }: { actions: ReactNode }) {
  return (
    <header className="flex w-full flex-wrap items-center justify-between gap-3 bg-white/80 px-4 py-3 backdrop-blur-[6px] sm:px-6 sm:py-5">
      <Logo />
      <div className="flex flex-wrap items-center justify-end gap-3 sm:gap-6">{actions}</div>
    </header>
  )
}

export { Header }
