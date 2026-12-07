import { Resend } from "resend";
import { buildContactEmail, type ContactSubmission } from "./email";

// All delivery settings in one place, read from the environment.
const config = {
  apiKey: process.env.RESEND_API_KEY,
  // Where form submissions go: one or more addresses, comma-separated.
  // Add gastaldimx@gmail.com once a domain is verified in Resend (test mode
  // only delivers to the account owner, samanthafr23@gmail.com).
  to: (process.env.CONTACT_TO ?? "samanthafr23@gmail.com")
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean),
  // Until a domain is verified in Resend, only its test sender works, and
  // Resend only delivers it to the email of the Resend account owner.
  from: process.env.CONTACT_FROM ?? "unstudio <onboarding@resend.dev>",
};

export type SendResult = { sent: true } | { sent: false; reason: "missing-api-key" | "provider-error" };

export async function sendContactEmail(submission: ContactSubmission): Promise<SendResult> {
  if (!config.apiKey) {
    console.error("[contact] RESEND_API_KEY is not set; the email was not sent", submission.email);
    return { sent: false, reason: "missing-api-key" };
  }

  const { subject, text, html } = buildContactEmail(submission);
  const { error } = await new Resend(config.apiKey).emails.send({
    from: config.from,
    to: config.to,
    // Replying to the email goes straight to the person who filled the form.
    replyTo: submission.email,
    subject,
    text,
    html,
  });

  if (error) {
    console.error("[contact] Resend error", error.name, error.message);
    return { sent: false, reason: "provider-error" };
  }
  return { sent: true };
}
