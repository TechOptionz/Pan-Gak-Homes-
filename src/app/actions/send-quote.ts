"use server";

import { validateQuote, type QuoteErrors, type QuoteRequest } from "@/lib/quote";

/* ============================================================================
   STUB — QUOTE REQUESTS ARE NOT SENT ANYWHERE YET
   ============================================================================
   The design handoff has no back end for the quote form. This server action
   checks the request and then returns success WITHOUT delivering it, so the
   form can show its confirmation state.

   Before launch, replace the marked block below with real delivery, e.g.:
     - send an email to the business (Resend, Postmark, SES, SMTP), and/or
     - write the request to a CRM or database.

   Also still to decide with the client:
     - file uploads: the form collects plans and photographs but only their
       names, sizes and types are passed here. Uploading the files needs
       storage (S3, Blob, etc.), a size and type policy, and a raised
       `serverActions.bodySizeLimit` in next.config.ts if they are posted
       through this action.
     - spam protection (honeypot, rate limit or a challenge).
     - the privacy policy the form's consent line refers to.
   ========================================================================= */

export type SendQuoteResult = { ok: true } | { ok: false; errors: QuoteErrors; message?: string };

export async function sendQuoteRequest(data: QuoteRequest): Promise<SendQuoteResult> {
  // Never trust the client: the same rules run again here.
  const errors = validateQuote(data);
  if (Object.keys(errors).length) return { ok: false, errors };

  // ---- TODO(back end): deliver the request -------------------------------
  // Nothing is sent. Replace this block with the real delivery, and return
  // { ok: false, errors: {}, message } if delivery fails.
  console.warn("[quote] sendQuoteRequest is a stub: the request was validated but NOT sent.", {
    services: data.services,
    files: data.files.length,
  });
  // ------------------------------------------------------------------------

  return { ok: true };
}
