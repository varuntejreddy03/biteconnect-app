import { Link } from "react-router-dom"
import { useEffect, useRef, useState } from "react"
import {
  ShieldCheck, CalendarRange, Sparkles, ArrowRight,
  CheckCircle2, Flame, Truck, Star, ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Section, Eyebrow } from "@/components/shared/Section"
import { useInView } from "@/hooks/use-in-view"

const IMG = {
  hero:      "/website images/main background.png",
  school:    "/website images/Services - 01.png",
  office:    "/website images/Services - 02.png",
  community: "/website images/About page - our mission.png",
  catering:  "/website images/Catering for any occasion.png",
  kitchen:   "/website images/how it works.png",
  tiffin:    "/website images/About page - img1.png",
}

const STATS = [
  { end: 100,  suffix: "%",  prefix: "",     label: "FSSAI-verified kitchens", icon: ShieldCheck,   color: "text-brand-green" },
  { end: 5000, suffix: "+",  prefix: "",     label: "Meals served daily",      icon: Flame,         color: "text-brand-gold"  },
  { end: 132,  suffix: "",   prefix: "Rs.",  label: "Starting per meal",       icon: Sparkles,      color: "text-primary"     },
  { end: 3,    suffix: "+",  prefix: "",     label: "Flexible plans",           icon: CalendarRange, color: "text-primary"     },
]

function CountUp({ end, prefix = "", suffix = "", inView }: { end: number; prefix?: string; suffix?: string; inView: boolean }) {
  const [count, setCount] = useState(0)
  const started = useRef(false)
  useEffect(() => {
    if (!inView || started.current) return
    started.current = true
    const duration = 1800
    const steps = 60
    const increment = end / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= end) { setCount(end); clearInterval(timer) }
      else setCount(Math.floor(current))
    }, duration / steps)
    return () => clearInterval(timer)
  }, [inView, end])
  return <>{prefix}{count.toLocaleString()}{suffix}</>
}

const WHAT_WE_DO = [
  { img: IMG.school,    tag: "Schools",     title: "School Cafeterias",      desc: "Daily meal subscriptions for schools without an in-house canteen — hygienic, nutritious, on time." },
  { img: IMG.office,    tag: "Offices",     title: "Offices & Institutions", desc: "Subscription meal plans that replace the cost and hassle of running an in-house cafeteria." },
  { img: IMG.community, tag: "Communities", title: "Gated Communities",      desc: "Residential complexes get dependable everyday meal access — no kitchen, no overhead." },
]

const HOW_IT_WORKS = [
  { num: "01", title: "Pick a plan",        desc: "Choose monthly, 3-month or 6-month — whatever fits your schedule and budget." },
  { num: "02", title: "We match a kitchen", desc: "We connect you to a verified cloud or home kitchen near your location." },
  { num: "03", title: "Meals arrive daily", desc: "Fresh, hot meals delivered to your school or office every single day." },
]

const WHY_US = [
  { icon: ShieldCheck,   title: "Verified Kitchens",  desc: "Every kitchen is vetted for FSSAI compliance, hygiene and fresh-cooking standards." },
  { icon: CalendarRange, title: "Flexible Plans",      desc: "Monthly, 3-month or 6-month plans that fit any schedule or budget." },
  { icon: Sparkles,      title: "Zero Overhead",       desc: "Full meal service without building infrastructure or managing supply chains." },
  { icon: Truck,         title: "Reliable Delivery",   desc: "Consistent, punctual delivery so your team or students never miss lunch." },
]

