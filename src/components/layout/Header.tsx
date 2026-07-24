import { useEffect, useState } from "react"
import { NavLink } from "react-router-dom"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { NAV_LINKS } from "@/lib/nav-links"
import { cn } from "@/lib/utils"
import logoIcon from "@/assets/brand/icon-square.png"

function Brand() {
  return (
    <NavLink to="/" className="flex items-center gap-2.5 shrink-0">
      <img src={logoIcon} alt="BiteConnect" className="h-9 w-9" />
      <span className="font-heading text-xl font-semibold tracking-tight">
        <span className="text-primary">Bite</span>
        <span className="text-brand-green">Connect</span>
      </span>
    </NavLink>
  )
}

function DesktopLinks() {
  return (
    <nav className="hidden items-center gap-8 lg:flex">
      {NAV_LINKS.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.to === "/"}
          className={({ isActive }) =>
            `relative py-1 text-sm font-semibold transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-brand-green after:transition-transform after:duration-200 hover:text-brand-green hover:after:scale-x-100 ${
              isActive ? "text-brand-green after:scale-x-100" : "text-foreground"
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  )
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-background/85 backdrop-blur-md transition-shadow duration-300",
        scrolled ? "border-border shadow-[0_4px_20px_-8px_rgba(15,61,115,0.18)]" : "border-transparent",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Brand />
        <DesktopLinks />
        <div className="flex items-center gap-2 lg:hidden">
          <Sheet>
            <SheetTrigger render={<Button variant="ghost" size="icon" aria-label="Toggle menu" />}>
              <Menu className="size-6" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <div className="mt-10 flex flex-col gap-1 px-2">
                {NAV_LINKS.map((link) => (
                  <SheetClose
                    key={link.to}
                    render={
                      <NavLink
                        to={link.to}
                        end={link.to === "/"}
                        className={({ isActive }: { isActive: boolean }) =>
                          `rounded-md px-3 py-2.5 text-base font-semibold transition-colors ${
                            isActive
                              ? "bg-accent text-brand-green"
                              : "text-foreground hover:bg-accent"
                          }`
                        }
                      />
                    }
                  >
                    {link.label}
                  </SheetClose>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
