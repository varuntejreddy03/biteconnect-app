import { Section } from "@/components/shared/Section"
import { PageHero } from "@/components/shared/PageHero"

const TOC = [
  { href: "#role", label: "1. Our Role as an Aggregator" },
  { href: "#responsibility", label: "2. Kitchen Partner Responsibility" },
  { href: "#complaints", label: "3. Food Quality, Safety & Complaints" },
  { href: "#data", label: "4. Data We Collect & How We Use It" },
  { href: "#subscriptions", label: "5. Subscriptions, Payments & Cancellations" },
  { href: "#liability", label: "6. Limitation of Liability" },
  { href: "#thirdparty", label: "7. Third-Party Kitchen Partners" },
  { href: "#changes", label: "8. Changes to This Policy" },
  { href: "#grievance", label: "9. Grievance & Contact" },
]

export default function PrivacyPolicy() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy & Legal Policy" className="pb-6">
        Last updated: July 2026. Please read this policy carefully to
        understand BiteConnect's role as an aggregator platform.
      </PageHero>

      <Section tight>
        <div className="mx-auto max-w-3xl">
          <nav className="mb-10 grid gap-1 rounded-2xl bg-muted p-6 sm:grid-cols-2">
            {TOC.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-2 py-1.5 text-sm font-semibold text-primary transition-colors hover:text-brand-green"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="prose-policy space-y-8 text-muted-foreground [&_h3]:mt-2 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-primary [&_p]:mt-3 [&_li]:mt-1 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
            <div>
              <h3 id="role">1. Our Role as an Aggregator</h3>
              <p>
                BiteConnect operates purely as a technology and coordination
                platform that connects schools, offices, institutions and
                communities ("Institutions") with independent kitchen
                partners — including cloud kitchens and home kitchens
                ("Kitchen Partners"). <strong className="text-primary">BiteConnect does not own, lease,
                operate, or manage any kitchen, cooking facility, or food
                preparation unit.</strong> We do not employ cooks, chefs, or
                kitchen staff.
              </p>
            </div>

            <div>
              <h3 id="responsibility">2. Kitchen Partner Responsibility</h3>
              <p>
                All aspects of food sourcing, preparation, cooking,
                packaging, hygiene, quality control, and delivery are the sole
                and independent responsibility of the respective Kitchen
                Partner. Kitchen Partners are independently responsible for
                holding and maintaining valid FSSAI licenses, GST
                registration (where applicable), and complying with all
                applicable food safety laws and municipal regulations in
                their jurisdiction.
              </p>
              <p>
                BiteConnect facilitates the discovery, matching, and
                subscription/booking process between Institutions and Kitchen
                Partners, but is not a party to food preparation itself.
              </p>
            </div>

            <div>
              <h3 id="complaints">3. Food Quality, Safety &amp; Complaints</h3>
              <p>
                Every meal served through BiteConnect is prepared and
                delivered by an independent Kitchen Partner, and
                accountability for its quality rests with them. This covers
                matters of taste, hygiene, freshness, allergens, packaging,
                and timely delivery — as well as any health concern that may
                arise from a meal. Where a Kitchen Partner is at fault, they
                bear full responsibility for the outcome, not BiteConnect.
              </p>
              <p>
                That said, we don't disappear once an order is placed. Raise
                any concern through our contact channel and our team will
                promptly route it to the concerned Kitchen Partner, follow up
                on your behalf, and stay engaged until it's resolved.
              </p>
            </div>

            <div>
              <h3 id="data">4. Data We Collect &amp; How We Use It</h3>
              <p>
                We collect information you voluntarily provide through our
                enquiry and partner onboarding forms — such as name, email,
                phone number, institution details, and message content. This
                information is used solely to:
              </p>
              <ul>
                <li>Respond to enquiries and provide quotes or service information</li>
                <li>Match Institutions with suitable Kitchen Partners</li>
                <li>Onboard and verify Kitchen Partners</li>
                <li>Improve our services and communication</li>
              </ul>
              <p>
                We do not sell or rent personal data to third parties. Data
                may be shared with a relevant Kitchen Partner strictly for
                the purpose of fulfilling a service enquiry (e.g., sharing an
                Institution's requirement with a matched kitchen).
              </p>
            </div>

            <div>
              <h3 id="subscriptions">5. Subscriptions, Payments &amp; Cancellations</h3>
              <p>
                Subscription plans (monthly, 3-month, 6-month) and catering
                bookings are subject to commercial terms agreed at the time
                of onboarding between the Institution, BiteConnect, and the
                relevant Kitchen Partner. Cancellation, refund, and pause
                policies will be communicated in writing at the time of
                subscription and may vary by Kitchen Partner and plan tier.
              </p>
            </div>

            <div>
              <h3 id="liability">6. Limitation of Liability</h3>
              <p>
                To the maximum extent permitted by law, BiteConnect shall not
                be held liable for any direct, indirect, incidental, or
                consequential damages arising from food prepared, delivered,
                or served by a Kitchen Partner, including but not limited to
                foodborne illness, allergic reactions, delivery delays, or
                quality disputes. BiteConnect's role is limited to
                facilitation, coordination, and platform services.
              </p>
            </div>

            <div>
              <h3 id="thirdparty">7. Third-Party Kitchen Partners</h3>
              <p>
                Kitchen Partners onboarded through BiteConnect operate as
                independent, self-employed businesses or entities. Nothing
                in this policy or in our services creates an employment,
                partnership, joint-venture, or agency relationship between
                BiteConnect and any Kitchen Partner. Institutions engaging a
                Kitchen Partner through BiteConnect do so with the
                understanding that the Kitchen Partner is solely responsible
                for service delivery.
              </p>
            </div>

            <div>
              <h3 id="changes">8. Changes to This Policy</h3>
              <p>
                BiteConnect may update this Privacy &amp; Legal Policy
                periodically to reflect changes in our services or
                applicable law. Continued use of our services after an
                update constitutes acceptance of the revised policy.
              </p>
            </div>

            <div>
              <h3 id="grievance">9. Grievance &amp; Contact</h3>
              <p>
                For any questions, concerns, or grievances regarding this
                policy, food service issues, or data handling, please contact
                us at{" "}
                <a href="mailto:biteconnect.in@gmail.com" className="font-semibold text-brand-green">
                  biteconnect.in@gmail.com
                </a>
                . We aim to acknowledge grievances within 2 business days.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
