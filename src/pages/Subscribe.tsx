import { useState, type FormEvent } from "react"
import { Card } from "@/components/ui/card"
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
import { Field } from "@/components/shared/Field"
import { FormSuccess, FormError } from "@/components/shared/FormStatus"
import { WEB3FORMS_ACCESS_KEY, submitToWeb3Forms } from "@/lib/web3forms"
import { QrCode, User, GraduationCap, CalendarCheck, CreditCard, CheckCircle2, ChevronRight, ChevronLeft } from "lucide-react"

const PLANS = [
  { value: "Monthly - Rs.138/meal",   label: "Monthly",  price: "₹138", sub: "per meal · billed monthly",  tag: "Flexible" },
  { value: "3-Month - Rs.135/meal",   label: "3-Month",  price: "₹135", sub: "per meal · billed quarterly", tag: "Popular",    featured: true },
  { value: "6-Month - Rs.132/meal",   label: "6-Month",  price: "₹132", sub: "per meal · billed bi-annually",tag: "Best Value" },
  { value: "Same-day - Rs.140/meal",  label: "Same-day", price: "₹140", sub: "per meal · no commitment",    tag: "On-demand" },
]

const STEPS = [
  { id: 1, label: "Your Details",    icon: User },
  { id: 2, label: "Student Info",    icon: GraduationCap },
  { id: 3, label: "Plan & Schedule", icon: CalendarCheck },
  { id: 4, label: "Payment",         icon: CreditCard },
]

type FormData = {
  email: string; parent_name: string; phone: string; alternate_phone: string
  child_name: string; grade_section: string; school_address: string; roll_number: string
  plan: string; days_per_week: string; start_date: string
  utr_number: string; send_copy: boolean
}

const EMPTY: FormData = {
  email: "", parent_name: "", phone: "", alternate_phone: "",
  child_name: "", grade_section: "", school_address: "", roll_number: "",
  plan: "Monthly - Rs.138/meal", days_per_week: "", start_date: "",
  utr_number: "", send_copy: false,
}

