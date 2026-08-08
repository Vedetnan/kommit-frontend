"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      position="top-right"
      offset={{ top: "100px", right: "100px" }}
      mobileOffset={{ top: "16px", left: "16px", right: "16px" }}
      {...props}
    />
  )
}

export { Toaster }
