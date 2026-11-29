import { services } from "@/data/services";
import { escapeHtml } from "@/lib/html";
import type { ContactFormData } from "@/lib/validations";

export type ContactSubmission = Omit<ContactFormData, "website">;

type AnsweredQuestion = { label: string; text: string };
type ServiceSection = { title: string; answers: AnsweredQuestion[] };

export type ContactEmail = { subject: string; text: string; html: string };

// Chosen services in catalog order, each with its answered questions.
// Both renderers below read this one model, so text and HTML never drift.
function toServiceSections(submission: ContactSubmission): ServiceSection[] {
  return services
    .filter((service) => submission.services.includes(service.id))
    .map((service) => ({
      title: service.title,
      answers: service.questions
        .map((question) => {
          const value = submission.answers[service.id]?.[question.id];
          const text = Array.isArray(value) ? value.join(", ") : (value ?? "");
          return { label: question.label, text };
        })
        .filter((answer) => answer.text),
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
      ...section.answers.map((answer) => `${answer.label} ${answer.text}`),
      "",
    ]),
    "Mensaje:",
    submission.message,
  ].join("\n");
}

function renderHtml(submission: ContactSubmission, sections: ServiceSection[], serviceNames: string) {
  const name = escapeHtml(submission.name);
  const email = escapeHtml(submission.email);

  const sectionsHtml = sections
    .map(
      (section) => `
        <h3 style="margin:20px 0 6px">${escapeHtml(section.title)}</h3>
        ${section.answers
          .map((answer) => `<p style="margin:0"><strong>${escapeHtml(answer.label)}</strong> ${escapeHtml(answer.text)}</p>`)
          .join("")}`,
    )
    .join("");

  return `
    <div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#111">
      <h2 style="margin:0 0 16px">Nuevo proyecto de ${name}</h2>
      <p style="margin:0"><strong>Nombre:</strong> ${name}</p>
      <p style="margin:0"><strong>Correo:</strong> <a href="mailto:${email}">${email}</a></p>
      <p style="margin:0 0 16px"><strong>Servicios:</strong> ${escapeHtml(serviceNames)}</p>
      ${sectionsHtml}
      <h3 style="margin:20px 0 6px">Mensaje</h3>
      <p style="margin:0;white-space:pre-wrap">${escapeHtml(submission.message)}</p>
    </div>`;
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
