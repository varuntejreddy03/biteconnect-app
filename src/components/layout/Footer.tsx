import { Link } from "react-router-dom"
import { Mail, MapPin, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import logoIcon from "@/assets/brand/icon-square.png"

const LINKS = {
  explore: [
    { to: "/about",          label: "About Us" },
    { to: "/services",       label: "Services" },
    { to: "/subscribe",      label: "Subscribe" },
    { to: "/partner-with-us",label: "Partner With Us" },
    { to: "/contact",        label: "Contact" },
  ],
  legal: [
    { to: "/privacy-policy", label: "Privacy & Legal Policy" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-[#050e1a] text-white/70">
      <div className="mx-auto max-w-6xl px-5">
        {/* Top grid */}
        <div className="grid gap-12 border-b border-white/8 py-16 sm:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr_1.4fr]">
          {/* Brand col */}
          <div>
            <Link to="/" className="mb-4 flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-white/10 p-1.5">
                <img src={logoIcon} alt="BiteConnect" className="size-full object-contain" />
              </span>
              <span className="font-heading text-lg font-semibold text-white">BiteConnect</span>
            </Link>
            <p className="max-w-[260px] text-sm leading-relaxed text-white/50">
              A plug-and-play cafeteria and catering aggregator connecting verified kitchens to schools, offices and communities.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 text-sm">
              <a href="mailto:biteconnect.in@gmail.com" className="flex items-center gap-2 transition-colors hover:text-brand-green">
                <Mail className="size-4 shrink-0 text-white/30" />
                biteconnect.in@gmail.com
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0 text-white/30" />
                Kondapur, Hyderabad
              </span>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="mb-5 text-xs font-semibold uppercase tracking-widest text-white/40">Explore</h4>
            <ul className="space-y-3">
              {LINKS.explore.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm transition-colors hover:text-brand-green hover:translate-x-0.5 inline-block">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="mb-5 text-xs font-semibold uppercase tracking-widest text-white/40">Legal</h4>
            <ul className="space-y-3">
              {LINKS.legal.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm transition-colors hover:text-brand-green">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA col */}
          <div className="rounded-2xl border border-white/8 bg-white/4 p-6">
            <p className="text-sm font-semibold text-white">Ready to get started?</p>
            <p className="mt-1.5 text-xs leading-relaxed text-white/50">
              Subscribe your institution to daily fresh meals or onboard your kitchen as a partner.
            </p>
            <div className="mt-5 flex flex-col gap-2.5">
              <Button
                size="sm"
                className="w-full rounded-full bg-brand-green text-white hover:bg-brand-green-dark"
                render={<Link to="/subscribe" />}
              >
                Subscribe Now <ArrowRight className="size-3.5" />
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="w-full rounded-full border-white/15 bg-transparent text-white/70 hover:border-white/30 hover:bg-white/8 hover:text-white"
                render={<Link to="/partner-with-us" />}
              >
                Onboard a Kitchen
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-2 py-6 text-xs text-white/30 sm:flex-row sm:items-center sm:justify-between">
          <span>&copy; {new Date().getFullYear()} BiteConnect. All rights reserved.</span>
          <span>BiteConnect is a food-service aggregator and does not own or operate any kitchen.</span>
        </div>
      </div>
    </footer>
  )
}
