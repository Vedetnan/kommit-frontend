import type { ReactNode } from "react"

type AuthCardProps = {
  title: string
  children: ReactNode
  footerLink: ReactNode
}

function AuthCard({ title, children, footerLink }: AuthCardProps) {
  return (
    <div className="border-card-border drop-shadow-[0px_12px_16px_rgba(20,28,37,0.04)] flex w-full max-w-[400px] flex-col items-center gap-8 rounded-[8px] border bg-white p-8">
      <h1 className="text-2xl font-bold text-foreground">{title}</h1>
      {children}
      <p className="text-center text-sm text-footer-text">{footerLink}</p>
    </div>
  )
}

export { AuthCard }
