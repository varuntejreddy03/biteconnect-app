import { Link } from "react-router-dom"
import { Mail, MapPin } from "lucide-react"
import logoIcon from "@/assets/brand/icon-square.png"

const EXPLORE_LINKS = [
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/partner-with-us", label: "Partner With Us" },
  { to: "/contact", label: "Contact" },
]

export function Footer() {
  return (
    <footer className="mt-20 bg-primary text-primary-foreground/90">
      <div className="mx-auto max-w-6xl px-6 pb-7 pt-14">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Link to="/" className="mb-3 flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-full bg-white/95 p-1">
                <img src={logoIcon} alt="BiteConnect" className="size-full object-contain" />
              </span>
              <span className="font-heading text-lg font-semibold text-white">
                BiteConnect
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-primary-foreground/70">
              A plug-and-play cafeteria and catering aggregator connecting
              verified kitchens to schools, offices and communities.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white/90">
              Explore
            </h4>
            <ul className="space-y-2.5">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-primary-foreground/70 transition-colors hover:text-brand-green"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-white/90">
              Company
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-sm text-primary-foreground/70 transition-colors hover:text-brand-green"
                >
                  Privacy &amp; Legal Policy
                </Link>
              </li>
              <li>
                <a
                  href="mailto:biteconnect.in@gmail.com"
                  className="flex items-center gap-2 text-sm text-primary-foreground/70 transition-colors hover:text-brand-green"
                >
                  <Mail className="size-4 shrink-0" />
                  biteconnect.in@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-primary-foreground/70">
                <MapPin className="size-4 shrink-0" />
                Kondapur, Hyderabad
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-primary-foreground/55 sm:flex-row sm:items-center sm:justify-between">
          <span>&copy; {new Date().getFullYear()} BiteConnect. All rights reserved.</span>
          <span>BiteConnect is a food-service aggregator and does not own or operate any kitchen.</span>
        </div>
      </div>
    </footer>
  )
}
