import { useState, type FormEvent } from "react"
import { Link } from "react-router-dom"
import { Mail, Phone, MapPin, Clock3, ArrowRight, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Section, Eyebrow } from "@/components/shared/Section"
import { Field } from "@/components/shared/Field"
import { sendEnquiryEmail } from "@/lib/email"

const CONTACT_INFO = [
  { icon: Mail,   title: "Email",            value: "biteconnect.in@gmail.com", href: "mailto:biteconnect.in@gmail.com", highlight: true },
  { icon: Phone,  title: "Phone / WhatsApp", value: "+91 91009 52534",           href: "tel:+919100952534" },
  { icon: MapPin, title: "Location",         value: "Kondapur, Hyderabad, Telangana" },
  { icon: Clock3, title: "Response Time",    value: "Within 1-2 business days" },
]

const INTEREST_OPTIONS = [
  "School Cafeteria Subscription",
  "Office / Institution Subscription",
  "Community Subscription",
  "Event Catering",
  "General Enquiry",
]

type Fields = {
  name: string; email: string; phone: string
  organization: string; interest: string; message: string
}

const EMPTY: Fields = { name: "", email: "", phone: "", organization: "", interest: "", message: "" }

export default function Contact() {
  const [fields, setFields] = useState<Fields>(EMPTY)
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [error, setError] = useState("")

  function set(k: keyof Fields, v: string) {
    setFields((f) => ({ ...f, [k]: v }))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus("submitting")
    setError("")
    try {
      await sendEnquiryEmail(fields)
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
            <CheckCircle2 className="size-10 text-brand-green" />
          </div>
          <h2 className="text-2xl font-semibold">Message sent!</h2>
          <p className="text-muted-foreground">
            Thanks for reaching out. We will get back to you within 1-2 business days.
          </p>
          <Button className="rounded-full bg-brand-green px-8 hover:bg-brand-green-dark" onClick={() => setStatus("idle")}>
            Send Another
          </Button>
        </div>
      </Section>
    )
  }

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-20 md:pt-28">
        <div className="pointer-events-none absolute -top-32 -right-32 size-[500px] rounded-full bg-primary/5 blur-[80px]" />
        <div className="relative mx-auto max-w-3xl px-5 text-center">
          <Eyebrow className="animate-fade-in-up">Get In Touch</Eyebrow>
          <h1 className="animate-fade-in-up mt-2 font-heading text-4xl font-semibold leading-[1.08] [animation-delay:80ms] sm:text-5xl">
            Let's set up your{" "}
            <em className="font-heading not-italic text-brand-green">meal service.</em>
          </h1>
          <p className="animate-fade-in-up mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground [animation-delay:160ms]">
            Whether it's a school subscription or a one-time event, send us your requirement and we'll get back within 1-2 business days.
          </p>
        </div>
      </section>

      <Section tight>
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">

          <div className="space-y-4">
            {CONTACT_INFO.map((row) => (
              <div key={row.title} className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/8 text-primary">
                  <row.icon className="size-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{row.title}</p>
                  {row.href ? (
                    <a href={row.href} className={`mt-0.5 text-sm font-medium transition-colors hover:text-brand-green ${row.highlight ? "text-brand-green" : "text-foreground"}`}>
                      {row.value}
                    </a>
                  ) : (
                    <p className="mt-0.5 text-sm text-foreground">{row.value}</p>
                  )}
                </div>
              </div>
            ))}
            <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6">
              <p className="text-sm font-semibold text-primary">Looking to onboard a kitchen?</p>
              <p className="mt-1.5 text-sm text-muted-foreground">Kitchen partners should use our dedicated partner form.</p>
              <Button size="sm" variant="outline" className="mt-4 rounded-full border-primary text-primary hover:bg-primary hover:text-white" render={<Link to="/partner-with-us" />}>
                Go to Partner Form <ArrowRight className="size-3.5" />
              </Button>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-8 shadow-sm sm:p-10">
            <h3 className="text-lg font-semibold">Send us a message</h3>
            <p className="mt-1 text-sm text-muted-foreground">We'll respond within 1-2 business days.</p>

            {status === "error" && (
              <div className="mt-4 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full Name *" htmlFor="name">
                  <Input id="name" value={fields.name} onChange={(e) => set("name", e.target.value)} required placeholder="Your name" />
                </Field>
                <Field label="Email *" htmlFor="email">
                  <Input id="email" value={fields.email} onChange={(e) => set("email", e.target.value)} type="email" required placeholder="you@example.com" />
                </Field>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Phone Number *" htmlFor="phone">
                  <Input id="phone" value={fields.phone} onChange={(e) => set("phone", e.target.value)} type="tel" required placeholder="+91 XXXXX XXXXX" />
                </Field>
                <Field label="Institution / Organization" htmlFor="org">
                  <Input id="org" value={fields.organization} onChange={(e) => set("organization", e.target.value)} placeholder="School / Office / Community" />
                </Field>
              </div>
              <Field label="I'm interested in *" htmlFor="interest">
                <Select value={fields.interest} onValueChange={(v) => set("interest", v ?? "")} required>
                  <SelectTrigger id="interest" className="w-full">
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                  <SelectContent>
                    {INTEREST_OPTIONS.map((opt) => (
                      <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Message *" htmlFor="message">
                <Textarea id="message" value={fields.message} onChange={(e) => set("message", e.target.value)} rows={5} required placeholder="Tell us about your requirement — headcount, location, timeline..." />
              </Field>
              <Button type="submit" size="lg" disabled={status === "submitting"} className="w-full rounded-full bg-brand-green hover:bg-brand-green-dark">
                {status === "submitting" ? "Sending..." : "Send Message"}
              </Button>
              <p className="text-center text-xs text-muted-foreground">
                Or email us at{" "}
                <a href="mailto:biteconnect.in@gmail.com" className="font-semibold text-brand-green hover:underline">
                  biteconnect.in@gmail.com
                </a>
              </p>
            </form>
          </div>
        </div>
      </Section>
    </>
  )
}
