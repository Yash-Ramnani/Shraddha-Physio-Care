import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContentPage from "../content-page";
import {
  articles,
  conditions,
  getContentRoute,
  routeSlugs,
  treatments,
} from "../site-data";

type Props = { params: Promise<{ slug: string[] }> };

export function generateStaticParams() {
  return routeSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const path = slug.join("/");
  const key = slug[slug.length - 1];
  const condition = conditions.find((item) => item.slug === key);
  const treatment = treatments.find((item) => item.slug === key);
  const article = articles.find((item) => item.slug === key);
  const contentTitle = condition?.title ?? treatment?.title ?? article?.title;
  const title = contentTitle?.en ?? ({
    about: "About Shraddha Physio Care",
    conditions: "Physiotherapy Conditions",
    treatments: "Physiotherapy Treatments",
    "knowledge-centre": "Physiotherapy Knowledge Centre",
    gallery: "Clinic Gallery",
    contact: "Contact Shraddha Physio Care",
    "privacy-policy": "Privacy Policy",
  }[key] ?? "Shraddha Physio Care");
  const guTitle = contentTitle?.gu ?? ({
    about: "શ્રદ્ધા ફિઝિયો કેર વિશે",
    conditions: "ફિઝિયોથેરાપીની તકલીફો",
    treatments: "ફિઝિયોથેરાપી સારવાર",
    "knowledge-centre": "ફિઝિયોથેરાપી જ્ઞાન કેન્દ્ર",
    gallery: "ક્લિનિક ગેલેરી",
    contact: "શ્રદ્ધા ફિઝિયો કેરનો સંપર્ક",
    "privacy-policy": "ગોપનીયતા નીતિ",
  }[key] ?? "શ્રદ્ધા ફિઝિયો કેર");
  const description =
    condition?.intro.en ??
    treatment?.description.en ??
    article?.excerpt.en ??
    "Explore physiotherapy and rehabilitation services at Shraddha Physio Care in Kheralu, Gujarat.";
  const url = `${process.env.NEXT_PUBLIC_SITE_URL || "https://shraddhaphysiocare.vercel.app"}/${path}`;

  return {
    title: `${title} | Shraddha Physio Care`,
    description,
    alternates: {
      canonical: url,
      languages: { en: `${url}?lang=en`, gu: `${url}?lang=gu` },
    },
    openGraph: {
      title: `${title} | Shraddha Physio Care`,
      description,
      url,
      type: article ? "article" : "website",
      locale: "en_IN",
      alternateLocale: ["gu_IN"],
    },
    other: { "og:locale:alternate": "gu_IN", "x-page-title-gu": guTitle },
  };
}

export default async function ContentRoute({ params }: Props) {
  const { slug } = await params;
  const path = slug.join("/");
  if (!getContentRoute(slug[slug.length - 1])) notFound();

  const title = slug[slug.length - 1]
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return <ContentPage path={path} title={title} description="Shraddha Physio Care in Kheralu, Gujarat." />;
}
