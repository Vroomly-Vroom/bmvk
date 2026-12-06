"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { site } from "@/content/site";
import { buttonClass } from "@/components/ui/Button";

type Errors = Partial<Record<"name" | "phone" | "message", string>>;

const reasons = ["Admission enquiry", "Plan a visit", "Volunteering", "Donation or CSR", "Hiring our alumni", "Something else"];

/**
 * Front-end only: opens the visitor's email app with the message filled in.
 * To send directly later, post the same fields to a form service.
 */
export function EnquiryForm({ defaultReason = reasons[0] }: { defaultReason?: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const errs: Errors = {};
    if (!v("name")) errs.name = "Please enter your name.";
    if (!/^[+\d][\d\s-]{7,}$/.test(v("phone"))) errs.phone = "Please enter a phone number we can call.";
    if (!v("message")) errs.message = "Please write a short message.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    const body = [
      `Name: ${v("name")}`,
      `Phone: ${v("phone")}`,
      v("email") ? `Email: ${v("email")}` : null,
      v("age") ? `Child's age: ${v("age")}` : null,
      "",
      v("message"),
    ]
      .filter((x) => x !== null)
      .join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`${v("reason")} — ${v("name")}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div role="status" className="bg-sky-soft p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-teal" aria-hidden="true" />
        <h3 className="mt-4 text-2xl">Thank you!</h3>
        <p className="mt-2 text-muted">
          Your email app should now be open with your message. Press send, and we will reply soon. You can also call us on{" "}
          <a href={site.phoneHref} className="font-semibold text-teal underline">
            {site.phone}
          </a>
          .
        </p>
        <button type="button" onClick={() => setSent(false)} className="mt-6 font-semibold text-teal underline underline-offset-4">
          Write another message
        </button>
      </div>
    );
  }

  const field = "mt-1.5 block w-full border-2 border-sky bg-white px-4 py-3 text-base text-charcoal transition placeholder:text-[#7a858d] focus:border-teal focus:outline-none focus-visible:outline-none focus:ring-4 focus:ring-sky";
  const label = "font-[family-name:var(--font-heading)] text-[0.95rem] font-semibold text-teal-deep";
  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 text-sm font-semibold text-[#a3302a]">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className={label}>
          Your name <span aria-hidden="true" className="text-[#a3302a]">*</span>
        </label>
        <input id="name" name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} className={field} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="phone" className={label}>
          Phone number <span aria-hidden="true" className="text-[#a3302a]">*</span>
        </label>
        <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} className={field} />
        {err("phone")}
      </div>
      <div>
        <label htmlFor="email" className={label}>
          Email <span className="font-normal text-muted">(optional)</span>
        </label>
        <input id="email" name="email" type="email" autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="age" className={label}>
          Child&apos;s age <span className="font-normal text-muted">(if applying)</span>
        </label>
        <input id="age" name="age" inputMode="numeric" className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="reason" className={label}>
          I would like to…
        </label>
        <select id="reason" name="reason" defaultValue={defaultReason} className={field}>
          {reasons.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className={label}>
          Message <span aria-hidden="true" className="text-[#a3302a]">*</span>
        </label>
        <textarea id="message" name="message" rows={5} required aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} className={field} />
        {err("message")}
      </div>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          <span aria-hidden="true">*</span> Required. We use your details only to reply to you.
        </p>
        <button type="submit" className={buttonClass("primary")}>
          <Send className="h-4 w-4" aria-hidden="true" />
          Send enquiry
        </button>
      </div>
    </form>
  );
}
