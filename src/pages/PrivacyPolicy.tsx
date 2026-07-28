import { Section, Eyebrow } from "@/components/shared/Section"

const TOC = [
  { href: "#role",          label: "1. Our Role as an Aggregator" },
  { href: "#responsibility",label: "2. Kitchen Partner Responsibility" },
  { href: "#complaints",    label: "3. Food Quality, Safety & Complaints" },
  { href: "#data",          label: "4. Data We Collect & How We Use It" },
  { href: "#subscriptions", label: "5. Subscriptions, Payments & Cancellations" },
  { href: "#liability",     label: "6. Limitation of Liability" },
  { href: "#thirdparty",    label: "7. Third-Party Kitchen Partners" },
  { href: "#changes",       label: "8. Changes to This Policy" },
  { href: "#grievance",     label: "9. Grievance & Contact" },
]

const SECTIONS = [
  {
    id: "role",
    title: "1. Our Role as an Aggregator",
    content: (
      <>
        <p>BiteConnect operates purely as a technology and coordination platform that connects schools, offices, institutions and communities ("Institutions") with independent kitchen partners — including cloud kitchens and home kitchens ("Kitchen Partners").</p>
        <p className="mt-3"><strong className="text-primary">BiteConnect does not own, lease, operate, or manage any kitchen, cooking facility, or food preparation unit.</strong> We do not employ cooks, chefs, or kitchen staff.</p>
      </>
    ),
  },
  {
    id: "responsibility",
    title: "2. Kitchen Partner Responsibility",
    content: (
      <>
        <p>All aspects of food sourcing, preparation, cooking, packaging, hygiene, quality control, and delivery are the sole and independent responsibility of the respective Kitchen Partner. Kitchen Partners are independently responsible for holding and maintaining valid FSSAI licenses, GST registration (where applicable), and complying with all applicable food safety laws and municipal regulations in their jurisdiction.</p>
        <p className="mt-3">BiteConnect facilitates the discovery, matching, and subscription/booking process between Institutions and Kitchen Partners, but is not a party to food preparation itself.</p>
      </>
    ),
  },
  {
    id: "complaints",
    title: "3. Food Quality, Safety & Complaints",
    content: (
      <>
        <p>Every meal served through BiteConnect is prepared and delivered by an independent Kitchen Partner, and accountability for its quality rests with them. This covers matters of taste, hygiene, freshness, allergens, packaging, and timely delivery — as well as any health concern that may arise from a meal.</p>
        <p className="mt-3">That said, we don't disappear once an order is placed. Raise any concern through our contact channel and our team will promptly route it to the concerned Kitchen Partner, follow up on your behalf, and stay engaged until it's resolved.</p>
      </>
    ),
  },
  {
    id: "data",
    title: "4. Data We Collect & How We Use It",
    content: (
      <>
        <p>We collect information you voluntarily provide through our enquiry and partner onboarding forms — such as name, email, phone number, institution details, and message content. This information is used solely to:</p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>Respond to enquiries and provide quotes or service information</li>
          <li>Match Institutions with suitable Kitchen Partners</li>
          <li>Onboard and verify Kitchen Partners</li>
          <li>Improve our services and communication</li>
        </ul>
        <p className="mt-3">We do not sell or rent personal data to third parties. Data may be shared with a relevant Kitchen Partner strictly for the purpose of fulfilling a service enquiry.</p>
      </>
    ),
  },
  {
    id: "subscriptions",
    title: "5. Subscriptions, Payments & Cancellations",
    content: (
      <p>Subscription plans (monthly, 3-month, 6-month) and catering bookings are subject to commercial terms agreed at the time of onboarding between the Institution, BiteConnect, and the relevant Kitchen Partner. Cancellation, refund, and pause policies will be communicated in writing at the time of subscription and may vary by Kitchen Partner and plan tier.</p>
    ),
  },
  {
    id: "liability",
    title: "6. Limitation of Liability",
    content: (
      <p>To the maximum extent permitted by law, BiteConnect shall not be held liable for any direct, indirect, incidental, or consequential damages arising from food prepared, delivered, or served by a Kitchen Partner, including but not limited to foodborne illness, allergic reactions, delivery delays, or quality disputes. BiteConnect's role is limited to facilitation, coordination, and platform services.</p>
    ),
  },
  {
    id: "thirdparty",
    title: "7. Third-Party Kitchen Partners",
    content: (
      <p>Kitchen Partners onboarded through BiteConnect operate as independent, self-employed businesses or entities. Nothing in this policy or in our services creates an employment, partnership, joint-venture, or agency relationship between BiteConnect and any Kitchen Partner.</p>
    ),
  },
  {
    id: "changes",
    title: "8. Changes to This Policy",
    content: (
      <p>BiteConnect may update this Privacy & Legal Policy periodically to reflect changes in our services or applicable law. Continued use of our services after an update constitutes acceptance of the revised policy.</p>
    ),
  },
  {
    id: "grievance",
    title: "9. Grievance & Contact",
    content: (
      <p>For any questions, concerns, or grievances regarding this policy, food service issues, or data handling, please contact us at{" "}
        <a href="mailto:biteconnect.in@gmail.com" className="font-semibold text-brand-green hover:underline">
          biteconnect.in@gmail.com
        </a>. We aim to acknowledge grievances within 2 business days.
      </p>
    ),
  },
]

export default function PrivacyPolicy() {
  return (
    <>
      {/* ── Page Hero ── */}
      <section className="relative overflow-hidden pb-12 pt-20 md:pt-28">
        <div className="pointer-events-none absolute -top-32 -right-32 size-[400px] rounded-full bg-primary/5 blur-[80px]" />
        <div className="relative mx-auto max-w-3xl px-5 text-center">
          <Eyebrow className="animate-fade-in-up">Legal</Eyebrow>
          <h1 className="animate-fade-in-up mt-2 font-heading text-4xl font-semibold leading-[1.08] [animation-delay:80ms] sm:text-5xl">
            Privacy & Legal Policy
          </h1>
          <p className="animate-fade-in-up mx-auto mt-4 max-w-lg text-muted-foreground [animation-delay:160ms]">
            Last updated: July 2026. Please read this policy carefully to understand BiteConnect's role as an aggregator platform.
          </p>
        </div>
      </section>

      <Section tight>
        <div className="mx-auto max-w-5xl">
          <div className="flex items-start gap-12 lg:gap-16">

            {/* Sticky TOC — desktop only */}
            <aside className="hidden w-56 shrink-0 lg:block">
              <div className="sticky top-24 rounded-2xl border border-border bg-card p-5 shadow-sm">
                <p className="mb-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">Contents</p>
                <nav className="space-y-1">
                  {TOC.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="block rounded-lg px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Mobile TOC */}
            <div className="mb-8 rounded-2xl border border-border bg-muted/50 p-5 lg:hidden w-full">
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">Contents</p>
              <div className="grid gap-1 sm:grid-cols-2">
                {TOC.map((item) => (
                  <a key={item.href} href={item.href} className="rounded-lg px-2 py-1.5 text-sm font-medium text-primary transition-colors hover:text-brand-green">
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Policy content */}
            <div className="min-w-0 flex-1 space-y-10">
              {SECTIONS.map((s) => (
                <div key={s.id} id={s.id} className="scroll-mt-24 rounded-2xl border border-border bg-card p-7 shadow-sm">
                  <h2 className="mb-4 text-lg font-semibold text-primary">{s.title}</h2>
                  <div className="text-sm leading-relaxed text-muted-foreground">{s.content}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
