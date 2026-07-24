import { useState, type FormEvent } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Section } from "@/components/shared/Section"
import { PageHero } from "@/components/shared/PageHero"
import { Field } from "@/components/shared/Field"
import { FormSuccess, FormError } from "@/components/shared/FormStatus"
import { WEB3FORMS_ACCESS_KEY, submitToWeb3Forms } from "@/lib/web3forms"
import { QrCode } from "lucide-react"

const PRICE_TIERS = [
  { pill: "Flexible", price: "₹138", plan: "Monthly plan" },
  { pill: "Popular", price: "₹135", plan: "3-month plan", featured: true },
  { pill: "Best Value", price: "₹132", plan: "6-month plan" },
]

export default function Subscribe() {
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
      <PageHero eyebrow="For Parents" title="Subscribe your child to daily lunch.">
        Pick a plan, choose a start date, complete payment, and we'll take it
        from there.
      </PageHero>

      <Section tight>
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 grid gap-5 sm:grid-cols-3">
            {PRICE_TIERS.map((tier, i) => (
              <Card
                key={tier.plan}
                style={{ transitionDelay: `${i * 90}ms` }}
                className={`stagger-card items-center border-border p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                  tier.featured ? "border-brand-gold shadow-md" : ""
                }`}
              >
                <Badge className="bg-accent text-primary hover:bg-accent">{tier.pill}</Badge>
                <div className="font-heading text-2xl font-semibold text-primary">
                  {tier.price}
                  <span className="text-sm font-normal text-muted-foreground">/meal</span>
                </div>
                <p className="text-sm text-muted-foreground">{tier.plan}</p>
              </Card>
            ))}
          </div>

          {status === "success" && (
            <FormSuccess>
              Thank you! Your subscription request has been received — we'll
              confirm on WhatsApp shortly.
            </FormSuccess>
          )}
          {status === "error" && <FormError>{error}</FormError>}

          <Card className="border-border p-8 shadow-sm sm:p-10">
            <form onSubmit={handleSubmit}>
              <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
              <input type="hidden" name="subject" value="New Lunch Subscription — BiteConnect" />
              <input type="hidden" name="from_name" value="BiteConnect Subscription Form" />
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

              <h3 className="text-lg font-semibold">Parent Details</h3>
              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                <Field label="Email *" htmlFor="pemail">
                  <Input id="pemail" name="email" type="email" required placeholder="you@example.com" />
                </Field>
                <Field label="Parent Full Name *" htmlFor="pname">
                  <Input id="pname" name="parent_name" required placeholder="Your full name" />
                </Field>
              </div>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Field label="Phone Number (WhatsApp-enabled) *" htmlFor="phone">
                  <Input id="phone" name="phone" type="tel" required placeholder="+91 XXXXX XXXXX" />
                </Field>
                <Field label="Alternate Contact Number" htmlFor="altphone">
                  <Input id="altphone" name="alternate_phone" type="tel" placeholder="Optional" />
                </Field>
              </div>

              <h3 className="mt-8 text-lg font-semibold">Child Details</h3>
              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                <Field label="Child's Full Name *" htmlFor="cname">
                  <Input id="cname" name="child_name" required placeholder="Child's full name" />
                </Field>
                <Field label="Class / Grade & Section *" htmlFor="grade">
                  <Input id="grade" name="grade_section" required placeholder="e.g. Grade 4 - B" />
                </Field>
              </div>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Field label="School Name & Address *" htmlFor="school">
                  <Input id="school" name="school_address" required placeholder="School name and address" />
                </Field>
                <Field label="Student ID / Roll Number" htmlFor="rollno">
                  <Input id="rollno" name="roll_number" placeholder="If applicable" />
                </Field>
              </div>

              <h3 className="mt-8 text-lg font-semibold">Plan & Schedule</h3>
              <Field label="Lunch Subscription Plan *" className="mt-4">
                <RadioGroup name="plan" required defaultValue="Monthly - Rs.138/meal" className="grid gap-2.5 sm:grid-cols-2">
                  {[
                    { value: "Monthly - Rs.138/meal", label: "Monthly — ₹138/meal" },
                    { value: "3-Month - Rs.135/meal", label: "3-Month — ₹135/meal" },
                    { value: "6-Month - Rs.132/meal", label: "6-Month — ₹132/meal" },
                    { value: "Same-day - Rs.140/meal", label: "Same-day — ₹140/meal" },
                  ].map((opt) => (
                    <label
                      key={opt.value}
                      className="flex cursor-pointer items-center gap-2.5 rounded-xl border-2 border-transparent bg-muted px-3.5 py-2.5 text-sm font-medium transition-colors has-data-checked:border-brand-green has-data-checked:bg-brand-green/10 hover:bg-muted/70"
                    >
                      <RadioGroupItem value={opt.value} />
                      {opt.label}
                    </label>
                  ))}
                </RadioGroup>
              </Field>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Field label="Days Required Per Week *" htmlFor="days">
                  <Select name="days_per_week" required>
                    <SelectTrigger id="days" className="w-full">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5 days">5 days</SelectItem>
                      <SelectItem value="6 days">6 days</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="Start Date *" htmlFor="startdate">
                  <Input id="startdate" name="start_date" type="date" required />
                </Field>
              </div>

              <h3 className="mt-8 text-lg font-semibold">Payment</h3>
              <Card className="mt-4 items-center border-border p-6 text-center shadow-none">
                <p className="text-sm font-semibold text-primary">
                  Scan to pay as per your selected plan
                </p>
                <div className="flex size-40 items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted">
                  <div className="flex flex-col items-center gap-1.5 text-xs text-muted-foreground">
                    <QrCode className="size-6" />
                    Payment QR code
                    <br />
                    goes here
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Replace this block with your UPI QR image before publishing.
                </p>
              </Card>
              <Field label="Payment Confirmation Number (UTR#) *" htmlFor="utr" className="mt-5">
                <Input id="utr" name="utr_number" required placeholder="Enter UTR / transaction reference number" />
              </Field>
              <label className="mt-1 flex items-center gap-2.5 text-sm">
                <Checkbox name="send_copy" value="Yes" />
                Send me a copy of my responses
              </label>

              <Button
                type="submit"
                size="lg"
                disabled={status === "submitting"}
                className="mt-7 w-full rounded-full bg-brand-green hover:bg-brand-green-dark"
              >
                {status === "submitting" ? "Submitting…" : "Submit Subscription"}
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
