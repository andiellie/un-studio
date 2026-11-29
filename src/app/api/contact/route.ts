import { z } from "zod";
import { sendContactEmail } from "@/lib/contact/send";
import { contactSchema, type ContactResponse } from "@/lib/validations";

const reply = (body: ContactResponse, status = 200) => Response.json(body, { status });

const STATUS_BY_REASON = { "missing-api-key": 500, "provider-error": 502 } as const;

// HTTP only: parse, validate, delegate the email, map the result to a status.
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return reply({ ok: false }, 400);
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return reply({ ok: false, errors: z.flattenError(parsed.error).fieldErrors }, 400);
  }

  const { website, ...submission } = parsed.data;

  // Honeypot filled in: it's a bot. Answer ok so it doesn't retry, but drop it.
  if (website) return reply({ ok: true });

  const result = await sendContactEmail(submission);
  return result.sent ? reply({ ok: true }) : reply({ ok: false }, STATUS_BY_REASON[result.reason]);
}
