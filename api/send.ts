import { Resend } from "resend"

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const resend = new Resend((globalThis as any).process?.env?.RESEND_API_KEY)
const TO = "varuntejreddy03@gmail.com"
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
