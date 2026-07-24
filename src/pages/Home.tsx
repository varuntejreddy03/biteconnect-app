import { Link } from "react-router-dom"
import {
  CheckCircle2,
  ShieldCheck,
  CalendarRange,
  Building2,
  Users,
  GraduationCap,
  PartyPopper,
  TentTree,
  Presentation,
  Users2,
  Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Section, Eyebrow, IconTile } from "@/components/shared/Section"
import logoIcon from "@/assets/brand/icon-square.png"

const WHAT_WE_DO = [
  {
    icon: GraduationCap,
    title: "School Cafeterias",
    desc: "A daily meal subscription for schools without an in-house canteen — hygienic, nutritious, on time.",
  },
  {
    icon: Building2,
    title: "Offices & Institutions",
    desc: "Subscription meal plans that replace the cost and hassle of running an in-house cafeteria.",
  },
  {
    icon: Users,
    title: "Communities",
    desc: "Gated communities and residential complexes get dependable everyday meal access on tap.",
  },
]

const CATERING_TYPES = [
  { icon: PartyPopper, label: "Functions & Get-togethers" },
  { icon: TentTree, label: "Picnics & Outings" },
  { icon: Presentation, label: "Office Conferences" },
  { icon: Users2, label: "Community Events" },
]

const WHY_US = [
  {
    num: "01",
    icon: ShieldCheck,
    title: "Verified Kitchen Network",
    desc: "Every partner kitchen — cloud or home — is vetted for FSSAI compliance, hygiene and fresh-cooking practice.",
  },
  {
    num: "02",
    icon: CalendarRange,
    title: "Flexible Subscriptions",
    desc: "Monthly, 3-month or 6-month plans that fit a school term, a project cycle, or a community's needs.",
  },
  {
    num: "03",
    icon: Sparkles,
    title: "Zero Kitchen Overhead",
    desc: "Institutions get a full meal service without building infrastructure, hiring cooks, or managing supply chains.",
  },
]

