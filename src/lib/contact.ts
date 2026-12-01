// The contact form's fields and rules, shared by the form (instant feedback)
// and the server action (the check that counts).

export type Field = "name" | "business" | "phone" | "email" | "city";
export type Errors = Partial<Record<Field, string>>;

export const topics = ["Business Phone Systems", "Managed IT", "Cybersecurity", "Security Cameras", "Something else"];

export const limits = { short: 200, message: 5000 } as const;

export type ContactData = Record<Field | "topic" | "message", string>;

export function readContact(data: FormData): ContactData {
  const get = (k: string, max: number) => String(data.get(k) ?? "").trim().slice(0, max);
  return {
    name: get("name", limits.short),
    business: get("business", limits.short),
    phone: get("phone", limits.short),
    email: get("email", limits.short),
    city: get("city", limits.short),
    topic: get("topic", limits.short),
    message: get("message", limits.message),
  };
}

export function validate(c: ContactData): Errors {
  const errors: Errors = {};
  if (!c.name) errors.name = "Enter your name so we know who to reply to.";
  if (!c.business) errors.business = "Enter your business name.";
  if (!c.phone) errors.phone = "Enter a phone number so we can reach you.";
  else if (c.phone.replace(/\D/g, "").length < 7) errors.phone = "Enter a phone number like (805) 658-2329.";
  if (!c.email) errors.email = "Enter your email address so we can reply.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email)) errors.email = "Enter an email address like name@company.com.";
  if (!c.city) errors.city = "Enter your city and state, like Ventura, CA.";
  return errors;
}

export type SendResult = { ok: true } | { ok: false; errors?: Errors; message: string };
