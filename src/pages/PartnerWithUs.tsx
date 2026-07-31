import { useState, type FormEvent } from "react"
import { Users, Sparkles, CheckCircle2, Building2 as Cloud, Home as HomeIcon, ArrowRight, ChefHat } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Section, Eyebrow } from "@/components/shared/Section"
import { Field } from "@/components/shared/Field"
import { sendPartnerEmail } from "@/lib/email"

const IMG = {
  hero:    "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=1400&q=90&auto=format&fit=crop",
  kitchen: "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=900&q=85&auto=format&fit=crop",
}

const BENEFITS = [
  { icon: Users,        title: "Steady Demand",       desc: "Recurring subscription orders from schools, offices and communities — not one-off, unpredictable footfall." },
  { icon: Sparkles,     title: "New Growth Channel",  desc: "Reach institutional customers you couldn't access on your own, plus event catering opportunities." },
  { icon: CheckCircle2, title: "We Handle Discovery", desc: "BiteConnect brings the customer relationship and demand — you focus on what you do best: cooking." },
]

const KITCHEN_TYPES = [
  { icon: Cloud,    title: "Cloud Kitchens", desc: "Delivery-first kitchens with existing licensing and production capacity." },
  { icon: HomeIcon, title: "Home Kitchens",  desc: "FSSAI-registered home-based cooks with capacity for consistent daily orders." },
]

const SERVICE_OPTIONS = ["School Cafeteria", "Office Meals", "Community Subscription", "Event Catering"]

type Fields = {
  kitchen_name: string; owner_name: string; kitchen_type: string
  location: string; fssai_number: string; gst_number: string
  services: string[]; daily_capacity: string; phone: string
  email: string; additional_details: string
}

const EMPTY: Fields = {
  kitchen_name: "", owner_name: "", kitchen_type: "", location: "",
  fssai_number: "", gst_number: "", services: [], daily_capacity: "",
  phone: "", email: "", additional_details: "",
}

