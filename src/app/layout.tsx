import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import SectionNav from "@/components/layout/SectionNav";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
import { DEFAULT_OG_IMAGE, LOCALE, SITE_NAME, SITE_URL } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const DEFAULT_DESCRIPTION =
  "unstudio es un estudio creativo de mobiliario de autor, identidad de marca, packaging y presencia digital. Diseñamos con criterio, del boceto a la entrega.";

// Defaults for every route. Pages override title, description, canonical
// and the full openGraph/twitter blocks through pageMetadata() (lib/seo.ts).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: `${SITE_NAME} · Estudio de mobiliario, branding y presencia digital`,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: LOCALE,
    siteName: SITE_NAME,
    url: "/",
    title: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    images: [{ url: DEFAULT_OG_IMAGE.url, alt: DEFAULT_OG_IMAGE.alt }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full scroll-smooth antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col overflow-x-clip">
        <Header />
        <SectionNav />
        <main className="mx-auto min-h-[150vh] w-full max-w-screen-2xl flex-1 px-4 py-24 sm:px-8 sm:py-32">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
