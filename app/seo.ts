import type { Metadata } from "next";
import type { Bilingual, Language } from "./site-data";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://shraddhaphysiocare.vercel.app";
const socialImage = "/opengraph-image";

export async function resolvePageLanguage(
  searchParams: Promise<Record<string, string | string[] | undefined>>,
): Promise<Language> {
  return (await searchParams).lang === "en" ? "en" : "gu";
}

export function localizedPageUrl(path: string, language: Language) {
  const url = new URL(path, siteUrl);
  url.searchParams.set("lang", language);
  return url.toString();
}

export function createPageMetadata({
  path,
  language,
  title,
  description,
  type = "website",
}: {
  path: string;
  language: Language;
  title: Bilingual;
  description: Bilingual;
  type?: "website" | "article";
}): Metadata {
  const canonical = new URL(path, siteUrl).toString();
  const pageTitle = title[language];
  const pageDescription = description[language];

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: {
      canonical,
      languages: {
        "en-IN": localizedPageUrl(path, "en"),
        "gu-IN": localizedPageUrl(path, "gu"),
      },
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      type,
      url: localizedPageUrl(path, language),
      locale: language === "en" ? "en_IN" : "gu_IN",
      alternateLocale: [language === "en" ? "gu_IN" : "en_IN"],
      images: [{
        url: socialImage,
        width: 1200,
        height: 630,
        alt: "Shraddha Physio Care in Kheralu, Gujarat",
      }],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [socialImage],
    },
  };
}
