import { z } from "zod";

export const contactFields = {
  name: { label: "Name", maxLength: 100 },
  email: { label: "Email", maxLength: 255 },
  message: { label: "Message", maxLength: 2000 },
} as const;

export const contactFeedback = {
  nameRequired: "Please enter your name",
  emailInvalid: "Please enter a valid email",
  messageRequired: "Please enter a message",
  failed: "Something went wrong. Please try again.",
  tooMany: "Too many messages — please try again later.",
  received: "Thanks — message received.",
  reply: "I'll get back to you soon.",
  sending: "Sending…",
  send: "Send",
} as const;

export const contactSchema = z.object({
  name: z.string().trim().min(1, contactFeedback.nameRequired).max(contactFields.name.maxLength),
  email: z.string().trim().email(contactFeedback.emailInvalid).max(contactFields.email.maxLength),
  message: z
    .string()
    .trim()
    .min(1, contactFeedback.messageRequired)
    .max(contactFields.message.maxLength),
});
export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;
export type ContactErrors = Partial<Record<ContactField | "form", string>>;
export type ContactResult = { ok: true } | { ok: false; error: string };

export function isContactField(value: unknown): value is ContactField {
  return value === "name" || value === "email" || value === "message";
}
