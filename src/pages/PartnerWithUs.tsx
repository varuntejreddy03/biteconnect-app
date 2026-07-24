import { useState, type FormEvent } from "react"
import { Users, Sparkles, CheckCircle2, Building2 as Cloud, Home as HomeIcon } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Section, Eyebrow, IconTile } from "@/components/shared/Section"
import { PageHero } from "@/components/shared/PageHero"
import { Field } from "@/components/shared/Field"
import { FormSuccess, FormError } from "@/components/shared/FormStatus"
import { WEB3FORMS_ACCESS_KEY, submitToWeb3Forms } from "@/lib/web3forms"

const BENEFITS = [
  {
    icon: Users,
    title: "Steady Demand",
    desc: "Recurring subscription orders from schools, offices and communities — not one-off, unpredictable footfall.",
  },
  {
    icon: Sparkles,
    title: "New Growth Channel",
    desc: "Reach institutional customers you couldn't access on your own, plus event catering opportunities.",
  },
  {
    icon: CheckCircle2,
    title: "We Handle Discovery",
    desc: "BiteConnect brings the customer relationship and demand — you focus on what you do best: cooking.",
  },
]

const KITCHEN_TYPES = [
  { icon: Cloud, title: "Cloud Kitchens", desc: "Delivery-first kitchens with existing licensing and production capacity." },
  { icon: HomeIcon, title: "Home Kitchens", desc: "FSSAI-registered home-based cooks with capacity for consistent daily orders." },
]

const SERVICE_OPTIONS = ["School Cafeteria", "Office Meals", "Community Subscription", "Event Catering"]

export default function PartnerWithUs() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [error, setError] = useState("")

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("submitting")
    setError("")
    try {
      await submitToWeb3Forms(e.currentTarget)
      setStatus("success")
      e.currentTarget.reset()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.")
      setStatus("error")
    }
  }

  return (
    <>
      <PageHero eyebrow="For Kitchen Partners" title="Cook for a purpose. Grow with BiteConnect.">
        Whether you run a cloud kitchen or a home kitchen, partner with us to
        serve schools, offices and communities on a steady, recurring basis.
      </PageHero>

      <Section tight>
        <div className="grid gap-6 md:grid-cols-3">
          {BENEFITS.map((item, i) => (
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

      <Section alt className="text-center">
        <Eyebrow>Who Can Apply</Eyebrow>
        <h2 className="text-3xl font-semibold sm:text-4xl">Any kitchen ready to cook fresh, daily.</h2>
        <div className="mt-14 grid gap-6 text-left sm:grid-cols-2">
          {KITCHEN_TYPES.map((item, i) => (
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

      <Section>
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 text-center">
            <Eyebrow>Show Your Interest</Eyebrow>
            <h2 className="text-3xl font-semibold sm:text-4xl">Kitchen Partner Onboarding Form</h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              Fill in your kitchen details below. Our team will review and
              reach out to discuss next steps — including verification, site
              visit, and a trial run.
            </p>
          </div>

          {status === "success" && (
            <FormSuccess>
              Thank you! Your partner application has been received — our
              team will reach out shortly.
            </FormSuccess>
          )}
          {status === "error" && <FormError>{error}</FormError>}

          <Card className="border-border p-8 shadow-sm sm:p-10">
            <form onSubmit={handleSubmit}>
              <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
              <input type="hidden" name="subject" value="New Kitchen Partner Application — BiteConnect" />
              <input type="hidden" name="from_name" value="BiteConnect Partner Form" />
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Kitchen / Business Name *" htmlFor="kname">
                  <Input id="kname" name="kitchen_name" required placeholder="e.g. Annapurna Home Kitchen" />
                </Field>
                <Field label="Owner / Contact Person Name *" htmlFor="oname">
                  <Input id="oname" name="owner_name" required placeholder="Your full name" />
                </Field>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Field label="Kitchen Type *" htmlFor="ktype">
                  <Select name="kitchen_type" required>
                    <SelectTrigger id="ktype" className="w-full">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Cloud Kitchen">Cloud Kitchen</SelectItem>
                      <SelectItem value="Home Kitchen">Home Kitchen</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="Kitchen Location *" htmlFor="location">
                  <Input id="location" name="location" required placeholder="Area, city" />
                </Field>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Field label="FSSAI License Number *" htmlFor="fssai">
                  <Input id="fssai" name="fssai_number" required placeholder="14-digit FSSAI number" />
                </Field>
                <Field label="GST Number (if applicable)" htmlFor="gst">
                  <Input id="gst" name="gst_number" placeholder="Optional" />
                </Field>
              </div>

              <Field label="Services You Can Provide *" className="mt-5">
                <div className="flex flex-wrap gap-3">
                  {SERVICE_OPTIONS.map((opt) => (
                    <label
                      key={opt}
                      className="flex cursor-pointer items-center gap-2.5 rounded-xl border-2 border-transparent bg-muted px-3.5 py-2.5 text-sm font-medium transition-colors has-data-checked:border-brand-green has-data-checked:bg-brand-green/10 hover:bg-muted/70"
                    >
                      <Checkbox name="services_offered" value={opt} />
                      {opt}
                    </label>
                  ))}
                </div>
              </Field>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Field label="Daily Meal Capacity *" htmlFor="capacity">
                  <Input id="capacity" name="daily_capacity" type="number" required placeholder="e.g. 500 meals/day" />
                </Field>
                <Field label="Contact Number *" htmlFor="phone">
                  <Input id="phone" name="phone" type="tel" required placeholder="+91 XXXXX XXXXX" />
                </Field>
              </div>

              <Field label="Email Address *" htmlFor="email" className="mt-5">
                <Input id="email" name="email" type="email" required placeholder="you@example.com" />
              </Field>

              <Field label="Additional Details" htmlFor="details" className="mt-5">
                <Textarea
                  id="details"
                  name="additional_details"
                  rows={4}
                  placeholder="Cuisine specialty, years in operation, current clientele, equipment, delivery capability, etc."
                />
              </Field>

              <Button
                type="submit"
                size="lg"
                disabled={status === "submitting"}
                className="mt-7 w-full rounded-full bg-brand-green hover:bg-brand-green-dark"
              >
                {status === "submitting" ? "Submitting…" : "Submit Application"}
              </Button>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Submissions are delivered directly to biteconnect.in@gmail.com via Web3Forms.
              </p>
            </form>
          </Card>
        </div>
      </Section>
    </>
  )
}
