export const WA_NUMBER = "919100952534"

export function openWhatsApp(lines: (string | null)[]) {
  const message = lines.filter((l): l is string => l !== null).join("\n")
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer")
}

export function buildEnquiryMessage(f: {
  name: string; email: string; phone: string
  organization: string; interest: string; message: string
}): (string | null)[] {
  return [
    `*New Enquiry -- BiteConnect*`,
    ``,
    `*Name:* ${f.name}`,
    `*Email:* ${f.email}`,
    `*Phone:* ${f.phone}`,
    f.organization ? `*Organisation:* ${f.organization}` : null,
    `*Interested In:* ${f.interest}`,
    ``,
    `*Message:*`,
    f.message,
    ``,
    `-- Sent via BiteConnect website`,
  ]
}

export function buildSubscriptionMessage(f: {
  parent_name: string; email: string; phone: string; alternate_phone: string
  child_name: string; grade_section: string; school_address: string; roll_number: string
  plan_label: string; plan_price: string; days_per_week: string; start_date: string
  utr_number: string
}): (string | null)[] {
  return [
    `*Lunch Subscription Request -- BiteConnect*`,
    ``,
    `*Your Details*`,
    `  - Name: ${f.parent_name}`,
    `  - Email: ${f.email}`,
    `  - WhatsApp: ${f.phone}`,
    f.alternate_phone ? `  - Alternate: ${f.alternate_phone}` : null,
    ``,
    `*Student Details*`,
    `  - Student Name: ${f.child_name}`,
    `  - Class / Grade: ${f.grade_section}`,
    `  - School: ${f.school_address}`,
    f.roll_number ? `  - Roll No.: ${f.roll_number}` : null,
    ``,
    `*Plan & Schedule*`,
    `  - Plan: ${f.plan_label} -- ${f.plan_price}/meal`,
    `  - Days Per Week: ${f.days_per_week}`,
    `  - Start Date: ${f.start_date}`,
    ``,
    `*Payment*`,
    `  - UTR / Transaction Ref: ${f.utr_number}`,
    ``,
    `-- Sent via BiteConnect Subscription Form`,
  ]
}

export function buildPartnerMessage(f: {
  kitchen_name: string; owner_name: string; kitchen_type: string; location: string
  fssai_number: string; gst_number: string; services: string[]
  daily_capacity: string; phone: string; email: string; additional_details: string
}): (string | null)[] {
  return [
    `*Kitchen Partner Application -- BiteConnect*`,
    ``,
    `*Kitchen / Business Name:* ${f.kitchen_name}`,
    `*Owner / Contact Person:* ${f.owner_name}`,
    `*Kitchen Type:* ${f.kitchen_type}`,
    `*Location:* ${f.location}`,
    ``,
    `*FSSAI License No.:* ${f.fssai_number}`,
    f.gst_number ? `*GST Number:* ${f.gst_number}` : null,
    ``,
    `*Services Offered:* ${f.services.length ? f.services.join(", ") : "Not specified"}`,
    `*Daily Meal Capacity:* ${f.daily_capacity} meals/day`,
    ``,
    `*Contact Number:* ${f.phone}`,
    `*Email:* ${f.email}`,
    f.additional_details ? `\n*Additional Details:*\n${f.additional_details}` : null,
    ``,
    `-- Sent via BiteConnect Partner Form`,
  ]
}

export function openWhatsApp(lines: (string | null)[]) {
  const message = lines.filter((l): l is string => l !== null).join("\n")
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer")
}

const e = (cp: number) => String.fromCodePoint(cp)

const E = {
  bento:    e(0x1F371), // 🍱
  person:   e(0x1F464), // 👤
  email:    e(0x1F4E7), // 📧
  phone:    e(0x1F4DE), // 📞
  building: e(0x1F3E2), // 🏢
  pin:      e(0x1F4CC), // 📌
  chat:     e(0x1F4AC), // 💬
  bag:      e(0x1F392), // 🎒
  calendar: e(0x1F4C5), // 📅
  card:     e(0x1F4B3), // 💳
  chef:     e(0x1F468) + "\u200D" + e(0x1F373), // 👨‍🍳
  store:    e(0x1F3EA), // 🏪
  cook:     e(0x1F373), // 🍳
  location: e(0x1F4CD), // 📍
  clipboard:e(0x1F4CB), // 📋
  receipt:  e(0x1F9FE), // 🧾
  check:    e(0x2705),  // ✅
  fork:     e(0x1F37D), // 🍽
  dash:     "\u2014",   // —
}

