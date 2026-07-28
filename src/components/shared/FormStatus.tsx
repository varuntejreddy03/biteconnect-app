import { CheckCircle2, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

export function FormSuccess({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("mb-5 flex items-start gap-2.5 rounded-lg border border-brand-green/30 bg-brand-green/10 px-4 py-3.5 text-sm font-medium text-primary", className)}>
      <CheckCircle2 className="mt-0.5 size-4.5 shrink-0 text-brand-green" />
      <span>{children}</span>
    </div>
  )
}

export function FormError({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("mb-5 flex items-start gap-2.5 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3.5 text-sm font-medium text-destructive", className)}>
      <AlertCircle className="mt-0.5 size-4.5 shrink-0" />
      <span>{children}</span>
    </div>
  )
}