export default function PartnerWithUs() {
  const [fields, setFields] = useState<Fields>(EMPTY)
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [error, setError] = useState("")

  function set(k: keyof Fields, v: string) {
    setFields((f) => ({ ...f, [k]: v }))
  }

  function toggleService(opt: string) {
    setFields((f) => ({
      ...f,
      services: f.services.includes(opt) ? f.services.filter((s) => s !== opt) : [...f.services, opt],
    }))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus("submitting")
    setError("")
    try {
      await sendPartnerEmail(fields)
      setStatus("success")
      setFields(EMPTY)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.")
      setStatus("error")
    }
  }

  if (status === "success") {
    return (
      <Section tight>
        <div className="mx-auto flex max-w-md flex-col items-center gap-5 py-16 text-center">
          <div className="flex size-20 items-center justify-center rounded-full bg-brand-green/10 ring-4 ring-brand-green/20">
            <ChefHat className="size-10 text-brand-green" />
          </div>
          <h2 className="text-2xl font-semibold">Application received!</h2>
          <p className="text-muted-foreground">
            Our team will review your kitchen details and reach out shortly to discuss next steps.
          </p>
          <Button className="rounded-full bg-brand-green px-8 hover:bg-brand-green-dark" onClick={() => setStatus("idle")}>
            Submit Another
          </Button>
        </div>
      </Section>
    )
  }

  return (
    <>
      <section className="relative flex min-h-[55vh] items-end overflow-hidden md:items-center">
        <img src={IMG.hero} alt="" aria-hidden loading="eager" className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050e1a] via-[#050e1a]/60 to-[#050e1a]/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050e1a]/80 via-[#050e1a]/40 to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-5 pb-14 pt-24 md:py-0">
          <div className="max-w-xl">
            <span className="animate-fade-in-up mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-brand-gold backdrop-blur-md">
              For Kitchen Partners
            </span>
            <h1 className="animate-fade-in-up font-heading text-4xl font-semibold leading-[1.07] text-white [animation-delay:80ms] sm:text-5xl lg:text-[3.4rem]">
              Cook for a purpose.{" "}
              <em className="font-heading not-italic text-brand-gold">Grow with BiteConnect.</em>
            </h1>
            <p className="animate-fade-in-up mt-5 max-w-lg text-lg text-white/65 [animation-delay:160ms]">
              Whether you run a cloud kitchen or a home kitchen, partner with us to serve schools, offices and communities on a steady, recurring basis.
            </p>
          </div>
        </div>
      </section>

      <Section>
        <div className="mx-auto max-w-xl text-center">
          <Eyebrow>Why Partner With Us</Eyebrow>
          <h2 className="text-3xl font-semibold sm:text-4xl">More orders. Less hustle.</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {BENEFITS.map((item, i) => (
            <div key={item.title} style={{ transitionDelay: `${i * 90}ms` }} className="stagger-card group rounded-3xl border border-border bg-card p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-primary/20 hover:shadow-xl">
              <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-primary/8 text-primary ring-1 ring-primary/10 transition-all group-hover:bg-primary group-hover:text-white group-hover:ring-0">
                <item.icon className="size-5" />
              </div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section alt>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="overflow-hidden rounded-3xl shadow-2xl shadow-primary/10">
            <img src={IMG.kitchen} alt="Kitchen partner" loading="lazy" className="h-[400px] w-full object-cover" />
          </div>
          <div>
            <Eyebrow>Who Can Apply</Eyebrow>
            <h2 className="text-3xl font-semibold sm:text-4xl">Any kitchen ready to cook fresh, daily.</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              We work with both cloud kitchens and home kitchens — as long as you're FSSAI-registered, cook fresh daily, and can handle consistent volume.
            </p>
            <div className="mt-8 space-y-4">
              {KITCHEN_TYPES.map((item, i) => (
                <div key={item.title} style={{ transitionDelay: `${i * 80}ms` }} className="stagger-card flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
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
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-2xl">
          <div className="mb-10 text-center">
            <Eyebrow>Show Your Interest</Eyebrow>
            <h2 className="text-3xl font-semibold sm:text-4xl">Kitchen Partner Onboarding Form</h2>
            <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
              Fill in your kitchen details below. Our team will review and reach out to discuss next steps.
            </p>
          </div>

          {status === "error" && (
            <div className="mb-6 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {error}
            </div>
          )}

          <div className="rounded-3xl border border-border bg-card p-8 shadow-sm sm:p-10">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Kitchen / Business Name *" htmlFor="kname">
                  <Input id="kname" value={fields.kitchen_name} onChange={(e) => set("kitchen_name", e.target.value)} required placeholder="e.g. Annapurna Home Kitchen" />
                </Field>
                <Field label="Owner / Contact Person *" htmlFor="oname">
                  <Input id="oname" value={fields.owner_name} onChange={(e) => set("owner_name", e.target.value)} required placeholder="Your full name" />
                </Field>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Kitchen Type *" htmlFor="ktype">
                  <Select value={fields.kitchen_type} onValueChange={(v) => set("kitchen_type", v ?? "")} required>
                    <SelectTrigger id="ktype" className="w-full"><SelectValue placeholder="Select type" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cloud Kitchen">Cloud Kitchen</SelectItem>
                      <SelectItem value="Home Kitchen">Home Kitchen</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="Kitchen Location *" htmlFor="location">
                  <Input id="location" value={fields.location} onChange={(e) => set("location", e.target.value)} required placeholder="Area, city" />
                </Field>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="FSSAI License Number *" htmlFor="fssai">
                  <Input id="fssai" value={fields.fssai_number} onChange={(e) => set("fssai_number", e.target.value)} required placeholder="14-digit FSSAI number" />
                </Field>
                <Field label="GST Number (if applicable)" htmlFor="gst">
                  <Input id="gst" value={fields.gst_number} onChange={(e) => set("gst_number", e.target.value)} placeholder="Optional" />
                </Field>
              </div>
              <Field label="Services You Can Provide *">
                <div className="flex flex-wrap gap-3">
                  {SERVICE_OPTIONS.map((opt) => (
                    <label key={opt} className="flex cursor-pointer items-center gap-2.5 rounded-xl border-2 border-transparent bg-muted px-3.5 py-2.5 text-sm font-medium transition-colors has-data-checked:border-brand-green has-data-checked:bg-brand-green/10 hover:bg-muted/70">
                      <Checkbox checked={fields.services.includes(opt)} onCheckedChange={() => toggleService(opt)} />
                      {opt}
                    </label>
                  ))}
                </div>
              </Field>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Daily Meal Capacity *" htmlFor="capacity">
                  <Input id="capacity" value={fields.daily_capacity} onChange={(e) => set("daily_capacity", e.target.value)} type="number" required placeholder="e.g. 500" />
                </Field>
                <Field label="Contact Number *" htmlFor="phone">
                  <Input id="phone" value={fields.phone} onChange={(e) => set("phone", e.target.value)} type="tel" required placeholder="+91 XXXXX XXXXX" />
                </Field>
              </div>
              <Field label="Email Address *" htmlFor="email">
                <Input id="email" value={fields.email} onChange={(e) => set("email", e.target.value)} type="email" required placeholder="you@example.com" />
              </Field>
              <Field label="Additional Details" htmlFor="details">
                <Textarea id="details" value={fields.additional_details} onChange={(e) => set("additional_details", e.target.value)} rows={4} placeholder="Cuisine specialty, years in operation, delivery capability, etc." />
              </Field>
              <Button type="submit" size="lg" disabled={status === "submitting"} className="w-full rounded-full bg-brand-green hover:bg-brand-green-dark">
                {status === "submitting" ? "Sending..." : "Submit Application"} <ArrowRight className="size-4" />
              </Button>
            </form>
          </div>
        </div>
      </Section>
    </>
  )
}
