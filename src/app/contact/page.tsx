import type { Metadata } from "next";
import ContactIntro from "@/components/contact/ContactIntro";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contacto: cuéntanos tu proyecto",
  description:
    "¿Tienes un proyecto de mobiliario, branding o redes? Cuéntanoslo en un formulario corto, paso a paso, o escríbenos directo por WhatsApp. Te respondemos pronto.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactIntro />;
}
