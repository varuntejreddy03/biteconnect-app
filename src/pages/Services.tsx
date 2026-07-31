import { Link } from "react-router-dom"
import {
  GraduationCap, Building2, Users, PartyPopper,
  TentTree, Presentation, Users2, MessageSquareText,
  Handshake, Truck, CheckCircle2, ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Section, Eyebrow } from "@/components/shared/Section"
import { cn } from "@/lib/utils"

const IMG = {
  subscription: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1000&q=85&auto=format&fit=crop",
  catering:     "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=90&auto=format&fit=crop",
  kitchen:      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=85&auto=format&fit=crop",
}

const SUB_TARGETS = [
  { icon: GraduationCap, title: "Schools",              desc: "Daily student & staff meals for schools without a canteen." },
  { icon: Building2,     title: "Offices & Institutions", desc: "Lunch programs that replace an in-house cafeteria setup." },
  { icon: Users,         title: "Communities",           desc: "Everyday meal access for gated communities and residential complexes." },
]

const PLANS = [
  {
    tag: "Flexible",
    title: "Monthly",
    price: "₹138",
    desc: "Best for trial periods or short-term needs.",
    features: ["Billed every 30 days", "Daily fresh meal delivery", "Change or pause anytime", "Standard support"],
    featured: false,
  },
  {
    tag: "Most Popular",
    title: "3 Months",
    price: "₹135",
    desc: "Ideal for a school term or a quarter.",
    features: ["Billed quarterly, better value", "Daily fresh meal delivery", "Menu rotation planning", "Priority support"],
    featured: true,
  },
  {
    tag: "Best Value",
    title: "6 Months",
    price: "₹132",
    desc: "For schools, offices and communities planning long-term.",
    features: ["Lowest per-meal cost", "Daily fresh meal delivery", "Dedicated relationship manager", "Priority support"],
    featured: false,
  },
]

const CATERING_TYPES = [
  { icon: PartyPopper,  label: "Functions & Get-togethers" },
  { icon: TentTree,     label: "Picnics & Outings" },
  { icon: Presentation, label: "Office Conferences" },
  { icon: Users2,       label: "Community Events" },
]

const STEPS = [
  { num: "01", icon: MessageSquareText, title: "Share Your Requirement", desc: "Tell us your headcount, meal type, location and duration — subscription or one-time event." },
  { num: "02", icon: Handshake,         title: "We Match a Kitchen",      desc: "We connect you with a verified kitchen partner suited to your volume, cuisine and budget." },
  { num: "03", icon: Truck,             title: "Meals Get Delivered",     desc: "Fresh meals arrive on schedule — daily for subscriptions, on-time for events." },
]

