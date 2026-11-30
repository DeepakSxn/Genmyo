import type { VercelRequest, VercelResponse } from "@vercel/node";

/**
 * B2B pilot enquiry → Resend email to hello@genmyo.ai.
 * Client fires business_pilot_submit only after a 200 from this endpoint.
 */

const FREE_EMAIL =
  /@(gmail|googlemail|yahoo|hotmail|outlook|live|icloud|me|aol|proton|protonmail|mail|yandex|gmx|qq|163)\./i;

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export default async function handler(request: VercelRequest, response: VercelResponse) {
  const origin = request.headers.origin || "";
  const allowed =
    origin === "https://www.genmyo.ai" ||
    origin === "https://genmyo.ai" ||
    /^https:\/\/.+\.vercel\.app$/.test(origin) ||
    origin.startsWith("http://localhost:");
  response.setHeader("Access-Control-Allow-Origin", allowed ? origin : "https://www.genmyo.ai");
  response.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (request.method === "OPTIONS") return response.status(200).end();
  if (request.method !== "POST") {
    return response.status(405).json({ ok: false, error: "Method Not Allowed" });
  }

  const body = request.body || {};
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const company = String(body.company || "").trim();
  const headcount = String(body.headcount || "").trim();
  const country = String(body.country || "").trim();
  const hope = String(body.hope || "").trim().slice(0, 500);
  const trustPack = Boolean(body.trustPack);
  const utm = String(body.utm || "").trim().slice(0, 500);

  if (!name || !email || !company || !headcount || !country) {
    return response.status(400).json({ ok: false, error: "Missing required fields" });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return response.status(400).json({ ok: false, error: "Invalid email" });
  }
  if (FREE_EMAIL.test(email)) {
    return response.status(400).json({ ok: false, error: "Work email required" });
  }

  const apiKey = process.env.resend_api || process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Missing RESEND API key for business-pilot");
    return response.status(500).json({ ok: false, error: "Server misconfigured" });
  }

  const subject = trustPack
    ? `Pilot + trust pack · ${company}`
    : `Pilot call · ${company}`;

  const html = `
    <!DOCTYPE html>
    <html><body style="font-family:system-ui,sans-serif;color:#1C1A16;padding:24px;">
      <h2 style="margin:0 0 8px;">GenMyo for Business - pilot enquiry</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr><td style="padding:8px;border:1px solid #e0ddd7;font-weight:600;width:140px;background:#f9f7f3;">Name</td><td style="padding:8px;border:1px solid #e0ddd7;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding:8px;border:1px solid #e0ddd7;font-weight:600;background:#f9f7f3;">Work email</td><td style="padding:8px;border:1px solid #e0ddd7;">${escapeHtml(email)}</td></tr>
        <tr><td style="padding:8px;border:1px solid #e0ddd7;font-weight:600;background:#f9f7f3;">Company</td><td style="padding:8px;border:1px solid #e0ddd7;">${escapeHtml(company)}</td></tr>
        <tr><td style="padding:8px;border:1px solid #e0ddd7;font-weight:600;background:#f9f7f3;">Headcount</td><td style="padding:8px;border:1px solid #e0ddd7;">${escapeHtml(headcount)}</td></tr>
        <tr><td style="padding:8px;border:1px solid #e0ddd7;font-weight:600;background:#f9f7f3;">Country</td><td style="padding:8px;border:1px solid #e0ddd7;">${escapeHtml(country)}</td></tr>
        <tr><td style="padding:8px;border:1px solid #e0ddd7;font-weight:600;background:#f9f7f3;">Hoping to solve</td><td style="padding:8px;border:1px solid #e0ddd7;">${escapeHtml(hope || "-")}</td></tr>
        <tr><td style="padding:8px;border:1px solid #e0ddd7;font-weight:600;background:#f9f7f3;">Trust pack</td><td style="padding:8px;border:1px solid #e0ddd7;">${trustPack ? "yes" : "no"}</td></tr>
        <tr><td style="padding:8px;border:1px solid #e0ddd7;font-weight:600;background:#f9f7f3;">UTM / ref</td><td style="padding:8px;border:1px solid #e0ddd7;white-space:pre-wrap;">${escapeHtml(utm || "-")}</td></tr>
      </table>
    </body></html>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: "GenMyō <noreply@genmyo.ai>",
        to: ["hello@genmyo.ai"],
        reply_to: email,
        subject,
        html,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      console.error("business-pilot Resend error:", JSON.stringify(data));
      return response.status(502).json({ ok: false, error: "Email send failed" });
    }

    const bookingUrl = (process.env.PILOT_BOOKING_URL || "").trim();
    return response.status(200).json({
      ok: true,
      booking_url: bookingUrl || null,
    });
  } catch (error: any) {
    console.error("business-pilot failed:", error);
    return response.status(500).json({ ok: false, error: error.message || "Failed" });
  }
}