export default function Subscribe() {
  const [step, setStep] = useState(1)
  const [data, setData] = useState<FormData>(EMPTY)
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [error, setError] = useState("")

  function set(field: keyof FormData, value: string | boolean) {
    setData((d) => ({ ...d, [field]: value }))
  }

  function next() { setStep((s) => Math.min(s + 1, 4)) }
  function back() { setStep((s) => Math.max(s - 1, 1)) }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("submitting")
    setError("")
    try {
      await submitToWeb3Forms(e.currentTarget)
      setStatus("success")
      setData(EMPTY)
      setStep(1)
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
          <h2 className="text-2xl font-semibold">You're all set!</h2>
          <p className="text-muted-foreground">
            Your subscription request has been received. We'll confirm everything on WhatsApp shortly.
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
      {/* Hero */}
      <section className="overflow-hidden pb-10 pt-14 md:pt-20">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <span className="mb-3 inline-block text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">
            Lunch Subscription
          </span>
          <h1 className="text-4xl font-semibold sm:text-5xl">
            Subscribe to daily lunch.
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Fresh, verified meals delivered to school every day — pick a plan and get started in minutes.
          </p>
        </div>
      </section>

      <Section tight>
        <div className="mx-auto max-w-2xl">

          {/* Step indicator */}
          <div className="mb-10 flex items-center justify-between">
            {STEPS.map((s, i) => {
              const done = step > s.id
              const active = step === s.id
              return (
                <div key={s.id} className="flex flex-1 items-center">
                  <div className="flex flex-col items-center gap-1.5">
                    <div
                      className={`flex size-10 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                        done
                          ? "border-brand-green bg-brand-green text-white"
                          : active
                          ? "border-primary bg-primary text-white shadow-lg shadow-primary/20"
                          : "border-border bg-card text-muted-foreground"
                      }`}
                    >
                      {done ? <CheckCircle2 className="size-5" /> : <s.icon className="size-4" />}
                    </div>
                    <span className={`hidden text-xs font-medium sm:block ${active ? "text-primary" : done ? "text-brand-green" : "text-muted-foreground"}`}>
                      {s.label}
                    </span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className={`mx-2 h-0.5 flex-1 rounded-full transition-all duration-500 ${step > s.id ? "bg-brand-green" : "bg-border"}`} />
                  )}
                </div>
              )
            })}
          </div>

          {status === "error" && <FormError className="mb-6">{error}</FormError>}

          <Card className="border-border p-8 shadow-sm sm:p-10">
            <form onSubmit={handleSubmit}>
              <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
              <input type="hidden" name="subject" value="New Lunch Subscription — BiteConnect" />
              <input type="hidden" name="from_name" value="BiteConnect Subscription Form" />
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
              {/* Carry all data as hidden fields when on final step */}
              {step === 4 && (
                <>
                  <input type="hidden" name="email" value={data.email} />
                  <input type="hidden" name="parent_name" value={data.parent_name} />
                  <input type="hidden" name="phone" value={data.phone} />
                  <input type="hidden" name="alternate_phone" value={data.alternate_phone} />
                  <input type="hidden" name="child_name" value={data.child_name} />
                  <input type="hidden" name="grade_section" value={data.grade_section} />
                  <input type="hidden" name="school_address" value={data.school_address} />
                  <input type="hidden" name="roll_number" value={data.roll_number} />
                  <input type="hidden" name="plan" value={data.plan} />
                  <input type="hidden" name="days_per_week" value={data.days_per_week} />
                  <input type="hidden" name="start_date" value={data.start_date} />
                </>
              )}

              {/* ── Step 1: Your Details ── */}
              {step === 1 && (
                <div className="space-y-6">
                  <StepHeader icon={User} title="Your Details" desc="We'll use this to confirm your subscription on WhatsApp." />
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Full Name *" htmlFor="pname">
                      <Input id="pname" value={data.parent_name} onChange={(e) => set("parent_name", e.target.value)} required placeholder="Your full name" />
                    </Field>
                    <Field label="Email Address *" htmlFor="pemail">
                      <Input id="pemail" value={data.email} onChange={(e) => set("email", e.target.value)} type="email" required placeholder="you@example.com" />
                    </Field>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="WhatsApp Number *" htmlFor="phone">
                      <Input id="phone" value={data.phone} onChange={(e) => set("phone", e.target.value)} type="tel" required placeholder="+91 XXXXX XXXXX" />
                    </Field>
                    <Field label="Alternate Number" htmlFor="altphone">
                      <Input id="altphone" value={data.alternate_phone} onChange={(e) => set("alternate_phone", e.target.value)} type="tel" placeholder="Optional" />
                    </Field>
                  </div>
                  <StepNav onNext={next} nextDisabled={!data.parent_name || !data.email || !data.phone} />
                </div>
              )}

              {/* ── Step 2: Student Info ── */}
              {step === 2 && (
                <div className="space-y-6">
                  <StepHeader icon={GraduationCap} title="Student Info" desc="Details about the student who will receive the meals." />
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Student's Full Name *" htmlFor="cname">
                      <Input id="cname" value={data.child_name} onChange={(e) => set("child_name", e.target.value)} required placeholder="Student's full name" />
                    </Field>
                    <Field label="Class / Grade & Section *" htmlFor="grade">
                      <Input id="grade" value={data.grade_section} onChange={(e) => set("grade_section", e.target.value)} required placeholder="e.g. Grade 4 – B" />
                    </Field>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="School Name & Address *" htmlFor="school">
                      <Input id="school" value={data.school_address} onChange={(e) => set("school_address", e.target.value)} required placeholder="School name and address" />
                    </Field>
                    <Field label="Student ID / Roll Number" htmlFor="rollno">
                      <Input id="rollno" value={data.roll_number} onChange={(e) => set("roll_number", e.target.value)} placeholder="If applicable" />
                    </Field>
                  </div>
                  <StepNav onBack={back} onNext={next} nextDisabled={!data.child_name || !data.grade_section || !data.school_address} />
                </div>
              )}

              {/* ── Step 3: Plan & Schedule ── */}
              {step === 3 && (
                <div className="space-y-6">
                  <StepHeader icon={CalendarCheck} title="Plan & Schedule" desc="Choose a subscription plan and your preferred start date." />

                  <RadioGroup
                    value={data.plan}
                    onValueChange={(v) => set("plan", v)}
                    className="grid gap-3 sm:grid-cols-2"
                  >
                    {PLANS.map((p) => (
                      <label
                        key={p.value}
                        className={`relative flex cursor-pointer flex-col gap-1 rounded-2xl border-2 p-5 transition-all duration-200 ${
                          data.plan === p.value
                            ? "border-primary bg-primary/5 shadow-md shadow-primary/10"
                            : "border-border bg-card hover:border-primary/40 hover:bg-muted/40"
                        }`}
                      >
                        <RadioGroupItem value={p.value} className="sr-only" />
                        <div className="flex items-start justify-between">
                          <span className="text-base font-semibold text-primary">{p.label}</span>
                          <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${p.featured ? "bg-brand-gold/15 text-brand-gold" : "bg-muted text-muted-foreground"}`}>
                            {p.tag}
                          </span>
                        </div>
                        <span className="font-heading text-2xl font-semibold text-primary">{p.price}</span>
                        <span className="text-xs text-muted-foreground">{p.sub}</span>
                        {data.plan === p.value && (
                          <CheckCircle2 className="absolute right-3 bottom-3 size-4 text-primary" />
                        )}
                      </label>
                    ))}
                  </RadioGroup>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Days Per Week *" htmlFor="days">
                      <Select value={data.days_per_week} onValueChange={(v) => set("days_per_week", v)} required>
                        <SelectTrigger id="days" className="w-full">
                          <SelectValue placeholder="Select days" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="5 days">5 days</SelectItem>
                          <SelectItem value="6 days">6 days</SelectItem>
                        </SelectContent>
                      </Select>
                    </Field>
                    <Field label="Start Date *" htmlFor="startdate">
                      <Input id="startdate" value={data.start_date} onChange={(e) => set("start_date", e.target.value)} type="date" required />
                    </Field>
                  </div>
                  <StepNav onBack={back} onNext={next} nextDisabled={!data.days_per_week || !data.start_date} />
                </div>
              )}

              {/* ── Step 4: Payment ── */}
              {step === 4 && (
                <div className="space-y-6">
                  <StepHeader icon={CreditCard} title="Payment" desc="Scan the QR code, pay for your selected plan, then enter the UTR number below." />

                  {/* Summary pill */}
                  <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-muted/60 px-5 py-4 text-sm">
                    <span className="font-medium text-primary">{data.child_name}</span>
                    <span className="text-muted-foreground">·</span>
                    <span className="text-muted-foreground">{PLANS.find((p) => p.value === data.plan)?.label} plan</span>
                    <span className="text-muted-foreground">·</span>
                    <span className="font-semibold text-brand-green">{PLANS.find((p) => p.value === data.plan)?.price}/meal</span>
                    <span className="text-muted-foreground">·</span>
                    <span className="text-muted-foreground">{data.days_per_week}</span>
                  </div>

                  <div className="flex flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-border bg-muted/30 py-10">
                    <div className="flex size-28 items-center justify-center rounded-2xl border border-border bg-card shadow-sm">
                      <div className="flex flex-col items-center gap-1.5 text-xs text-muted-foreground">
                        <QrCode className="size-8 text-primary/40" />
                        <span>QR Code</span>
                      </div>
                    </div>
                    <p className="text-sm font-medium text-primary">Scan to pay via UPI</p>
                    <p className="text-xs text-muted-foreground">Replace this block with your UPI QR image before publishing.</p>
                  </div>

                  <Field label="UTR / Transaction Reference Number *" htmlFor="utr">
                    <Input
                      id="utr"
                      name="utr_number"
                      value={data.utr_number}
                      onChange={(e) => set("utr_number", e.target.value)}
                      required
                      placeholder="Enter UTR or transaction ID"
                    />
                  </Field>

                  <label className="flex cursor-pointer items-center gap-3 text-sm text-muted-foreground">
                    <Checkbox
                      name="send_copy"
                      checked={data.send_copy}
                      onCheckedChange={(v) => set("send_copy", !!v)}
                      value="Yes"
                    />
                    Send me a copy of my responses
                  </label>

                  <div className="flex gap-3">
                    <Button type="button" variant="outline" onClick={back} className="rounded-full px-6">
                      <ChevronLeft className="size-4" /> Back
                    </Button>
                    <Button
                      type="submit"
                      size="lg"
                      disabled={status === "submitting" || !data.utr_number}
                      className="flex-1 rounded-full bg-brand-green hover:bg-brand-green-dark"
                    >
                      {status === "submitting" ? "Submitting…" : "Confirm Subscription"}
                    </Button>
                  </div>
                  <p className="text-center text-xs text-muted-foreground">
                    Submissions are delivered to biteconnect.in@gmail.com via Web3Forms.
                  </p>
                </div>
              )}
            </form>
          </Card>
        </div>
      </Section>
    </>
  )
}

function StepHeader({ icon: Icon, title, desc }: { icon: React.ElementType; title: string; desc: string }) {
  return (
    <div className="flex items-start gap-4 pb-2">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/8 text-primary ring-1 ring-primary/10">
        <Icon className="size-5" />
      </div>
      <div>
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground">{desc}</p>
      </div>
    </div>
  )
}

function StepNav({ onBack, onNext, nextDisabled }: { onBack?: () => void; onNext?: () => void; nextDisabled?: boolean }) {
  return (
    <div className="flex justify-between pt-2">
      {onBack ? (
        <Button type="button" variant="outline" onClick={onBack} className="rounded-full px-6">
          <ChevronLeft className="size-4" /> Back
        </Button>
      ) : <div />}
      {onNext && (
        <Button type="button" onClick={onNext} disabled={nextDisabled} className="rounded-full bg-primary px-7 hover:bg-brand-navy-light">
          Continue <ChevronRight className="size-4" />
        </Button>
      )}
    </div>
  )
}
