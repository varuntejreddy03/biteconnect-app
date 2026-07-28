import { Link } from "react-router-dom"
import { Ear, ChefHat, Clock3, Users2, ArrowRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Section, Eyebrow } from "@/components/shared/Section"
import logoIcon from "@/assets/brand/icon-square.png"

const IMG = {
  story:   "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1000&q=85&auto=format&fit=crop",
  mission: "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=1000&q=85&auto=format&fit=crop",
}

const IDEA_POINTS = [
  { icon: Ear,       title: "A shared struggle",     desc: "The lunch gap wasn't one family's problem — it was systemic across schools without canteens." },
  { icon: ChefHat,   title: "No kitchen required",   desc: "Schools get consistent meals without ever owning or operating a kitchen." },
  { icon: Clock3,    title: "Reliable, every day",   desc: "A subscription model means meals show up on schedule, term after term." },
  { icon: Users2,    title: "Built for community",   desc: "Extended naturally to offices, institutions and residential communities." },
]

export default function About() {
  return (
    <>
      {/* ── Page Hero ── */}
      <section className="relative overflow-hidden pb-16 pt-20 md:pt-28">
        <div className="pointer-events-none absolute -top-32 -right-32 size-[500px] rounded-full bg-primary/5 blur-[80px]" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 size-[300px] rounded-full bg-brand-green/6 blur-[60px]" />
        <div className="relative mx-auto max-w-3xl px-5 text-center">
          <Eyebrow className="animate-fade-in-up">Our Story</Eyebrow>
          <h1 className="animate-fade-in-up mt-2 font-heading text-4xl font-semibold leading-[1.08] [animation-delay:80ms] sm:text-5xl lg:text-[3.2rem]">
            It started with one{" "}
            <em className="font-heading not-italic text-brand-green">missed lunchbox.</em>
          </h1>
          <p className="animate-fade-in-up mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground [animation-delay:160ms]">
            BiteConnect wasn't planned in a boardroom. It came from a mother who couldn't be in two places at once.
          </p>
        </div>
      </section>

      {/* ── Founder Story ── */}
      <Section tight>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-2xl shadow-primary/10">
              <img src={IMG.story} alt="Kitchen preparation" className="h-[420px] w-full object-cover md:h-[500px]" />
            </div>
            {/* Floating logo card */}
            <div className="absolute -bottom-5 -right-4 flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 shadow-xl md:-right-8">
              <img src={logoIcon} alt="BiteConnect" className="size-10" />
              <div>
                <p className="text-sm font-bold text-primary">BiteConnect</p>
                <p className="text-xs text-muted-foreground">Plug-and-play cafeteria</p>
              </div>
            </div>
          </div>

          <div>
            <Eyebrow>The Beginning</Eyebrow>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              A working mother, doing her best against the odds.
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Our founder always made it a point to prepare her child's lunch herself. But between back-to-back office meetings and days she wasn't keeping well, it grew harder to keep up — even when she pushed through and tried her hardest. And her school had no canteen to fall back on.
            </p>

            <div className="my-7 flex gap-4 rounded-2xl border-l-4 border-brand-gold bg-brand-gold/5 p-5">
              <Quote className="mt-0.5 size-5 shrink-0 text-brand-gold" />
              <p className="font-heading text-lg italic leading-relaxed text-primary">
                "If the school just had a canteen, this wouldn't even be a struggle."
              </p>
            </div>

            <p className="leading-relaxed text-muted-foreground">
              That thought stayed with her — and conversations with other working mothers confirmed it wasn't just her story. The same gap kept surfacing: schools with no in-house canteen, and no easy way to fix that.
            </p>
          </div>
        </div>
      </Section>

      {/* ── The Idea ── */}
      <Section alt>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Eyebrow>The Idea</Eyebrow>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              A cafeteria that plugs in, not one you build.
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Setting up an in-house canteen is expensive and operationally heavy for most schools — kitchen infrastructure, staff, compliance, daily sourcing. Most schools simply can't justify it, even when the need is obvious.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              So the question became: what if a school didn't have to build a kitchen at all? What if meals could be sourced from kitchens that already exist — cloud kitchens, home kitchens — and delivered as a dependable daily subscription?
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              That's the idea BiteConnect is built on: a{" "}
              <strong className="text-primary">plug-and-play cafeteria</strong>, ready to switch on for any school, office or community that doesn't have — or doesn't want to run — its own kitchen.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {IDEA_POINTS.map((item, i) => (
              <div
                key={item.title}
                style={{ transitionDelay: `${i * 80}ms` }}
                className="stagger-card group rounded-3xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-primary/20 hover:shadow-xl"
              >
                <div className="mb-4 flex size-11 items-center justify-center rounded-2xl bg-primary/8 text-primary ring-1 ring-primary/10 transition-all group-hover:bg-primary group-hover:text-white group-hover:ring-0">
                  <item.icon className="size-5" />
                </div>
                <h3 className="text-sm font-semibold">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Mission ── */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="order-2 lg:order-1">
            <Eyebrow>Our Mission</Eyebrow>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              No child should go without lunch because a school couldn't run a kitchen.
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              We're building the layer that makes reliable, hygienic, freshly-cooked food accessible to every school, office and community — by connecting them to kitchens that are ready to serve, not asking them to build one.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" className="rounded-full bg-primary px-8 hover:-translate-y-0.5 hover:bg-brand-navy-light" render={<Link to="/services" />}>
                See How It Works <ArrowRight className="size-4" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full border-primary px-8 text-primary hover:-translate-y-0.5 hover:bg-primary hover:text-white" render={<Link to="/contact" />}>
                Talk to Us
              </Button>
            </div>
          </div>

          <div className="order-1 overflow-hidden rounded-3xl shadow-2xl shadow-primary/10 lg:order-2">
            <img src={IMG.mission} alt="School meal service" className="h-[400px] w-full object-cover" />
          </div>
        </div>
      </Section>
    </>
  )
}
