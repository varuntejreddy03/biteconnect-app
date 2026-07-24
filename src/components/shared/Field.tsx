import type { ReactNode } from "react"
import { Label } from "@/components/ui/label"

export function Field({
  label,
  htmlFor,
  children,
  className,
}: {
  label: ReactNode
  htmlFor?: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className ?? ""}`}>
      <Label htmlFor={htmlFor} className="text-sm font-semibold text-primary">
        {label}
      </Label>
      {children}
    </div>
  )
}
