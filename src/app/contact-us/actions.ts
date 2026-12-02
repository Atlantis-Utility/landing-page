"use server";

import { headers } from "next/headers";
import { readContact, validate, type ContactData, type SendResult } from "@/lib/contact";
import { business } from "@/lib/site";

// Sends the contact form to the business inbox through Resend
// (https://resend.com/docs/api-reference/emails/send-email).
//
// Environment (server only, never exposed to the browser):
//   RESEND_API_KEY      required, from resend.com/api-keys
//   CONTACT_FROM_EMAIL  a sender on a domain verified in Resend,
//                       e.g. "Atlantis Website <website@atlantisutility.com>"
//   CONTACT_TO_EMAIL    where enquiries go (default: the business email);
//                       comma-separate several addresses
//   CONTACT_NOTIFY_EMAILS  optional, comma-separated admins who get a
//                       separate "new submission" alert, so a form isn't
//                       missed in a busy shared inbox. Used as the fallback
//                       when the ERP list below can't be reached.
//   FORM_RECIPIENTS_URL    optional, the ERP endpoint that returns the alert
//   FORM_RECIPIENTS_TOKEN  list admins manage in the ERP, and its shared secret

const fallback = `Please call ${business.phone.display} or email ${business.email}.`;

// A light per-visitor limit against floods. It lives in this server's
// memory, so it resets on deploy and isn't shared between instances.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const hits = (recent.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (hits.length >= MAX_PER_WINDOW) return true;
  hits.push(now);
  recent.set(key, hits);
  if (recent.size > 5000) recent.clear();
  return false;
}

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);

function rows(c: ContactData): [string, string][] {
  const list: [string, string][] = [
    ["Name", c.name],
    ["Business", c.business],
    ["Phone", c.phone],
    ["Email", c.email],
    ["City and state", c.city],
    ["Needs help with", c.topic],
  ];
  return list.filter(([, v]) => v);
}

function emailText(c: ContactData) {
  return [...rows(c).map(([k, v]) => `${k}: ${v}`), "", c.message || "(No message)"].join("\n");
}

const emailList = (value: string | undefined) =>
  (value ?? "").split(",").map((s) => s.trim()).filter(Boolean);

const looksLikeEmail = (s: unknown): s is string => typeof s === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

// Who gets the admin alert. The ERP holds the list so admins can be added
// or removed there without a redeploy; the env list covers an ERP outage.
async function alertRecipients(): Promise<string[]> {
  const fallbackList = emailList(process.env.CONTACT_NOTIFY_EMAILS);
  const url = process.env.FORM_RECIPIENTS_URL;
  const token = process.env.FORM_RECIPIENTS_TOKEN;
  if (!url || !token) return fallbackList;

  try {
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
      signal: AbortSignal.timeout(3_000),
    });
    if (!res.ok) throw new Error(`status ${res.status}`);
    const body: unknown = await res.json();
    const emails = (body as { emails?: unknown })?.emails;
    if (!Array.isArray(emails)) throw new Error("response has no emails array");
    // An empty list is respected: it means every admin was switched off.
    return emails.filter(looksLikeEmail);
  } catch (err) {
    console.error("Contact form: ERP recipient list unavailable, using CONTACT_NOTIFY_EMAILS", err);
    return fallbackList;
  }
}

function emailHtml(c: ContactData, intro = "New enquiry from the website contact form.") {
  const table = rows(c)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#5c5c5c;vertical-align:top">${k}</td><td style="padding:6px 0;color:#161210"><strong>${escape(v)}</strong></td></tr>`,
    )
    .join("");
  const message = c.message ? escape(c.message).replace(/\n/g, "<br>") : "<em>No message</em>";
  return `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#161210">
<p style="margin:0 0 16px">${intro}</p>
<table style="border-collapse:collapse">${table}</table>
<p style="margin:20px 0 6px;color:#5c5c5c">Message</p>
<p style="margin:0">${message}</p>
</div>`;
}

export async function sendContact(formData: FormData): Promise<SendResult> {
  // Hidden field people never see; bots fill it in. Pretend it worked.
  if (String(formData.get("company_website") ?? "")) return { ok: true };

  const c = readContact(formData);
  const errors = validate(c);
  if (Object.keys(errors).length) {
    return { ok: false, errors, message: "Check the highlighted fields and try again." };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return { ok: false, message: `You’ve sent several messages in a short time. ${fallback}` };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = emailList(process.env.CONTACT_TO_EMAIL || business.email);
  if (!apiKey || !from) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_FROM_EMAIL is not set.");
    return { ok: false, message: `We couldn’t send your message right now. ${fallback}` };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to,
        reply_to: c.email,
        subject: `Website enquiry from ${c.name}, ${c.business}${c.topic ? ` (${c.topic})` : ""}`,
        text: emailText(c),
        html: emailHtml(c),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("Contact form: Resend returned", res.status, await res.text());
      return { ok: false, message: `We couldn’t send your message right now. ${fallback}` };
    }
  } catch (err) {
    console.error("Contact form: request to Resend failed", err);
    return { ok: false, message: `We couldn’t send your message right now. ${fallback}` };
  }

  // The enquiry has reached the inbox, so a failed alert is only logged
  // and never shown to the visitor.
  const notify = await alertRecipients();
  if (notify.length) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to: notify,
          reply_to: c.email,
          subject: `New website form submission: ${c.name}, ${c.business}`,
          text: `Someone submitted the website contact form. It was also sent to ${to.join(", ")}.\n\n${emailText(c)}`,
          html: emailHtml(
            c,
            `Someone submitted the website contact form. It was also sent to <strong>${escape(to.join(", "))}</strong>.`,
          ),
        }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) console.error("Contact form: admin alert failed", res.status, await res.text());
    } catch (err) {
      console.error("Contact form: admin alert request failed", err);
    }
  }

  return { ok: true };
}
