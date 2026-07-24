import { useState, type FormEvent } from "react"
import { Link } from "react-router-dom"
import { Mail, Phone, MapPin, Clock3 } from "lucide-react"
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
import { Section } from "@/components/shared/Section"
import { PageHero } from "@/components/shared/PageHero"
import { Field } from "@/components/shared/Field"
import { FormSuccess, FormError } from "@/components/shared/FormStatus"
import { WEB3FORMS_ACCESS_KEY, submitToWeb3Forms } from "@/lib/web3forms"

const CONTACT_ROWS = [
  { icon: Mail, title: "Email", content: <a href="mailto:biteconnect.in@gmail.com" className="font-semibold text-brand-green">biteconnect.in@gmail.com</a> },
  { icon: Phone, title: "Phone", content: <>+91 90000 00000 <span className="text-xs text-muted-foreground">(placeholder — update with your number)</span></> },
  { icon: MapPin, title: "Location", content: "Kondapur, Hyderabad, Telangana" },
  { icon: Clock3, title: "Response Time", content: "Within 1–2 business days" },
]

const INTEREST_OPTIONS = [
  "School Cafeteria Subscription",
  "Office / Institution Subscription",
  "Community Subscription",
  "Event Catering",
  "General Enquiry",
]

export default function Contact() {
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
      <PageHero eyebrow="Get In Touch" title="Let's set up your meal service.">
        Whether it's a school subscription or a one-time event, send us your
        requirement and we'll get back within 1–2 business days.
      </PageHero>

      <Section tight>
        <div className="grid items-start gap-14 lg:grid-cols-2">
          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold">Contact Details</h3>
            <div className="mt-8 flex flex-col gap-6">
              {CONTACT_ROWS.map((row) => (
                <div key={row.title} className="flex items-start gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-brand-gold">
                    <row.icon className="size-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold">{row.title}</h4>
                    <p className="mt-0.5 text-sm text-muted-foreground">{row.content}</p>
                  </div>
                </div>
              ))}
            </div>

            <Card className="mt-9 border-border p-6 shadow-sm">
              <h4 className="text-base font-semibold text-primary">
                Looking to onboard a kitchen instead?
              </h4>
              <p className="mt-2 mb-3 text-sm text-muted-foreground">
                Kitchen partners should use our dedicated partner form.
              </p>
              <Button variant="outline" className="rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground" render={<Link to="/partner-with-us" />}>
                Go to Partner Form
              </Button>
            </Card>
          </div>

          {/* Inquiry Form */}
          <div>
            {status === "success" && (
              <FormSuccess>
                Thank you! Your enquiry has been sent — we'll be in touch
                shortly.
              </FormSuccess>
            )}
            {status === "error" && <FormError>{error}</FormError>}

            <Card className="border-border p-8 shadow-sm">
              <form onSubmit={handleSubmit}>
                <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
                <input type="hidden" name="subject" value="New Enquiry — BiteConnect Website" />
                <input type="hidden" name="from_name" value="BiteConnect Website" />
                <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full Name *" htmlFor="name">
                    <Input id="name" name="name" required placeholder="Your name" />
                  </Field>
                  <Field label="Email *" htmlFor="email">
                    <Input id="email" name="email" type="email" required placeholder="you@example.com" />
                  </Field>
                </div>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <Field label="Phone Number *" htmlFor="phone">
                    <Input id="phone" name="phone" type="tel" required placeholder="+91 XXXXX XXXXX" />
                  </Field>
                  <Field label="Institution / Organization" htmlFor="org">
                    <Input id="org" name="organization" placeholder="School / Office / Community name" />
                  </Field>
                </div>
                <Field label="I'm interested in *" htmlFor="interest" className="mt-5">
                  <Select name="interest_area" required>
                    <SelectTrigger id="interest" className="w-full">
                      <SelectValue placeholder="Select an option" />
                    </SelectTrigger>
                    <SelectContent>
                      {INTEREST_OPTIONS.map((opt) => (
                        <SelectItem key={opt} value={opt}>
                          {opt}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="Message *" htmlFor="message" className="mt-5">
                  <Textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell us about your requirement — headcount, location, timeline..."
                  />
                </Field>

                <Button
                  type="submit"
                  size="lg"
                  disabled={status === "submitting"}
                  className="mt-7 w-full rounded-full bg-brand-green hover:bg-brand-green-dark"
                >
                  {status === "submitting" ? "Submitting…" : "Submit Enquiry"}
                </Button>
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  Submissions are delivered directly to biteconnect.in@gmail.com
                  via Web3Forms. You can also email us directly using the
                  button below.
                </p>
                <Button variant="outline" className="mt-2.5 w-full rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground" render={<a href="mailto:biteconnect.in@gmail.com" />}>
                  Email Us Directly
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </Section>
    </>
  )
}
