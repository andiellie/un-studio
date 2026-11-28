import type { Metadata } from "next";

// Public URL of the site. Set NEXT_PUBLIC_SITE_URL once there's a custom domain.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://un-studio-543.netlify.app";
export const SITE_NAME = "unstudio";
export const LOCALE = "es_MX";

// Default share image (public/og.jpg, 1200x630): wordmark above four projects.
export const DEFAULT_OG_IMAGE = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "unstudio: mobiliario de autor, branding y presencia digital",
};

type PageMetadataInput = {
  // Page title. The root layout's template appends " | unstudio".
  title: string;
  // About 140-160 characters: what the page offers and why to click.
  description: string;
  // Route path, e.g. "/about". Used for the canonical URL and og:url.
  path: string;
  image?: { url: string; width?: number; height?: number; alt: string };
  // Set the title verbatim, without the template (the home page).
  absoluteTitle?: boolean;
  noIndex?: boolean;
};

// Complete metadata for one route. Next merges metadata shallowly: a page's
// `openGraph` replaces the layout's whole object. So every page builds its
// own full Open Graph and Twitter block here, and none is left without an
// image, URL or description.
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  absoluteTitle = false,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: LOCALE,
      siteName: SITE_NAME,
      url: path,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
