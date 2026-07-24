import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { useInView } from "@/hooks/use-in-view"

export function Section({
  children,
  className,
  alt,
  tight,
  id,
}: {
  children: ReactNode
  className?: string
  alt?: boolean
  tight?: boolean
  id?: string
}) {
  const { ref, inView } = useInView<HTMLElement>()

  return (
    <section
      id={id}
      ref={ref}
      className={cn(
        tight ? "py-14" : "py-20 md:py-24",
        alt && "bg-muted/60",
        inView && "is-in-view",
        className,
      )}
    >
      <div className="mx-auto max-w-6xl px-6">{children}</div>
    </section>
  )
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "mb-3 inline-block text-xs font-bold uppercase tracking-[0.16em] text-brand-gold",
        className,
      )}
    >
      {children}
    </span>
  )
}

export function IconTile({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "mb-4 flex size-13 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent/40 text-primary ring-1 ring-primary/10 [&_svg]:size-6",
        className,
      )}
    >
      {children}
    </div>
  )
}
