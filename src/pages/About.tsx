import { Link } from "react-router-dom"
import { Ear, ChefHat, Clock3, Users2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Section, Eyebrow, IconTile } from "@/components/shared/Section"
import { PageHero } from "@/components/shared/PageHero"
import logoIcon from "@/assets/brand/icon-square.png"

const IDEA_POINTS = [
  {
    icon: Ear,
    title: "Heard from many parents",
    desc: "The lunch gap wasn't one family's problem — it was systemic across schools without canteens.",
  },
  {
    icon: ChefHat,
    title: "No kitchen required",
    desc: "Schools get consistent meals without ever owning or operating a kitchen.",
  },
  {
    icon: Clock3,
    title: "Reliable, every day",
    desc: "A subscription model means meals show up on schedule, term after term.",
  },
  {
    icon: Users2,
    title: "Built for community",
    desc: "Extended naturally to offices, institutions and residential communities.",
  },
]

export default function About() {
  return (
    <>
      <PageHero eyebrow="Our Story" title="It started with one missed lunchbox.">
        BiteConnect wasn't planned in a boardroom. It came from a mother who
        couldn't be in two places at once.
      </PageHero>

      <Section tight>
        <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="flex items-center justify-center rounded-3xl border border-border bg-gradient-to-br from-white to-muted p-10 shadow-lg">
            <img src={logoIcon} alt="" aria-hidden className="w-full max-w-[220px]" />
          </div>
          <div>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              A working mother, doing her best against the odds.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Our founder, a working mother, always made it a point to prepare
              her child's lunch herself. But between back-to-back office
              meetings and days she wasn't keeping well, it grew harder to
              keep up — even when she pushed through and tried her hardest.
              And her school had no canteen to fall back on.
            </p>
            <blockquote className="my-6 border-l-4 border-brand-gold pl-5 font-heading text-xl italic text-primary">
              "If the school just had a canteen, this wouldn't even be a
              struggle."
            </blockquote>
            <p className="text-muted-foreground">
              That thought stayed with her — and conversations with other
              working mothers confirmed it wasn't just her story. The same gap
              kept surfacing: schools with no in-house canteen, and no easy
              way to fix that.
            </p>
          </div>
        </div>
      </Section>

      <Section alt>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              The idea: a cafeteria that plugs in, not one you build.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Setting up an in-house canteen is expensive and operationally
              heavy for most schools — kitchen infrastructure, staff,
              compliance, daily sourcing. Most schools simply can't justify
              it, even when the need is obvious.
            </p>
            <p className="mt-4 text-muted-foreground">
              So the question became: what if a school didn't have to build a
              kitchen at all? What if meals could be sourced from kitchens
              that already exist — cloud kitchens, home kitchens — and
              delivered as a dependable daily subscription instead?
            </p>
            <p className="mt-4 text-muted-foreground">
              That's the idea BiteConnect is built on: a{" "}
              <strong className="text-primary">plug-and-play cafeteria</strong>,
              ready to switch on for any school, office or community that
              doesn't have — or doesn't want to run — its own kitchen.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {IDEA_POINTS.map((item, i) => (
              <Card
                key={item.title}
                style={{ transitionDelay: `${i * 90}ms` }}
                className="stagger-card border-border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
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
      </Section>

      <Section className="text-center">
        <Eyebrow>Our Mission</Eyebrow>
        <h2 className="mx-auto max-w-3xl text-3xl font-semibold sm:text-4xl">
          No child should go without lunch because a school couldn't run a
          kitchen.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          We're building the layer that makes reliable, hygienic,
          freshly-cooked food accessible to every school, office and community
          — by connecting them to kitchens that are ready to serve, not asking
          them to build one.
        </p>
        <Button size="lg" className="mt-7 rounded-full bg-primary px-7 hover:bg-brand-navy-light" render={<Link to="/services" />}>
          See How It Works
        </Button>
      </Section>
    </>
  )
}
