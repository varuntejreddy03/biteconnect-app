import { Link } from "react-router-dom"
import {
  GraduationCap,
  Building2,
  Users,
  PartyPopper,
  TentTree,
  Presentation,
  Users2,
  MessageSquareText,
  Handshake,
  Truck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Section, Eyebrow, IconTile } from "@/components/shared/Section"
import { PageHero } from "@/components/shared/PageHero"
import { cn } from "@/lib/utils"

const SUB_TARGETS = [
  {
    icon: GraduationCap,
    title: "Schools",
    desc: "Daily student & staff meals for schools without a canteen.",
    wide: false,
  },
  {
    icon: Building2,
    title: "Offices / Institutions",
    desc: "Lunch programs that replace an in-house cafeteria setup.",
    wide: false,
  },
  {
    icon: Users,
    title: "Communities",
    desc: "Everyday meal access for gated communities and residential complexes.",
    wide: true,
  },
]

const PLANS = [
  {
    pill: "Flexible",
    title: "Monthly",
    desc: "Best for trial periods or short-term needs.",
    features: ["Billed every 30 days", "Daily fresh meal delivery", "Change or pause anytime", "Standard support"],
    featured: false,
  },
  {
    pill: "Most Popular",
    title: "3 Months",
    desc: "Ideal for a school term or a quarter.",
    features: ["Billed quarterly, better value", "Daily fresh meal delivery", "Menu rotation planning", "Priority support"],
    featured: true,
  },
  {
    pill: "Best Value",
    title: "6 Months",
    desc: "For schools, offices and communities planning long-term.",
    features: ["Billed half-yearly, lowest per-meal cost", "Daily fresh meal delivery", "Dedicated relationship manager", "Priority support"],
    featured: false,
  },
]

const CATERING_TYPES = [
  { icon: PartyPopper, label: "Functions & Get-togethers" },
  { icon: TentTree, label: "Picnics & Outings" },
  { icon: Presentation, label: "Office Conferences" },
  { icon: Users2, label: "Community Events" },
]

const STEPS = [
  { num: "01", title: "Share Your Requirement", desc: "Tell us your headcount, meal type, location and duration — subscription or one-time event.", icon: MessageSquareText },
  { num: "02", title: "We Match a Kitchen", desc: "We connect you with a verified kitchen partner suited to your volume, cuisine and budget.", icon: Handshake },
  { num: "03", title: "Meals Get Delivered", desc: "Fresh meals arrive on schedule — daily for subscriptions, on-time for events.", icon: Truck },
]