export default function Services() {
  return (
    <>
      {/* ── Page Hero ── */}
      <section className="relative overflow-hidden pb-16 pt-20 md:pt-28">
        <div className="pointer-events-none absolute -top-32 -right-32 size-[500px] rounded-full bg-primary/5 blur-[80px]" />
        <div className="relative mx-auto max-w-3xl px-5 text-center">
          <Eyebrow className="animate-fade-in-up">What We Offer</Eyebrow>
          <h1 className="animate-fade-in-up mt-2 font-heading text-4xl font-semibold leading-[1.08] [animation-delay:80ms] sm:text-5xl lg:text-[3.2rem]">
            Two ways BiteConnect{" "}
            <em className="font-heading not-italic text-brand-green">feeds your people.</em>
          </h1>
          <p className="animate-fade-in-up mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground [animation-delay:160ms]">
            A daily subscription cafeteria for ongoing needs, and on-demand catering for one-off occasions — both powered by the same network of verified kitchens.
          </p>
        </div>
      </section>

      {/* ── Subscription Service ── */}
      <Section id="subscription" tight>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <span className="mb-4 inline-block rounded-full bg-primary/8 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary">
              Service 01
            </span>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Subscription Plug-and-Play Cafeteria
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              A recurring daily meal service for institutions that don't have — or don't want to run — an in-house kitchen. We match you with a vetted kitchen partner and manage the subscription end-to-end.
            </p>
            <div className="mt-8 space-y-4">
              {SUB_TARGETS.map((item, i) => (
                <div
                  key={item.title}
                  style={{ transitionDelay: `${i * 80}ms` }}
                  className="stagger-card flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/8 text-primary">
                    <item.icon className="size-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">{item.title}</h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl shadow-2xl shadow-primary/10">
            <img src={IMG.subscription} alt="Office meal service" loading="lazy" className="h-[460px] w-full object-cover" />
          </div>
        </div>

        {/* Plans */}
        <div className="mx-auto mt-20 max-w-xl text-center">
          <Eyebrow>Pricing</Eyebrow>
          <h2 className="text-3xl font-semibold sm:text-4xl">Choose a plan that fits your term</h2>
          <p className="mt-3 text-muted-foreground">
            All plans include daily hygiene-checked meals from a verified kitchen partner, standard delivery, and dedicated support.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PLANS.map((plan, i) => (
            <div
              key={plan.title}
              style={{ transitionDelay: `${i * 90}ms` }}
              className={cn(
                "stagger-card relative flex flex-col rounded-3xl border bg-card p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl",
                plan.featured
                  ? "border-brand-gold shadow-lg shadow-brand-gold/10 ring-1 ring-brand-gold/30"
                  : "border-border hover:border-primary/20",
              )}
            >
              {plan.featured && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-brand-gold px-4 py-1 text-xs font-bold text-[#050e1a]">
                  {plan.tag}
                </div>
              )}
              {!plan.featured && (
                <span className="mb-3 inline-block self-start rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
                  {plan.tag}
                </span>
              )}
              {plan.featured && <div className="mb-3 h-4" />}
              <div className="flex items-end gap-1">
                <span className="font-heading text-4xl font-semibold text-primary">{plan.price}</span>
                <span className="mb-1 text-sm text-muted-foreground">/meal</span>
              </div>
              <h3 className="mt-1 text-xl font-semibold">{plan.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{plan.desc}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-green" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                size="lg"
                className={cn(
                  "mt-8 w-full rounded-full",
                  plan.featured
                    ? "bg-brand-green text-white hover:bg-brand-green-dark"
                    : "border-primary bg-transparent text-primary hover:bg-primary hover:text-white",
                )}
                variant={plan.featured ? "default" : "outline"}
                render={<Link to="/subscribe" />}
              >
                Subscribe
              </Button>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Exact pricing depends on meal type, volume and location —{" "}
          <Link to="/contact" className="font-semibold text-brand-green hover:underline">
            contact us for a quote.
          </Link>
        </p>
      </Section>

      {/* ── Catering ── */}
      <section id="catering" className="relative overflow-hidden">
        <img src={IMG.catering} alt="Catering spread" loading="lazy" className="h-[560px] w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050e1a]/90 via-[#050e1a]/65 to-[#050e1a]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050e1a]/50 via-transparent to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-6xl px-5">
            <div className="max-w-lg">
              <span className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-gold backdrop-blur-sm">
                Service 02
              </span>
              <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
                On-Demand Event{" "}
                <em className="font-heading not-italic text-brand-gold">Catering.</em>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/65 sm:text-lg">
                From a small get-together to a major conference — tell us the headcount, occasion and date; we match you to a kitchen partner who can deliver.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {CATERING_TYPES.map((t) => (
                  <span key={t.label} className="flex items-center gap-2 rounded-full border border-white/20 bg-white/8 px-4 py-1.5 text-sm font-medium text-white/85 backdrop-blur-sm">
                    <t.icon className="size-3.5" />
                    {t.label}
                  </span>
                ))}
              </div>
              <Button
                size="lg"
                className="mt-8 rounded-full bg-brand-gold px-8 font-semibold text-[#050e1a] hover:-translate-y-0.5 hover:bg-amber-400"
                render={<Link to="/contact" />}
              >
                Request a Catering Quote <ArrowRight className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <Section>
        <div className="mx-auto max-w-xl text-center">
          <Eyebrow>How It Works</Eyebrow>
          <h2 className="text-3xl font-semibold sm:text-4xl">From enquiry to first meal — three steps.</h2>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <div
              key={step.num}
              style={{ transitionDelay: `${i * 100}ms` }}
              className="stagger-card group relative rounded-3xl border border-border bg-card p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-primary/20 hover:shadow-xl"
            >
              <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-primary text-white shadow-md shadow-primary/25 transition-transform group-hover:scale-110">
                <step.icon className="size-5" />
              </div>
              <div className="mb-3 font-heading text-5xl font-semibold text-primary/8 [-webkit-text-stroke:1.5px_rgba(10,77,130,0.15)]">
                {step.num}
              </div>
              <h3 className="text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── CTA ── */}
      <section className="relative overflow-hidden bg-primary py-20 md:py-24">
        <div className="pointer-events-none absolute -top-32 -right-32 size-[400px] rounded-full bg-brand-navy-light/50 blur-[80px]" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 size-[300px] rounded-full bg-brand-green/15 blur-[60px]" />
        <div className="relative mx-auto max-w-2xl px-5 text-center">
          <h2 className="font-heading text-3xl font-semibold text-white sm:text-4xl">
            Not sure which plan fits?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-lg text-white/60">
            Reach out with your institution type and headcount — we'll recommend the right service and subscription tier.
          </p>
          <Button size="lg" className="mt-8 rounded-full bg-brand-green px-9 text-white shadow-lg shadow-brand-green/30 hover:-translate-y-0.5 hover:bg-brand-green-dark" render={<Link to="/contact" />}>
            Contact BiteConnect <ArrowRight className="size-4" />
          </Button>
        </div>
      </section>
    </>
  )
}
