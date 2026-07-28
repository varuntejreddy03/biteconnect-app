import { useEffect, useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { Menu, X, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NAV_LINKS } from "@/lib/nav-links"
import { cn } from "@/lib/utils"
import logoIcon from "@/assets/brand/icon-square.png"

const NAV_WITHOUT_SUBSCRIBE = NAV_LINKS.filter((l) => l.to !== "/subscribe")

function Brand() {
  return (
    <NavLink to="/" className="flex shrink-0 items-center gap-2.5">
      <img src={logoIcon} alt="BiteConnect" className="h-9 w-9" />
      <span className="font-heading text-xl font-semibold tracking-tight">
        <span className="text-primary">Bite</span>
        <span className="text-brand-green">Connect</span>
      </span>
    </NavLink>
  )
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // lock body scroll when drawer open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [open])

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b bg-background/90 backdrop-blur-md transition-all duration-300",
          scrolled ? "border-border shadow-[0_4px_24px_-8px_rgba(10,77,130,0.15)]" : "border-transparent",
        )}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
          <Brand />

          {/* Desktop nav */}
          <nav className="hidden items-center gap-7 lg:flex">
            {NAV_WITHOUT_SUBSCRIBE.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "relative py-1 text-sm font-medium transition-colors",
                    "after:absolute after:-bottom-0.5 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-brand-green after:transition-transform after:duration-200",
                    "hover:text-brand-green hover:after:scale-x-100",
                    isActive ? "text-brand-green after:scale-x-100" : "text-foreground/80",
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <Button
              size="sm"
              className="rounded-full bg-brand-green px-5 text-white hover:bg-brand-green-dark"
              render={<Link to="/subscribe" />}
            >
              Subscribe <ArrowRight className="size-3.5" />
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="flex size-10 items-center justify-center rounded-xl border border-border bg-card text-foreground transition-colors hover:bg-muted lg:hidden"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </header>

      {/* Mobile drawer overlay */}
      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-[min(320px,90vw)] flex-col bg-card shadow-2xl transition-transform duration-300 ease-out lg:hidden",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <Brand />
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex size-9 items-center justify-center rounded-xl border border-border text-foreground hover:bg-muted"
          >
            <X className="size-4.5" />
          </button>
        </div>

        {/* Drawer links */}
        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 py-5">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                cn(
                  "rounded-xl px-4 py-3 text-base font-medium transition-colors",
                  isActive
                    ? "bg-primary/8 text-primary font-semibold"
                    : "text-foreground/80 hover:bg-muted hover:text-foreground",
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Drawer CTA */}
        <div className="border-t border-border p-5">
          <Button
            className="w-full rounded-full bg-brand-green text-white hover:bg-brand-green-dark"
            render={<Link to="/subscribe" onClick={() => setOpen(false)} />}
          >
            Subscribe Now <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </>
  )
}
