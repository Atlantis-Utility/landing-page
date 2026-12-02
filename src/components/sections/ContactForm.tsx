"use client";

import { CheckCircle } from "@phosphor-icons/react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, useTransition, type FormEvent, type HTMLInputAutoCompleteAttribute } from "react";
import { sendContact } from "@/app/contact-us/actions";
import { buttonClass } from "@/components/ui/ButtonLink";
import { readContact, topics, validate, type Errors, type Field } from "@/lib/contact";
import { business } from "@/lib/site";

// In display order, so a failed submit focuses the first problem on the page.
const inputs: {
  name: Field;
  label: string;
  type: "text" | "tel" | "email";
  autoComplete: HTMLInputAutoCompleteAttribute;
  placeholder?: string;
}[] = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name" },
  { name: "business", label: "Business name", type: "text", autoComplete: "organization" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "city", label: "City and state", type: "text", autoComplete: "address-level2", placeholder: "Ventura, CA" },
];

// Checked here as the visitor types, then sent by the sendContact server
// action, which checks again and emails the business inbox through Resend.
export function ContactForm() {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<{ kind: "sent" | "error"; text: string } | null>(null);
  const [pending, startTransition] = useTransition();
  const sentHeading = useRef<HTMLHeadingElement>(null);
  const sent = status?.kind === "sent";

  // Move focus to the confirmation so keyboard and screen reader users land on it.
  useEffect(() => {
    if (sent) sentHeading.current?.focus();
  }, [sent]);

  const fieldId = (name: string) => `${id}-${name}`;
  const errorId = (name: Field) => `${id}-${name}-error`;

  const checkField = (name: Field, form: HTMLFormElement | null) => {
    if (!form) return;
    const next = validate(readContact(new FormData(form)));
    setErrors((prev) => ({ ...prev, [name]: next[name] }));
  };

  const focusFirst = (form: HTMLFormElement, errs: Errors) => {
    const first = inputs.find((input) => errs[input.name]);
    if (first) form.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
    return Boolean(first);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const next = validate(readContact(data));
    setErrors(next);
    setStatus(null);
    if (focusFirst(form, next)) return;

    startTransition(async () => {
      const result = await sendContact(data).catch(() => null);
      if (result?.ok) {
        const name = readContact(data).name.split(" ")[0];
        // For a "form submitted" conversion trigger in Google Tag Manager.
        // The form sends without a page load, so GTM can't see it otherwise.
        // No personal details go to the data layer.
        const w = window as Window & { dataLayer?: object[] };
        (w.dataLayer ??= []).push({ event: "generate_lead", form: "contact", topic: readContact(data).topic || undefined });
        form.reset();
        setStatus({ kind: "sent", text: name });
        return;
      }
      if (result?.errors) {
        setErrors(result.errors);
        focusFirst(form, result.errors);
      }
      setStatus({
        kind: "error",
        text:
          result?.message ??
          `We couldn’t send your message right now. Please call ${business.phone.display} or email ${business.email}.`,
      });
    });
  };

  const label = "block text-small font-bold text-ink";
  const control =
    "mt-2 block w-full rounded-lg border border-line bg-canvas px-4 text-body-sm text-ink transition-colors placeholder:text-ink/60 hover:border-line-strong focus-visible:border-brand focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-brand aria-[invalid=true]:border-brand-strong";
  const errorText = "mt-2 text-small text-brand-strong";
  const inlineLink = "font-medium text-brand-strong underline underline-offset-4 hover:no-underline";

  if (sent) {
    return (
      <div className="flex flex-col items-center px-2 py-6 text-center motion-safe:animate-[sms-in_0.5s_cubic-bezier(0.22,1,0.36,1)]">
        <span className="flex size-16 items-center justify-center rounded-full bg-brand-gradient text-on-dark">
          <CheckCircle size={34} weight="bold" aria-hidden="true" />
        </span>
        <h3 ref={sentHeading} tabIndex={-1} className="mt-6 font-display text-title-lg font-bold outline-none">
          Thank you{status.text ? `, ${status.text}` : ""}. Your message has been sent.
        </h3>
        <p className="mt-3 max-w-[26rem] text-body text-ink/80">
          Someone from the Atlantis team will get back to you shortly.
        </p>
        <p className="mt-6 text-body-sm">
          Need us sooner? Call{" "}
          <a href={`tel:${business.phone.tel}`} className={inlineLink}>
            {business.phone.display}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus(null)}
          className={`${buttonClass("outline-brand")} mt-8 px-8`}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-busy={pending} className="grid gap-6 sm:grid-cols-2">
      {/* Spam trap: hidden from people and screen readers; bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={fieldId("company_website")}>Leave this empty</label>
        <input id={fieldId("company_website")} name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {inputs.map((input) => (
        <div key={input.name} className={input.name === "city" ? "sm:col-span-2" : undefined}>
          <label htmlFor={fieldId(input.name)} className={label}>
            {input.label}
          </label>
          <input
            id={fieldId(input.name)}
            name={input.name}
            type={input.type}
            autoComplete={input.autoComplete}
            placeholder={input.placeholder}
            required
            aria-invalid={Boolean(errors[input.name])}
            aria-describedby={errors[input.name] ? errorId(input.name) : undefined}
            onBlur={(e) => checkField(input.name, e.currentTarget.form)}
            className={`${control} h-12`}
          />
          {errors[input.name] && (
            <p id={errorId(input.name)} className={errorText}>
              {errors[input.name]}
            </p>
          )}
        </div>
      ))}

      <div className="sm:col-span-2">
        <label htmlFor={fieldId("topic")} className={label}>
          What do you need help with?
        </label>
        <select id={fieldId("topic")} name="topic" defaultValue="" className={`${control} h-12 cursor-pointer`}>
          <option value="">Please choose one</option>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <label htmlFor={fieldId("message")} className={label}>
          Tell us how we can help (optional)
        </label>
        <textarea
          id={fieldId("message")}
          name="message"
          rows={4}
          placeholder="A line or two is plenty"
          className={`${control} resize-y py-3`}
        />
      </div>

      <div className="flex flex-col gap-4 text-center sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className={`${buttonClass()} w-full disabled:cursor-wait disabled:opacity-60`}
        >
          {pending ? "Sending…" : "Send message"}
        </button>
        <p className="text-body-sm">
          Urgent? Call{" "}
          <a href={`tel:${business.phone.tel}`} className={inlineLink}>
            {business.phone.display}
          </a>{" "}
          instead.
        </p>
      </div>

      <p className="text-center text-small sm:col-span-2">
        By sending this, you agree {business.legalName} may contact you about your inquiry. Opt out
        any time. See our{" "}
        <Link href="/privacy-policy" className={inlineLink}>
          Privacy Policy
        </Link>{" "}
        and{" "}
        <Link href="/terms-and-conditions" className={inlineLink}>
          Terms &amp; Conditions
        </Link>
        .
      </p>

      <p
        role={status?.kind === "error" ? "alert" : "status"}
        className={`text-body-sm font-bold sm:col-span-2 empty:hidden ${
          status?.kind === "error" ? "text-brand-strong" : "text-ink"
        }`}
      >
        {status?.text}
      </p>
    </form>
  );
}
