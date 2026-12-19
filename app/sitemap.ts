import type { MetadataRoute } from "next";
import { routeSlugs } from "./site-data";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://shraddhaphysiocare.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: baseUrl, changeFrequency: "monthly", priority: 1 },
    ...routeSlugs.map((segments) => ({
      url: `${baseUrl}/${segments.join("/")}`,
      changeFrequency: segments.length === 2 ? ("monthly" as const) : ("weekly" as const),
      priority: segments.length === 1 ? 0.8 : 0.6,
    })),
    { url: `${baseUrl}/book-appointment`, changeFrequency: "monthly", priority: 0.9 },
  ];
}