export function buildEnquiryMessage(f: {
  name: string; email: string; phone: string
  organization: string; interest: string; message: string
}): (string | null)[] {
  return [
    `${E.bento} *New Enquiry ${E.dash} BiteConnect*`,
    ``,
    `${E.person} *Name:* ${f.name}`,
    `${E.email} *Email:* ${f.email}`,
    `${E.phone} *Phone:* ${f.phone}`,
    f.organization ? `${E.building} *Organisation:* ${f.organization}` : null,
    `${E.pin} *Interested In:* ${f.interest}`,
    ``,
    `${E.chat} *Message:*`,
    f.message,
    ``,
    `${E.dash} Sent via BiteConnect website`,
  ]
}

export function buildSubscriptionMessage(f: {
  parent_name: string; email: string; phone: string; alternate_phone: string
  child_name: string; grade_section: string; school_address: string; roll_number: string
  plan_label: string; plan_price: string; days_per_week: string; start_date: string
  utr_number: string
}): (string | null)[] {
  return [
    `${E.bento} *Lunch Subscription Request ${E.dash} BiteConnect*`,
    ``,
    `${E.person} *Your Details*`,
    `  - Name: ${f.parent_name}`,
    `  - Email: ${f.email}`,
    `  - WhatsApp: ${f.phone}`,
    f.alternate_phone ? `  - Alternate: ${f.alternate_phone}` : null,
    ``,
    `${E.bag} *Student Details*`,
    `  - Student Name: ${f.child_name}`,
    `  - Class / Grade: ${f.grade_section}`,
    `  - School: ${f.school_address}`,
    f.roll_number ? `  - Roll No.: ${f.roll_number}` : null,
    ``,
    `${E.calendar} *Plan & Schedule*`,
    `  - Plan: ${f.plan_label} ${E.dash} ${f.plan_price}/meal`,
    `  - Days Per Week: ${f.days_per_week}`,
    `  - Start Date: ${f.start_date}`,
    ``,
    `${E.card} *Payment*`,
    `  - UTR / Transaction Ref: ${f.utr_number}`,
    ``,
    `${E.dash} Sent via BiteConnect Subscription Form`,
  ]
}

export function buildPartnerMessage(f: {
  kitchen_name: string; owner_name: string; kitchen_type: string; location: string
  fssai_number: string; gst_number: string; services: string[]
  daily_capacity: string; phone: string; email: string; additional_details: string
}): (string | null)[] {
  return [
    `${E.chef} *Kitchen Partner Application ${E.dash} BiteConnect*`,
    ``,
    `${E.store} *Kitchen / Business Name:* ${f.kitchen_name}`,
    `${E.person} *Owner / Contact Person:* ${f.owner_name}`,
    `${E.cook} *Kitchen Type:* ${f.kitchen_type}`,
    `${E.location} *Location:* ${f.location}`,
    ``,
    `${E.clipboard} *FSSAI License No.:* ${f.fssai_number}`,
    f.gst_number ? `${E.receipt} *GST Number:* ${f.gst_number}` : null,
    ``,
    `${E.check} *Services Offered:* ${f.services.length ? f.services.join(", ") : "Not specified"}`,
    `${E.fork} *Daily Meal Capacity:* ${f.daily_capacity} meals/day`,
    ``,
    `${E.phone} *Contact Number:* ${f.phone}`,
    `${E.email} *Email:* ${f.email}`,
    f.additional_details ? `\n${E.chat} *Additional Details:*\n${f.additional_details}` : null,
    ``,
    `${E.dash} Sent via BiteConnect Partner Form`,
  ]
}
