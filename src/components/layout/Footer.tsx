import { Link } from "react-router-dom"
import { Mail, MapPin, ArrowRight, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import logoIcon from "@/assets/brand/icon-square.png"

const EXPLORE = [
  { to: "/about",           label: "About Us" },
  { to: "/services",        label: "Services" },
  { to: "/subscribe",       label: "Subscribe" },
  { to: "/partner-with-us", label: "Partner With Us" },
  { to: "/contact",         label: "Contact" },
]

const SERVICES = [
  { to: "/services#subscription", label: "School Cafeteria" },
  { to: "/services#subscription", label: "Office Meals" },
  { to: "/services#subscription", label: "Community Plans" },
  { to: "/services#catering",     label: "Event Catering" },
]

export function Footer() {
  return (
    <footer className="bg-[#050e1a] text-white/70">

      {/* Top CTA strip */}
      <div className="border-b border-white/6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 py-8 sm:flex-row">
          <div>
            <p className="text-base font-semibold text-white">Ready to bring fresh meals to your institution?</p>
            <p className="mt-0.5 text-sm text-white/45">Schools, offices and communities — we've got you covered.</p>
          </div>
          <div className="flex shrink-0 gap-3">
            <Button
              className="rounded-full bg-brand-green px-6 text-white hover:bg-brand-green-dark"
              render={<Link to="/subscribe" />}
            >
              Subscribe Now <ArrowRight className="size-4" />
            </Button>
            <Button
              variant="outline"
              className="rounded-full border-white/15 bg-transparent px-6 text-white/70 hover:border-white/30 hover:bg-white/8 hover:text-white"
              render={<Link to="/contact" />}
            >
              Talk to Us
            </Button>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">

          {/* Brand */}
          <div>
            <Link to="/" className="mb-5 flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-white/10 p-1.5">
                <img src={logoIcon} alt="BiteConnect" className="size-full object-contain" />
              </span>
              <span className="font-heading text-lg font-semibold text-white">BiteConnect</span>
            </Link>
            <p className="max-w-[240px] text-sm leading-relaxed text-white/45">
              A plug-and-play cafeteria and catering aggregator — connecting verified kitchens to schools, offices and communities across India.
            </p>

            {/* Contact */}
            <div className="mt-6 space-y-3">
              <a href="mailto:contact@biteconnect.in" className="flex items-center gap-2.5 text-sm transition-colors hover:text-brand-green">
                <span className="flex size-7 items-center justify-center rounded-lg bg-white/8">
                  <Mail className="size-3.5 text-white/40" />
                </span>
                contact@biteconnect.in
              </a>
              <a href="tel:+919100952534" className="flex items-center gap-2.5 text-sm transition-colors hover:text-brand-green">
                <span className="flex size-7 items-center justify-center rounded-lg bg-white/8">
                  <Phone className="size-3.5 text-white/40" />
                </span>
                +91 91009 52534
              </a>
              <div className="flex items-center gap-2.5 text-sm">
                <span className="flex size-7 items-center justify-center rounded-lg bg-white/8">
                  <MapPin className="size-3.5 text-white/40" />
                </span>
                Kondapur, Hyderabad
              </div>
            </div>
          </div>

          {/* Explore */}
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-widest text-white/30">Explore</p>
            <ul className="space-y-3">
              {EXPLORE.map((l) => (
                <li key={l.to + l.label}>
                  <Link to={l.to} className="text-sm transition-colors hover:text-brand-green hover:translate-x-0.5 inline-block">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-widest text-white/30">Services</p>
            <ul className="space-y-3">
              {SERVICES.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm transition-colors hover:text-brand-green inline-block">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal + badge */}
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-widest text-white/30">Legal</p>
            <ul className="space-y-3">
              <li>
                <Link to="/privacy-policy" className="text-sm transition-colors hover:text-brand-green inline-block">
                  Privacy & Legal Policy
                </Link>
              </li>
            </ul>

            {/* Trust badge */}
            <div className="mt-8 rounded-2xl border border-white/8 bg-white/4 p-4">
              <p className="text-xs font-semibold text-white">FSSAI-Verified Network</p>
              <p className="mt-1 text-xs leading-relaxed text-white/40">
                Every kitchen partner is vetted for compliance, hygiene and fresh-cooking standards.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/6">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-white/25 sm:flex-row sm:items-center sm:justify-between">
          <span>&copy; {new Date().getFullYear()} BiteConnect. All rights reserved.</span>
          <span>BiteConnect is a food-service aggregator and does not own or operate any kitchen.</span>
        </div>
      </div>

    </footer>
  )
}
