import type { MetadataRoute } from "next";
import { routeSlugs } from "./site-data";

const baseUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://shraddhaphysiocare.vercel.app");

function sitemapEntry(url: string, priority: number, changeFrequency: "weekly" | "monthly") {
  return {
    url,
    changeFrequency,
    priority,
    alternates: {
      languages: {
        "en-IN": `${url}?lang=en`,
        "gu-IN": `${url}?lang=gu`,
      },
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    sitemapEntry(new URL("/", baseUrl).toString(), 1, "monthly"),
    ...routeSlugs.map((segments) => ({
      ...sitemapEntry(
        new URL(`/${segments.join("/")}`, baseUrl).toString(),
        segments.length === 1 ? 0.8 : 0.6,
        segments.length === 2 ? "monthly" : "weekly",
      ),
    })),
    sitemapEntry(new URL("/book-appointment", baseUrl).toString(), 0.9, "monthly"),
  ];
}
