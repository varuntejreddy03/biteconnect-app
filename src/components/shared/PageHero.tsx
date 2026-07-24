import type { ReactNode } from "react"
import { Eyebrow } from "@/components/shared/Section"
import { cn } from "@/lib/utils"

export function PageHero({
  eyebrow,
  title,
  children,
  className,
}: {
  eyebrow: ReactNode
  title: ReactNode
  children?: ReactNode
  className?: string
}) {
  return (
    <section className={cn("overflow-hidden pb-8 pt-14 md:pt-20", className)}>
      <div className="mx-auto max-w-2xl px-6 text-center">
        <Eyebrow className="animate-fade-in-up">{eyebrow}</Eyebrow>
        <h1 className="animate-fade-in-up text-4xl font-semibold [animation-delay:80ms] sm:text-5xl">
          {title}
        </h1>
        {children && (
          <p className="animate-fade-in-up mt-5 text-lg text-muted-foreground [animation-delay:160ms]">
            {children}
          </p>
        )}
      </div>
    </section>
  )
}
