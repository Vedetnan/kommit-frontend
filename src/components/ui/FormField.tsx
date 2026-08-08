import type { ComponentProps } from "react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

type FormFieldProps = ComponentProps<typeof Input> & {
  label: string
  error?: string
}

function FormField({ label, error, id, ...props }: FormFieldProps) {
  const errorId = `${id}-error`

  return (
    <div className="flex w-full flex-col gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...props}
      />
      {error ? (
        <p id={errorId} className="text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export { FormField }
