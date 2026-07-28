import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)
const TO = "contact@biteconnect.in"
const FROM = "BiteConnect Forms <onboarding@resend.dev>"

export const config = { runtime: "edge" }

export default async function handler(req: Request) {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 })
  }

  try {
    const body = await req.json() as { subject: string; html: string }

    await resend.emails.send({
      from: FROM,
      to: TO,
      subject: body.subject,
      html: body.html,
    })

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    })
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown error"
    return new Response(JSON.stringify({ ok: false, error: msg }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    })
  }
}
