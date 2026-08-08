import logo from "@/assets/logo.png"

function Logo({ className }: { className?: string }) {
  return (
    <div className={className ?? "flex items-center gap-[3px]"}>
      <img src={logo} alt="" className="size-7 rounded-md" />
      <span className="text-xl font-bold tracking-[-0.5px] text-logo">Kommit</span>
    </div>
  )
}

export { Logo }
