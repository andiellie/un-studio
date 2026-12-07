import { isQuestionShown, services } from "@/data/services";
import { escapeHtml } from "@/lib/html";
import { SITE_URL } from "@/lib/seo";
import type { ContactFormData } from "@/lib/validations";

export type ContactSubmission = Omit<ContactFormData, "website">;

type AnsweredQuestion = { label: string; values: string[] };
type ServiceSection = { title: string; subtitle: string; answers: AnsweredQuestion[] };

export type ContactEmail = { subject: string; text: string; html: string };

// Chosen services in catalog order, each with its answered questions.
// Both renderers below read this one model, so text and HTML never drift.
function toServiceSections(submission: ContactSubmission): ServiceSection[] {
  return services
    .filter((service) => submission.services.includes(service.id))
    .map((service) => ({
      title: service.title,
      subtitle: service.subtitle,
      answers: service.questions
        // Skip follow-ups that no longer apply (e.g. "¿cuál?" after leaving "otro").
        .filter((question) => isQuestionShown(question, submission.answers[service.id]))
        .map((question) => {
          const value = submission.answers[service.id]?.[question.id];
          const values = (Array.isArray(value) ? value : [value ?? ""]).filter(Boolean);
          return { label: question.label, values };
        })
        .filter((answer) => answer.values.length > 0),
    }));
}

function renderText(submission: ContactSubmission, sections: ServiceSection[], serviceNames: string) {
  return [
    `Nombre: ${submission.name}`,
    `Correo: ${submission.email}`,
    `Servicios: ${serviceNames}`,
    "",
    ...sections.flatMap((section) => [
      `— ${section.title}`,
      ...section.answers.map((answer) => `${answer.label} ${answer.values.join(", ")}`),
      "",
    ]),
    "Mensaje:",
    submission.message,
  ].join("\n");
}

// Email clients ignore <style> and web fonts unevenly, so the layout is
// tables with inline styles. Georgia italic stands in for Instrument Serif.
const SANS = "Helvetica,Arial,sans-serif";
const SERIF = "Georgia,'Times New Roman',serif";
// Same pastels as the pills on /about (components/about/StampPills.tsx).
// White logo on the black header. Email needs an absolute, public URL, so this
// only shows once public/logos/unstudio-email.png is deployed.
const LOGO_URL = `${SITE_URL}/logos/unstudio-email.png`;
const PILL_COLORS = ["#FFF3A3", "#FFD1E8", "#CDE9FF", "#DDF5C2", "#E6DAFF", "#FFDDC2"];

function pill(text: string, color: string) {
  return `<span style="display:inline-block;margin:0 6px 6px 0;padding:6px 14px;border-radius:999px;background:${color};font-family:${SANS};font-size:14px;line-height:1.2;color:#000">${escapeHtml(text)}</span>`;
}

function renderHtml(submission: ContactSubmission, sections: ServiceSection[], serviceNames: string) {
  const name = escapeHtml(submission.name);
  const email = escapeHtml(submission.email);
  const replyHref = `mailto:${encodeURIComponent(submission.email)}?subject=${encodeURIComponent("Tu proyecto con unstudio")}`;
  let colorIndex = 0;
  const nextColor = () => PILL_COLORS[colorIndex++ % PILL_COLORS.length];

  const sectionsHtml = sections
    .map(
      (section, i) => `
        <tr><td style="padding:32px 40px 0">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #000">
            <tr><td style="padding-top:20px">
              <span style="font-family:${SERIF};font-style:italic;font-size:16px;color:#777">0${i + 1}</span>
              <h2 style="margin:4px 0 0;font-family:${SANS};font-size:24px;font-weight:600;letter-spacing:-0.5px;color:#000">${escapeHtml(section.title)}</h2>
              <p style="margin:2px 0 0;font-family:${SERIF};font-style:italic;font-size:16px;color:#777">${escapeHtml(section.subtitle)}</p>
            </td></tr>
            ${section.answers
              .map(
                (answer) => `
            <tr><td style="padding-top:20px">
              <p style="margin:0 0 8px;font-family:${SERIF};font-style:italic;font-size:15px;color:#555">${escapeHtml(answer.label)}</p>
              <div>${answer.values.map((value) => pill(value, nextColor())).join("")}</div>
            </td></tr>`,
              )
              .join("")}
          </table>
        </td></tr>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nuevo proyecto de ${name}</title></head>
<body style="margin:0;padding:0;background:#f2f2f2">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f2f2f2">
    <tr><td align="center" style="padding:32px 12px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#fff;border-radius:16px;overflow:hidden">

        <tr><td style="background:#000;padding:22px 40px">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
            <td><img src="${LOGO_URL}" width="104" height="40" alt="unstudio" style="display:block;border:0;width:104px;height:auto;font-family:${SANS};font-size:22px;font-weight:700;color:#fff"></td>
            <td align="right" style="font-family:${SERIF};font-style:italic;font-size:16px;color:#bbb">nuevo proyecto</td>
          </tr></table>
        </td></tr>

        <tr><td style="padding:40px 40px 0">
          <p style="margin:0;font-family:${SERIF};font-style:italic;font-size:16px;color:#777">alguien quiere trabajar con ustedes</p>
          <h1 style="margin:8px 0 0;font-family:${SANS};font-size:36px;line-height:1.1;font-weight:600;letter-spacing:-1px;color:#000">${name}</h1>
          <p style="margin:12px 0 0;font-family:${SANS};font-size:16px"><a href="mailto:${email}" style="color:#000">${email}</a></p>
          <p style="margin:8px 0 0;font-family:${SANS};font-size:15px;color:#555">${escapeHtml(serviceNames)}</p>
          <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:24px"><tr>
            <td style="border-radius:999px;background:#000">
              <a href="${replyHref}" style="display:inline-block;padding:14px 28px;font-family:${SANS};font-size:15px;font-weight:600;color:#fff;text-decoration:none">Responder a ${name} &rarr;</a>
            </td>
          </tr></table>
        </td></tr>

        ${sectionsHtml}

        <tr><td style="padding:32px 40px 0">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #000">
            <tr><td style="padding-top:20px">
              <p style="margin:0 0 12px;font-family:${SERIF};font-style:italic;font-size:15px;color:#555">su mensaje</p>
              <p style="margin:0;padding:20px 24px;background:#f5f5f5;border-radius:12px;font-family:${SANS};font-size:16px;line-height:1.55;color:#000;white-space:pre-wrap">${escapeHtml(submission.message)}</p>
            </td></tr>
          </table>
        </td></tr>

        <tr><td style="padding:40px 40px 32px">
          <p style="margin:0;font-family:${SANS};font-size:12px;color:#999">Enviado desde el formulario de contacto de unstudio. Responde a este correo para escribirle directo a ${name}.</p>
        </td></tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

// Pure function: same submission in, same email out. Easy to unit test.
export function buildContactEmail(submission: ContactSubmission): ContactEmail {
  const sections = toServiceSections(submission);
  const serviceNames = sections.map((section) => section.title).join(", ");
  return {
    subject: `Nuevo proyecto: ${submission.name} (${serviceNames})`,
    text: renderText(submission, sections, serviceNames),
    html: renderHtml(submission, sections, serviceNames),
  };
}