export default function Services() {
  return (
    <>
      <PageHero eyebrow="What We Offer" title="Two ways BiteConnect feeds your people.">
        A daily subscription cafeteria for ongoing needs, and on-demand
        catering for one-off occasions — both powered by the same network of
        verified kitchens.
      </PageHero>

      {/* SUBSCRIPTION SERVICE */}
      <Section id="subscription" tight>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Badge className="bg-accent text-primary hover:bg-accent">Service 01</Badge>
            <h2 className="mt-3.5 text-3xl font-semibold sm:text-4xl">
              Subscription Plug-and-Play Cafeteria
            </h2>
            <p className="mt-4 text-muted-foreground">
              A recurring daily meal service for institutions that don't have
              — or don't want to run — an in-house kitchen. We match you with
              a vetted kitchen partner and manage the subscription
              end-to-end.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {SUB_TARGETS.map((item, i) => (
              <Card
                key={item.title}
                style={{ transitionDelay: `${i * 90}ms` }}
                className={cn(
                  "stagger-card border-border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl",
                  item.wide && "col-span-2",
                )}
              >
                <IconTile className="mb-3.5 size-11">
                  <item.icon className="size-5" />
                </IconTile>
                <h3 className="text-base font-semibold">{item.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-20 max-w-2xl text-center">
          <h3 className="text-2xl font-semibold">Choose a subscription that fits your term</h3>
          <p className="mt-2 text-muted-foreground">
            All plans include daily hygiene-checked meals from a verified
            kitchen partner, standard delivery, and dedicated support.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PLANS.map((plan, i) => (
            <Card
              key={plan.title}
              style={{ transitionDelay: `${i * 90}ms` }}
              className={cn(
                "stagger-card border-border p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl",
                plan.featured && "scale-105 border-brand-gold shadow-lg ring-brand-gold/40 hover:scale-[1.07]",
              )}
            >
              <Badge className="bg-accent text-primary hover:bg-accent">{plan.pill}</Badge>
              <div className="font-heading text-3xl font-semibold text-primary">{plan.title}</div>
              <p className="text-sm text-muted-foreground">{plan.desc}</p>
              <ul className="w-full space-y-0 text-left">
                {plan.features.map((f, i) => (
                  <li
                    key={f}
                    className={cn(
                      "py-2 text-sm text-muted-foreground",
                      i !== plan.features.length - 1 && "border-b border-dashed border-border",
                    )}
                  >
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                className={cn(
                  "w-full rounded-full",
                  plan.featured
                    ? "bg-brand-green hover:bg-brand-green-dark"
                    : "border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground",
                )}
                variant={plan.featured ? "default" : "outline"}
                render={<Link to="/subscribe" />}
              >
                Subscribe
              </Button>
            </Card>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Exact pricing depends on meal type, volume and location — share your
          requirement on the{" "}
          <Link to="/contact" className="font-semibold text-brand-green">
            Contact page
          </Link>{" "}
          for a quote.
        </p>
      </Section>

      {/* CATERING */}
      <Section alt id="catering">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 grid grid-cols-2 gap-5 lg:order-1">
            {CATERING_TYPES.map((item, i) => (
              <Card
                key={item.label}
                style={{ transitionDelay: `${i * 90}ms` }}
                className="stagger-card border-border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <IconTile className="mb-3.5 size-11">
                  <item.icon className="size-5" />
                </IconTile>
                <h3 className="text-base font-semibold">{item.label}</h3>
              </Card>
            ))}
          </div>
          <div className="order-1 lg:order-2">
            <Badge className="bg-accent text-primary hover:bg-accent">Service 02</Badge>
            <h2 className="mt-3.5 text-3xl font-semibold sm:text-4xl">On-Demand Event Catering</h2>
            <p className="mt-4 text-muted-foreground">
              Beyond daily subscriptions, BiteConnect arranges plug-and-play
              catering for one-off occasions — from a small get-together to a
              major celebration or corporate conference. Tell us the
              headcount, occasion and date; we match you to a kitchen partner
              who can deliver.
            </p>
            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-muted-foreground">
              <li>Minor functions &amp; family celebrations</li>
              <li>Picnics and outdoor group events</li>
              <li>Office conferences &amp; corporate offsites</li>
              <li>Community and society events</li>
            </ul>
            <Button size="lg" className="mt-6 rounded-full bg-primary px-7 hover:bg-brand-navy-light" render={<Link to="/contact" />}>
              Request a Catering Quote
            </Button>
          </div>
        </div>
      </Section>

      {/* HOW IT WORKS */}
      <Section className="text-center">
        <Eyebrow>How It Works</Eyebrow>
        <h2 className="text-3xl font-semibold sm:text-4xl">
          From enquiry to first meal — three steps.
        </h2>
        <div className="mt-14 grid gap-10 text-left md:grid-cols-3">
          {STEPS.map((step, i) => (
            <div key={step.num} style={{ transitionDelay: `${i * 100}ms` }} className="stagger-card">
              <div className="mb-2 font-heading text-4xl font-semibold text-brand-gold/25 [-webkit-text-stroke:1.5px_var(--brand-gold)]">
                {step.num}
              </div>
              <h3 className="text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-muted-foreground">{step.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section alt className="text-center">
        <h2 className="text-3xl font-semibold sm:text-4xl">Not sure which plan fits?</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
          Reach out with your institution type and headcount — we'll
          recommend the right service and subscription tier.
        </p>
        <Button size="lg" className="mt-6 rounded-full bg-brand-green px-7 hover:bg-brand-green-dark" render={<Link to="/contact" />}>
          Contact BiteConnect
        </Button>
      </Section>
    </>
  )
}
