// Local preview of the contact email, filled with sample client answers.
// Run: npx tsx watch scripts/email-preview.ts  → http://localhost:4000
// It restarts on every save to src/lib/contact/email.ts, so just reload.
import { createServer } from "node:http";
import { buildContactEmail, type ContactSubmission } from "../src/lib/contact/email";

const sample: ContactSubmission = {
  name: "Mariana López",
  email: "mariana@cafebotanico.mx",
  services: ["identidad-de-marca", "redes-y-contenido"],
  answers: {
    "identidad-de-marca": {
      etapa: "es nueva",
      rubro: "otro",
      "rubro-otro": "cafetería y tienda de plantas",
      entregables: ["estrategia", "diseño de piezas / producto"],
      referencias: "Blue Bottle, Aesop",
    },
    "redes-y-contenido": {
      redes: ["instagram", "tiktok"],
      alcance: ["estrategia", "fotografía", "video / reels"],
      modalidad: "acompañamiento mensual",
      cuenta: "@cafebotanico",
    },
  },
  message:
    "Hola! Abrimos en marzo en Torreón y queremos una marca que se sienta cálida y un poco rara, nada genérico.\nTenemos el local casi listo.",
};

const PORT = 4000;
createServer((req, res) => {
  const email = buildContactEmail(sample);
  if (req.url === "/text") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(`Asunto: ${email.subject}\n\n${email.text}`);
    return;
  }
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(email.html);
}).listen(PORT, () => console.log(`Email preview: http://localhost:${PORT}  (plain text: /text)`));