const BADGES = ["Freshly cooked, daily", "FSSAI-verified kitchens", "Flexible subscriptions"]

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="overflow-hidden pt-14 pb-20 md:pt-20 md:pb-24">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Eyebrow className="animate-fade-in-up">Plug-and-Play Food Service</Eyebrow>
            <h1 className="animate-fade-in-up text-4xl leading-[1.08] font-semibold [animation-delay:80ms] sm:text-5xl lg:text-[3.4rem]">
              The cafeteria your school never had to build.
            </h1>
            <p className="animate-fade-in-up mt-5 max-w-xl text-lg text-muted-foreground [animation-delay:160ms]">
              BiteConnect connects verified cloud and home kitchens directly to
              schools, offices, institutions and communities — so you get
              fresh, reliable meals every day, without owning a single kitchen.
            </p>
            <div className="animate-fade-in-up mt-7 flex flex-wrap gap-3.5 [animation-delay:240ms]">
              <Button size="lg" className="rounded-full bg-primary px-7 hover:bg-brand-navy-light hover:-translate-y-0.5" render={<Link to="/services" />}>
                Explore Services
              </Button>
              <Button size="lg" variant="outline" className="rounded-full border-primary px-7 text-primary hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground" render={<Link to="/contact" />}>
                Talk to Us
              </Button>
            </div>
            <div className="animate-fade-in-up mt-7 flex flex-wrap gap-3 [animation-delay:320ms]">
              {BADGES.map((b) => (
                <span
                  key={b}
                  className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-primary shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <CheckCircle2 className="size-4 text-brand-green" />
                  {b}
                </span>
              ))}
            </div>
          </div>

          <div className="animate-fade-in relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-white via-white to-muted p-10 shadow-[0_1px_2px_rgba(15,61,115,0.05),0_20px_45px_-15px_rgba(15,61,115,0.22)] [animation-delay:120ms]">
            <div className="animate-float-slow absolute -top-16 -right-16 size-48 rounded-full bg-brand-green/10 blur-2xl" />
            <div className="animate-float-slow absolute -bottom-14 -left-14 size-44 rounded-full bg-primary/10 blur-2xl [animation-delay:1.5s]" />
            <img
              src={logoIcon}
              alt=""
              aria-hidden
              className="relative mx-auto w-full max-w-[280px] drop-shadow-sm"
            />
            <div className="relative mt-7 grid grid-cols-2 gap-4">
              <div className="flex flex-col items-center gap-1 rounded-2xl border border-border bg-card px-4 py-4 text-center shadow-sm transition-transform hover:-translate-y-1">
                <CalendarRange className="mb-1 size-5 text-primary" />
                <p className="font-heading text-2xl font-semibold text-primary">Daily</p>
                <p className="text-xs text-muted-foreground">Fresh delivery</p>
              </div>
              <div className="flex flex-col items-center gap-1 rounded-2xl border border-border bg-card px-4 py-4 text-center shadow-sm transition-transform hover:-translate-y-1">
                <ShieldCheck className="mb-1 size-5 text-brand-green" />
                <p className="font-heading text-2xl font-semibold text-brand-green">100%</p>
                <p className="text-xs text-muted-foreground">Verified kitchens</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>What We Do</Eyebrow>
          <h2 className="text-3xl font-semibold sm:text-4xl">One platform. Every mealtime.</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We're an aggregator — we don't cook, we connect. BiteConnect matches
            institutions that need reliable food service with kitchens capable
            of delivering it well.
          </p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {WHAT_WE_DO.map((item, i) => (
            <Card
              key={item.title}
              style={{ transitionDelay: `${i * 90}ms` }}
              className="stagger-card border-border p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
            >
              <IconTile>
                <item.icon />
              </IconTile>
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-muted-foreground">{item.desc}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* CATERING STRIP */}
      <Section alt>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Beyond Subscriptions</Eyebrow>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Plug-and-play catering for any occasion.
            </h2>
            <p className="mt-4 text-muted-foreground">
              From a small get-together to a full-scale conference, BiteConnect
              also arranges on-demand catering — connecting you to the right
              kitchen for functions, picnics, celebrations and corporate
              events.
            </p>
            <Button size="lg" className="mt-6 rounded-full bg-primary px-7 hover:-translate-y-0.5 hover:bg-brand-navy-light" render={<Link to="/services#catering" />}>
              See Catering Options
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {CATERING_TYPES.map((item, i) => (
              <Card
                key={item.label}
                style={{ transitionDelay: `${i * 90}ms` }}
                className="stagger-card items-start gap-0 border-border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <IconTile className="mb-3.5 size-11">
                  <item.icon className="size-5" />
                </IconTile>
                <h3 className="text-base font-semibold">{item.label}</h3>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* WHY US */}
      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Why BiteConnect</Eyebrow>
          <h2 className="text-3xl font-semibold sm:text-4xl">Built on trust, not just logistics.</h2>
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {WHY_US.map((step, i) => (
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

      {/* CTA */}
      <Section alt className="text-center">
        <h2 className="mx-auto max-w-2xl text-3xl font-semibold sm:text-4xl">
          Ready to bring reliable meals to your school or office?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
          Tell us about your institution and meal requirements — we'll match
          you with the right kitchen partner.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3.5">
          <Button size="lg" className="rounded-full bg-brand-green px-7 hover:-translate-y-0.5 hover:bg-brand-green-dark" render={<Link to="/subscribe" />}>
            Subscribe Your Child
          </Button>
          <Button size="lg" variant="outline" className="rounded-full border-primary px-7 text-primary hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground" render={<Link to="/contact" />}>
            Talk to Us
          </Button>
          <Button size="lg" variant="outline" className="rounded-full border-primary px-7 text-primary hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground" render={<Link to="/partner-with-us" />}>
            Onboard a Kitchen
          </Button>
        </div>
      </Section>
    </>
  )
}