const GALLERY = [
  { src: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=85&auto=format&fit=crop", label: "Dal Rice" },
  { src: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=85&auto=format&fit=crop", label: "Thali" },
  { src: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&q=85&auto=format&fit=crop", label: "Tiffin Box" },
  { src: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=600&q=85&auto=format&fit=crop", label: "South Indian" },
  { src: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=85&auto=format&fit=crop", label: "Biryani" },
  { src: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=85&auto=format&fit=crop", label: "Roti Sabzi" },
  { src: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&q=85&auto=format&fit=crop", label: "Curry" },
]

const PLANS = [
  {
    id: "monthly",
    label: "Monthly",
    price: 132,
    per: "meal",
    total: "~Rs. 2,900/mo",
    badge: "",
    features: ["20 meals/month", "Flexible skip days", "Cancel anytime", "Standard support"],
    color: "border-primary/30 bg-primary/4",
    active: "border-primary bg-primary text-white",
  },
  {
    id: "quarterly",
    label: "3 Months",
    price: 118,
    per: "meal",
    total: "~Rs. 7,800 total",
    badge: "Popular",
    features: ["60 meals / quarter", "Flexible skip days", "Priority matching", "Dedicated support"],
    color: "border-brand-green/30 bg-brand-green/4",
    active: "border-brand-green bg-brand-green text-white",
  },
  {
    id: "biannual",
    label: "6 Months",
    price: 105,
    per: "meal",
    total: "~Rs. 13,800 total",
    badge: "Best Value",
    features: ["120 meals / 6 months", "Flexible skip days", "Priority matching", "Dedicated support"],
    color: "border-brand-gold/30 bg-brand-gold/4",
    active: "border-brand-gold bg-brand-gold text-[#050e1a]",
  },
]

function PlanSelector() {
  return (
    <Section id="plans">
      <div className="mx-auto max-w-xl text-center">
        <Eyebrow>Pricing</Eyebrow>
        <h2 className="text-3xl font-semibold sm:text-4xl">Pick the plan that fits.</h2>
        <p className="mt-4 text-muted-foreground">All plans include FSSAI-verified kitchens, daily fresh cooking and reliable delivery.</p>
      </div>

      {/* All 3 plans side by side */}
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {PLANS.map((plan, i) => (
          <div
            key={plan.id}
            style={{ transitionDelay: `${i * 100}ms` }}
            className={`stagger-card relative rounded-3xl border-2 p-7 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
              plan.id === "quarterly" ? "border-brand-green bg-brand-green/5 md:scale-105 md:z-10" : plan.color
            }`}
          >
            {plan.badge && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-gold px-4 py-1 text-xs font-bold text-[#050e1a] shadow-md">
                {plan.badge}
              </span>
            )}
            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">{plan.label}</p>
            <p className="mt-2 font-heading text-4xl font-semibold text-primary">
              Rs.{plan.price}
              <span className="text-base font-normal text-muted-foreground">/{plan.per}</span>
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{plan.total}</p>
            <ul className="mt-6 space-y-3">
              {plan.features.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm">
                  <CheckCircle2 className="size-4 shrink-0 text-brand-green" />
                  {f}
                </li>
              ))}
            </ul>
            <Button
              size="lg"
              className={`mt-8 w-full rounded-full hover:-translate-y-0.5 ${
                plan.id === "quarterly"
                  ? "bg-brand-green text-white hover:bg-brand-green-dark"
                  : "bg-primary text-white hover:bg-brand-navy-light"
              }`}
              render={<Link to="/subscribe" />}
            >
              Get Started <ArrowRight className="size-4" />
            </Button>
          </div>
        ))}
      </div>
    </Section>
  )
}

const TESTIMONIALS = [
  { quote: "BiteConnect solved our school's biggest daily headache. Parents love it, kids love it.", name: "School Administrator", role: "Hyderabad" },
  { quote: "We went from chaotic lunch breaks to a smooth, reliable meal system in one week.", name: "Office Manager", role: "Bengaluru" },
  { quote: "Finally, a meal service that understands what working professionals need. Consistent quality, every single day.", name: "HR Director", role: "Chennai" },
]

function StatsBar() {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <div ref={ref} className="border-b border-border bg-card">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex gap-0 overflow-x-auto scrollbar-none md:grid md:grid-cols-4 md:divide-x md:divide-border">
          {STATS.map(({ end, prefix, suffix, label, icon: Icon, color }) => (
            <div key={label} className="flex min-w-[160px] flex-1 flex-col items-center gap-1 py-7 text-center md:min-w-0">
              <Icon className={`mb-1 size-5 ${color}`} />
              <p className={`font-heading text-2xl font-semibold tabular-nums md:text-3xl ${color}`}>
                <CountUp end={end} prefix={prefix} suffix={suffix} inView={inView} />
              </p>
              <p className="text-xs text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const FAQS = [
  { q: "How does BiteConnect work?",                    a: "We connect schools, offices and communities to verified cloud and home kitchens near them. You subscribe to a plan, we match you with a kitchen, and fresh meals arrive daily." },
  { q: "Are the kitchens FSSAI-certified?",             a: "Yes — every kitchen partner on BiteConnect is verified for FSSAI compliance, hygiene standards and consistent quality before onboarding." },
  { q: "Can I skip meals or pause my subscription?",    a: "Absolutely. All plans allow flexible skip days. Just let us know in advance and we'll adjust your delivery schedule accordingly." },
  { q: "What areas do you currently serve?",            a: "We're currently operating in Hyderabad and expanding to Bengaluru and Chennai. Contact us to check availability in your area." },
  { q: "How do I onboard my kitchen with BiteConnect?", a: "Head to our Partner With Us page, fill in your kitchen details and we'll get in touch within 48 hours to complete the verification process." },
]

function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <Section alt>
      <div className="mx-auto max-w-xl text-center">
        <Eyebrow>FAQ</Eyebrow>
        <h2 className="text-3xl font-semibold sm:text-4xl">Questions? We've got answers.</h2>
      </div>
      <div className="mt-10 mx-auto max-w-2xl space-y-3">
        {FAQS.map((faq, i) => (
          <div key={i} className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-sm font-semibold text-primary transition-colors hover:text-brand-green"
            >
              {faq.q}
              <ChevronRight className={`size-4 shrink-0 text-muted-foreground transition-transform duration-300 ${open === i ? "rotate-90" : ""}`} />
            </button>
            <div
              className="overflow-hidden transition-all duration-300 ease-in-out"
              style={{ maxHeight: open === i ? "200px" : "0px" }}
            >
              <p className="px-6 pb-5 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden md:items-center">
        <img src={IMG.hero} alt="" aria-hidden fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050e1a] via-[#050e1a]/60 to-[#050e1a]/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050e1a]/80 via-[#050e1a]/40 to-transparent" />

        <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-28 md:py-0">
          <div className="max-w-[640px]">
            <div className="animate-fade-in-up mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 backdrop-blur-md">
              <span className="size-1.5 animate-pulse rounded-full bg-brand-green" />
              <span className="text-xs font-semibold uppercase tracking-widest text-white/80">Plug-and-Play Food Service</span>
            </div>

            <h1 className="animate-fade-in-up font-heading text-[2.6rem] font-semibold leading-[1.07] text-white [animation-delay:80ms] sm:text-5xl lg:text-[3.6rem]">
              The cafeteria your<br />
              school{" "}
              <span className="relative inline-block">
                <em className="font-heading not-italic text-brand-gold">never had</em>
                <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 200 8" fill="none" preserveAspectRatio="none">
                  <path d="M2 6 Q100 1 198 6" stroke="#e3a317" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.6" />
                </svg>
              </span>{" "}
              to build.
            </h1>

            <p className="animate-fade-in-up mt-5 max-w-[500px] text-base leading-relaxed text-white/65 [animation-delay:160ms] sm:text-lg">
              BiteConnect connects verified cloud and home kitchens directly to schools, offices and communities — fresh, reliable meals every day.
            </p>

            <div className="animate-fade-in-up mt-8 flex flex-wrap gap-3 [animation-delay:240ms]">
              <Button size="lg" className="group rounded-full bg-brand-green px-7 text-white shadow-lg shadow-brand-green/25 hover:-translate-y-0.5 hover:bg-brand-green-dark" render={<Link to="/subscribe" />}>
                Subscribe Now <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full border-white/25 bg-white/8 px-7 text-white backdrop-blur-sm hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/15" render={<Link to="/services" />}>
                Explore Services
              </Button>
            </div>

            <div className="animate-fade-in-up mt-8 flex flex-wrap gap-2.5 [animation-delay:320ms]">
              {["Freshly cooked daily", "FSSAI-verified", "No kitchen overhead"].map((b) => (
                <span key={b} className="flex items-center gap-1.5 rounded-full bg-white/8 px-3.5 py-1.5 text-xs font-medium text-white/80 backdrop-blur-sm">
                  <CheckCircle2 className="size-3 text-brand-green" /> {b}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 md:flex">
          <span className="text-[10px] font-medium uppercase tracking-widest text-white/40">Scroll</span>
          <div className="h-8 w-px bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </section>

      {/* STATS — animated count-up */}
      <StatsBar />

      {/* TRUSTED BY */}
      <div className="border-b border-border bg-muted/30 py-8">
        <div className="mx-auto max-w-6xl px-5">
          <p className="mb-6 text-center text-xs font-medium uppercase tracking-widest text-muted-foreground">Trusted by leading institutions</p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-60 grayscale">
            {["Delhi Public School", "TechPark Corp", "Sunrise Apartments", "Global Academy", "InfoHub Offices"].map((name) => (
              <div key={name} className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
                  {name.split(" ").map(w => w[0]).join("")}
                </div>
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* WHAT WE DO */}
      <Section>
        <div className="mx-auto max-w-xl text-center section-heading">
          <Eyebrow>What We Do</Eyebrow>
          <h2 className="text-3xl font-semibold sm:text-4xl">One platform. Every mealtime.</h2>
          <p className="mt-4 text-muted-foreground">
            We don't cook — we connect. BiteConnect matches institutions that need reliable food service with kitchens capable of delivering it well.
          </p>
        </div>

        <div className="mt-12 -mx-5 flex gap-5 overflow-x-auto px-5 pb-4 scrollbar-none md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
          {WHAT_WE_DO.map((item, i) => (
            <div key={item.title} style={{ transitionDelay: `${i * 90}ms` }} className="stagger-card group min-w-[82vw] overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/8 sm:min-w-[55vw] md:min-w-0">
              <div className="relative h-52 overflow-hidden">
                <img src={item.img} alt={item.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-primary backdrop-blur-sm">{item.tag}</span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                <Link to="/services" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors hover:text-brand-green">
                  Learn more <ChevronRight className="size-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* HOW IT WORKS */}
      <Section alt>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="fade-in-left">
            <Eyebrow>How It Works</Eyebrow>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Meals on your table in{" "}
              <em className="font-heading not-italic text-brand-green">three steps.</em>
            </h2>
            <div className="mt-10 space-y-0">
              {HOW_IT_WORKS.map((step, i) => (
                <div key={step.num} style={{ transitionDelay: `${i * 100}ms` }} className="stagger-card relative flex gap-5 pb-8 last:pb-0">
                  {i < HOW_IT_WORKS.length - 1 && (
                    <div className="absolute top-12 left-5 h-full w-px bg-gradient-to-b from-primary/30 to-transparent" />
                  )}
                  <div className="relative flex size-10 shrink-0 items-center justify-center rounded-2xl bg-primary text-sm font-bold text-white shadow-md shadow-primary/25">
                    {step.num}
                  </div>
                  <div className="pt-1.5">
                    <h3 className="text-base font-semibold">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button size="lg" className="mt-10 rounded-full bg-primary px-8 hover:-translate-y-0.5 hover:bg-brand-navy-light" render={<Link to="/subscribe" />}>
              Get Started <ArrowRight className="size-4" />
            </Button>
          </div>

          {/* Image — floating cards hidden on mobile to prevent overlap */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none fade-in-right">
            <div className="overflow-hidden rounded-3xl shadow-2xl shadow-primary/12">
              <img src={IMG.kitchen} alt="Fresh kitchen" loading="lazy" className="h-[420px] w-full object-cover md:h-[480px]" />
            </div>
            <div className="absolute -bottom-5 -left-4 hidden overflow-hidden rounded-2xl border border-border bg-card shadow-xl sm:block md:-left-8">
              <img src={IMG.tiffin} alt="Fresh tiffin" loading="lazy" className="h-24 w-36 object-cover" />
              <div className="px-3.5 py-2.5">
                <p className="text-xs font-semibold text-primary">Fresh daily tiffin</p>
                <p className="text-[11px] text-muted-foreground">Delivered by 12 pm</p>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 hidden items-center gap-2.5 rounded-2xl border border-border bg-card px-4 py-3 shadow-xl sm:flex md:-right-6">
              <div className="flex size-9 items-center justify-center rounded-xl bg-brand-gold/10">
                <Star className="size-4 fill-brand-gold text-brand-gold" />
              </div>
              <div>
                <p className="text-sm font-bold text-primary">4.9 / 5</p>
                <p className="text-[11px] text-muted-foreground">Kitchen rating</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* CATERING */}
      <section className="relative overflow-hidden h-[560px] md:h-[600px]">
        <div className="absolute inset-0 -top-20 -bottom-20">
          <img 
            src={IMG.catering} 
            alt="Catering spread" 
            loading="lazy" 
            className="h-[calc(100%+160px)] w-full object-cover object-center sticky top-0" 
            style={{ transform: "translateZ(0)" }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#050e1a]/90 via-[#050e1a]/65 to-[#050e1a]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050e1a]/50 via-transparent to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-6xl px-5">
            <div className="max-w-lg">
              <Eyebrow className="text-brand-gold">Beyond Subscriptions</Eyebrow>
              <h2 className="mt-2 font-heading text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
                Catering for{" "}
                <em className="font-heading not-italic text-brand-gold">any occasion.</em>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/65 sm:text-lg">
                Functions, picnics, conferences, community events — we connect you to the right kitchen for any scale.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {["Functions", "Office Conferences", "Picnics & Outings", "Community Events"].map((t) => (
                  <span key={t} className="rounded-full border border-white/20 bg-white/8 px-4 py-1.5 text-sm font-medium text-white/85 backdrop-blur-sm">{t}</span>
                ))}
              </div>
              <Button size="lg" className="mt-8 rounded-full bg-brand-gold px-8 font-semibold text-[#050e1a] hover:-translate-y-0.5 hover:bg-amber-400" render={<Link to="/services#catering" />}>
                See Catering Options <ArrowRight className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* MEAL GALLERY - Auto-scrolling marquee */}
      <Section tight>
        <div className="mx-auto max-w-xl text-center section-heading">
          <Eyebrow>Fresh Every Day</Eyebrow>
          <h2 className="text-3xl font-semibold sm:text-4xl">What lands on your plate.</h2>
        </div>
        <div className="mt-10 relative overflow-hidden">
          {/* Fade edges */}
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-20 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-20 bg-gradient-to-l from-background to-transparent" />
          
          {/* Scrolling track */}
          <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
            {[...GALLERY, ...GALLERY].map((item, i) => (
              <div key={i} className="group relative shrink-0 w-52 h-64 overflow-hidden rounded-2xl shadow-md cursor-pointer">
                <img
                  src={item.src}
                  alt={item.label}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* WHY US */}
      <Section>
        <div className="mx-auto max-w-xl text-center section-heading">
          <Eyebrow>Why BiteConnect</Eyebrow>
          <h2 className="text-3xl font-semibold sm:text-4xl">Built on trust, not just logistics.</h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((item, i) => (
            <div key={item.title} style={{ transitionDelay: `${i * 80}ms` }} className="stagger-card group rounded-3xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/6">
              <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-primary/8 text-primary ring-1 ring-primary/10 transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:ring-0 group-hover:shadow-md group-hover:shadow-primary/25">
                <item.icon className="size-5" />
              </div>
              <h3 className="text-base font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* PLAN SELECTOR */}
      <PlanSelector />

      {/* TESTIMONIALS */}
      <Section alt>
        <div className="mx-auto max-w-xl text-center section-heading">
          <Eyebrow>What People Say</Eyebrow>
          <h2 className="text-3xl font-semibold sm:text-4xl">Trusted by schools & offices.</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} style={{ transitionDelay: `${i * 100}ms` }} className="stagger-card rounded-3xl border border-border bg-card p-8 shadow-sm">
              <div className="mb-5 flex gap-1">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="size-4 fill-brand-gold text-brand-gold" />
                ))}
              </div>
              <p className="font-heading text-xl italic leading-relaxed text-primary">"{t.quote}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold text-primary">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <FaqAccordion />

      {/* CTA */}
      <section className="relative overflow-hidden bg-primary py-24 md:py-32">
        {/* Animated gradient blobs */}
        <div className="pointer-events-none absolute -top-40 -right-40 size-[500px] rounded-full bg-brand-navy-light/50 blur-[100px] animate-float-slow" />
        <div className="pointer-events-none absolute -bottom-32 -left-32 size-[400px] rounded-full bg-brand-green/20 blur-[80px] animate-float-slow [animation-delay:-3s]" />
        <div className="pointer-events-none absolute top-1/2 left-1/2 size-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-gold/10 blur-[60px] animate-float-slow [animation-delay:-5s]" />
        <div className="relative mx-auto max-w-3xl px-5 text-center">
          <Eyebrow className="text-brand-gold">Get Started Today</Eyebrow>
          <h2 className="mt-2 font-heading text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
            Ready to bring reliable meals to your school or office?
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-white/60 sm:text-lg">
            Tell us about your institution — we'll match you with the right kitchen partner in no time.
          </p>
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button size="lg" className="w-full rounded-full bg-brand-green px-9 text-white shadow-lg shadow-brand-green/30 hover:-translate-y-0.5 hover:bg-brand-green-dark sm:w-auto" render={<Link to="/subscribe" />}>
              Subscribe Now <ArrowRight className="size-4" />
            </Button>
            <Button size="lg" variant="outline" className="w-full rounded-full border-white/30 bg-white/10 px-9 text-white hover:-translate-y-0.5 hover:bg-white/20 sm:w-auto" render={<Link to="/contact" />}>
              Talk to Us
            </Button>
            <Button size="lg" variant="outline" className="w-full rounded-full border-white/30 bg-white/10 px-9 text-white hover:-translate-y-0.5 hover:bg-white/20 sm:w-auto" render={<Link to="/partner-with-us" />}>
              Onboard a Kitchen
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
