import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { sendContact } from "@/lib/contact.functions";
import {
  contactSchema,
  contactFields,
  contactFeedback,
  isContactField,
  type ContactErrors,
} from "@/lib/contact.schema";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const send = useServerFn(sendContact);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = contactSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) {
      const errs: ContactErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (isContactField(field)) errs[field] ??= issue.message;
      }
      setErrors(errs);
      const firstInvalid = e.currentTarget.querySelector<HTMLInputElement | HTMLTextAreaElement>(
        `[name="${Object.keys(errs)[0]}"]`,
      );
      firstInvalid?.focus();
      return;
    }
    setErrors({});
    setBusy(true);
    try {
      const r = await send({ data: parsed.data });
      if (r.ok) setDone(true);
      else setErrors({ form: r.error });
    } catch {
      setErrors({ form: contactFeedback.failed });
    } finally {
      setBusy(false);
    }
  }

  if (done)
    return (
      <div role="status" className="border border-primary-foreground/40 p-8">
        <div className="font-display text-3xl font-light">{contactFeedback.received}</div>
        <p className="mt-3 opacity-80">{contactFeedback.reply}</p>
      </div>
    );

  const field =
    "mt-2 block w-full border-0 border-b border-primary-foreground/50 bg-transparent px-0 py-2 text-lg font-light text-primary-foreground placeholder:text-primary-foreground focus:border-primary-foreground";
  const label = "sr-only";
  const err = (k: keyof ContactErrors) =>
    errors[k] && (
      <p
        id={`contact-${k}-error`}
        className="mt-1 text-sm text-primary-foreground underline decoration-dotted"
      >
        {errors[k]}
      </p>
    );

  return (
    <form
      onSubmit={onSubmit}
      onChange={(event) => {
        const target = event.target;
        if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;
        const fieldName = target.name;
        if (isContactField(fieldName)) {
          setErrors((previous) => {
            const next = { ...previous };
            delete next[fieldName];
            return next;
          });
        }
      }}
      noValidate
      aria-label="Contact Len Perez"
      aria-busy={busy}
      className="space-y-6"
    >
      <label className="block">
        <span className={label}>{contactFields.name.label}</span>
        <input
          name="name"
          placeholder={contactFields.name.label}
          required
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          maxLength={contactFields.name.maxLength}
          className={field}
          autoComplete="name"
        />
      </label>
      {err("name")}
      <label className="block">
        <span className={label}>{contactFields.email.label}</span>
        <input
          name="email"
          placeholder={contactFields.email.label}
          type="email"
          required
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          maxLength={contactFields.email.maxLength}
          className={field}
          autoComplete="email"
        />
      </label>
      {err("email")}
      <label className="block">
        <span className={label}>{contactFields.message.label}</span>
        <textarea
          name="message"
          placeholder={contactFields.message.label}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          rows={5}
          maxLength={contactFields.message.maxLength}
          className={`${field} resize-none`}
        />
      </label>
      {err("message")}
      <div role="alert" className="sr-only">
        {Object.values(errors).join(". ")}
      </div>
      {err("form")}
      <Button
        variant="outline"
        type="submit"
        disabled={busy}
        className="h-auto min-h-11 border border-primary-foreground bg-transparent px-8 py-3 text-xs font-semibold uppercase tracking-widest text-primary-foreground transition-colors hover:bg-primary-foreground hover:text-primary disabled:opacity-50"
      >
        {busy ? contactFeedback.sending : contactFeedback.send}
      </Button>
    </form>
  );
}
