async function sendEmail(subject: string, html: string) {
  const res = await fetch("/api/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ subject, html }),
  })
  const data = await res.json() as { ok: boolean; error?: string }
  if (!data.ok) throw new Error(data.error ?? "Failed to send email")
}

function row(label: string, value: string | undefined | null) {
  if (!value) return ""
  return `
    <tr>
      <td style="padding:8px 12px;font-weight:600;color:#0a4d82;white-space:nowrap;vertical-align:top;width:180px">${label}</td>
      <td style="padding:8px 12px;color:#374151;vertical-align:top">${value}</td>
    </tr>`
}

function emailShell(title: string, badge: string, tableRows: string) {
  return `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"/></head>
<body style="margin:0;padding:0;background:#f7f9fc;font-family:'Segoe UI',Arial,sans-serif">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f7f9fc;padding:32px 16px">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(10,77,130,0.10)">
        <!-- Header -->
        <tr>
          <td style="background:linear-gradient(135deg,#0a4d82,#1665a8);padding:28px 32px">
            <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.6)">${badge}</p>
            <h1 style="margin:6px 0 0;font-size:22px;font-weight:700;color:#ffffff">${title}</h1>
          </td>
        </tr>
        <!-- Body -->
        <tr>
          <td style="padding:24px 32px">
            <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;border:1px solid #e5e7eb;border-radius:10px;overflow:hidden">
              ${tableRows}
            </table>
          </td>
        </tr>
        <!-- Footer -->
        <tr>
          <td style="background:#f7f9fc;padding:16px 32px;border-top:1px solid #e5e7eb">
            <p style="margin:0;font-size:12px;color:#9ca3af;text-align:center">
              Sent via BiteConnect website &mdash; contact@biteconnect.in
            </p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`
}

export async function sendEnquiryEmail(f: {
  name: string; email: string; phone: string
  organization: string; interest: string; message: string
}) {
  const rows =
    row("Name", f.name) +
    row("Email", f.email) +
    row("Phone", f.phone) +
    row("Organisation", f.organization) +
    row("Interested In", f.interest) +
    `<tr><td colspan="2" style="padding:8px 12px;border-top:1px solid #e5e7eb"></td></tr>` +
    row("Message", f.message.replace(/\n/g, "<br/>"))

  await sendEmail(
    `New Enquiry: ${f.name} — BiteConnect`,
    emailShell("New Enquiry", "BiteConnect — Contact Form", rows),
  )
}

export async function sendSubscriptionEmail(f: {
  parent_name: string; email: string; phone: string; alternate_phone: string
  child_name: string; grade_section: string; school_address: string; roll_number: string
  plan_label: string; plan_price: string; days_per_week: string; start_date: string
  utr_number: string
}) {
  const rows =
    `<tr><td colspan="2" style="padding:8px 12px;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#14a96b;background:#f0fdf4">Your Details</td></tr>` +
    row("Name", f.parent_name) +
    row("Email", f.email) +
    row("WhatsApp", f.phone) +
    row("Alternate", f.alternate_phone) +
    `<tr><td colspan="2" style="padding:8px 12px;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#14a96b;background:#f0fdf4;border-top:1px solid #e5e7eb">Student Details</td></tr>` +
    row("Student Name", f.child_name) +
    row("Class / Grade", f.grade_section) +
    row("School", f.school_address) +
    row("Roll No.", f.roll_number) +
    `<tr><td colspan="2" style="padding:8px 12px;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#14a96b;background:#f0fdf4;border-top:1px solid #e5e7eb">Plan & Schedule</td></tr>` +
    row("Plan", `${f.plan_label} — ${f.plan_price}/meal`) +
    row("Days Per Week", f.days_per_week) +
    row("Start Date", f.start_date) +
    `<tr><td colspan="2" style="padding:8px 12px;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#14a96b;background:#f0fdf4;border-top:1px solid #e5e7eb">Payment</td></tr>` +
    row("UTR / Transaction Ref", f.utr_number)

  await sendEmail(
    `New Subscription: ${f.child_name} — BiteConnect`,
    emailShell("Lunch Subscription Request", "BiteConnect — Subscription Form", rows),
  )
}

export async function sendPartnerEmail(f: {
  kitchen_name: string; owner_name: string; kitchen_type: string; location: string
  fssai_number: string; gst_number: string; services: string[]
  daily_capacity: string; phone: string; email: string; additional_details: string
}) {
  const rows =
    `<tr><td colspan="2" style="padding:8px 12px;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#14a96b;background:#f0fdf4">Kitchen Details</td></tr>` +
    row("Kitchen Name", f.kitchen_name) +
    row("Owner / Contact", f.owner_name) +
    row("Kitchen Type", f.kitchen_type) +
    row("Location", f.location) +
    `<tr><td colspan="2" style="padding:8px 12px;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#14a96b;background:#f0fdf4;border-top:1px solid #e5e7eb">Compliance</td></tr>` +
    row("FSSAI License No.", f.fssai_number) +
    row("GST Number", f.gst_number) +
    `<tr><td colspan="2" style="padding:8px 12px;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#14a96b;background:#f0fdf4;border-top:1px solid #e5e7eb">Capacity & Services</td></tr>` +
    row("Services Offered", f.services.join(", ") || "Not specified") +
    row("Daily Meal Capacity", f.daily_capacity ? `${f.daily_capacity} meals/day` : "") +
    `<tr><td colspan="2" style="padding:8px 12px;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#14a96b;background:#f0fdf4;border-top:1px solid #e5e7eb">Contact</td></tr>` +
    row("Phone", f.phone) +
    row("Email", f.email) +
    row("Additional Details", f.additional_details?.replace(/\n/g, "<br/>"))

  await sendEmail(
    `New Kitchen Partner: ${f.kitchen_name} — BiteConnect`,
    emailShell("Kitchen Partner Application", "BiteConnect — Partner Form", rows),
  )
}
