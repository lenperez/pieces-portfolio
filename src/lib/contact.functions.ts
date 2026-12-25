import { createServerFn } from "@tanstack/react-start";
import { contactSchema, contactFeedback, type ContactResult } from "./contact.schema";

export const sendContact = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => contactSchema.parse(d))
  .handler(async ({ data }): Promise<ContactResult> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    const { count } = await supabaseAdmin
      .from("contact_submissions")
      .select("id", { count: "exact", head: true })
      .eq("email", data.email)
      .gte("created_at", since);
    if ((count ?? 0) >= 3) return { ok: false, error: contactFeedback.tooMany };
    const { error } = await supabaseAdmin.from("contact_submissions").insert(data);
    if (error) {
      console.error(error);
      return { ok: false, error: contactFeedback.failed };
    }
    // TODO: Add owner email notification after a successful insert when delivery is configured.
    // TODO: For external hosting, connect this handler to an independently managed server-side data service.
    return { ok: true };
  });
