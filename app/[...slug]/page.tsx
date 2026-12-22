import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContentPage from "../content-page";
import {
  articles,
  conditions,
  getContentRoute,
  clinic,
  isArticlePublished,
  routeSlugs,
  treatments,
} from "../site-data";
import type { Bilingual } from "../site-data";
import { createPageMetadata, localizedPageUrl, resolvePageLanguage, siteUrl } from "../seo";

type Props = {
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const staticMetadata: Record<string, { title: Bilingual; description: Bilingual }> = {
  about: {
    title: { en: "About Shraddha Physio Care in Kheralu", gu: "ખેરાલુના શ્રદ્ધા ફિઝિયો કેર વિશે" },
    description: {
      en: "Meet the physiotherapist and learn about Shraddha Physio Care, a local physiotherapy clinic in Kheralu, Gujarat.",
      gu: "ખેરાલુ, ગુજરાતના સ્થાનિક ફિઝિયોથેરાપી ક્લિનિક શ્રદ્ધા ફિઝિયો કેર અને ફિઝિયોથેરાપિસ્ટ વિશે જાણો.",
    },
  },
  conditions: {
    title: { en: "Physiotherapy Conditions in Kheralu", gu: "ખેરાલુમાં ફિઝિયોથેરાપી સંબંધિત તકલીફો" },
    description: {
      en: "Explore general information about back pain, knee pain, sports injuries and other concerns. Contact Shraddha Physio Care in Kheralu about an individual assessment.",
      gu: "પીઠ, ઘૂંટણ, રમતગમતની ઈજાઓ અને અન્ય તકલીફો વિશે સામાન્ય માહિતી મેળવો. વ્યક્તિગત મૂલ્યાંકન માટે ખેરાલુના શ્રદ્ધા ફિઝિયો કેરનો સંપર્ક કરો.",
    },
  },
  treatments: {
    title: { en: "Physiotherapy Treatments in Kheralu", gu: "ખેરાલુમાં ફિઝિયોથેરાપી સારવાર" },
    description: {
      en: "Review services featured by Shraddha Physio Care in Kheralu and discuss individual suitability with the physiotherapist.",
      gu: "ખેરાલુના શ્રદ્ધા ફિઝિયો કેર દ્વારા દર્શાવેલી સેવાઓ જુઓ અને વ્યક્તિગત યોગ્યતા અંગે ફિઝિયોથેરાપિસ્ટ સાથે ચર્ચા કરો.",
    },
  },
  "knowledge-centre": {
    title: { en: "Physiotherapy Knowledge Centre | Kheralu", gu: "ફિઝિયોથેરાપી જ્ઞાન કેન્દ્ર | ખેરાલુ" },
    description: {
      en: "Clinic-reviewed educational information about movement and physiotherapy. Articles are general and not a substitute for individual medical advice.",
      gu: "હલનચલન અને ફિઝિયોથેરાપી અંગે ક્લિનિક દ્વારા સમીક્ષિત શૈક્ષણિક માહિતી. લેખો સામાન્ય છે અને વ્યક્તિગત તબીબી સલાહનો વિકલ્પ નથી.",
    },
  },
  gallery: {
    title: { en: "Shraddha Physio Care Clinic Gallery in Kheralu", gu: "ખેરાલુના શ્રદ્ધા ફિઝિયો કેરની ગેલેરી" },
    description: {
      en: "View photographs of the clinic interior, treatment area, reception, waiting area and entrance at Shraddha Physio Care in Kheralu.",
      gu: "ખેરાલુ સ્થિત શ્રદ્ધા ફિઝિયો કેરની અંદરની જગ્યા, સારવારની જગ્યા, રિસેપ્શન, રાહ જોવાની જગ્યા અને પ્રવેશદ્વારનાં ફોટા જુઓ.",
    },
  },
  contact: {
    title: { en: "Contact Shraddha Physio Care in Kheralu", gu: "ખેરાલુના શ્રદ્ધા ફિઝિયો કેરનો સંપર્ક" },
    description: {
      en: "Find the clinic address and opening hours, or call or message Shraddha Physio Care in Kheralu.",
      gu: "ક્લિનિકનું સરનામું અને સમય જાણો અથવા ખેરાલુમાં શ્રદ્ધા ફિઝિયો કેરને કૉલ કે સંદેશ કરો.",
    },
  },
  "privacy-policy": {
    title: { en: "Privacy Policy | Shraddha Physio Care", gu: "ગોપનીયતા નીતિ | શ્રદ્ધા ફિઝિયો કેર" },
    description: {
      en: "Learn how appointment-request information is handled by Shraddha Physio Care.",
      gu: "શ્રદ્ધા ફિઝિયો કેર મુલાકાતની વિનંતીની માહિતીનો ઉપયોગ કેવી રીતે કરે છે તે જાણો.",
    },
  },
};

export function generateStaticParams() {
  return routeSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const [{ slug }, language] = await Promise.all([params, resolvePageLanguage(searchParams)]);
  const path = slug.join("/");
  const key = slug[slug.length - 1];
  const condition = conditions.find((item) => item.slug === key);
  const treatment = treatments.find((item) => item.slug === key);
  const article = articles.find((item) => item.slug === key && isArticlePublished(item));
  const staticPage = staticMetadata[key];
  let title: Bilingual;
  let description: Bilingual;

  if (condition) {
    title = {
      en: `${condition.title.en} Physiotherapy in Kheralu | Shraddha Physio Care`,
      gu: `${condition.title.gu} અંગે માર્ગદર્શન | શ્રદ્ધા ફિઝિયો કેર, ખેરાલુ`,
    };
    description = {
      en: `${condition.intro.en} Contact Shraddha Physio Care, a physiotherapy clinic in Kheralu, Gujarat, to discuss an individual assessment.`,
      gu: `${condition.intro.gu} વ્યક્તિગત મૂલ્યાંકન અંગે ચર્ચા કરવા ખેરાલુના શ્રદ્ધા ફિઝિયો કેર ક્લિનિકનો સંપર્ક કરો.`,
    };
  } else if (treatment) {
    title = {
      en: `${treatment.title.en} | Shraddha Physio Care in Kheralu`,
      gu: `${treatment.title.gu} | શ્રદ્ધા ફિઝિયો કેર, ખેરાલુ`,
    };
    description = {
      en: `${treatment.description.en} Contact the Kheralu clinic to discuss individual suitability.`,
      gu: `${treatment.description.gu} વ્યક્તિગત યોગ્યતા અંગે ચર્ચા કરવા ખેરાલુના ક્લિનિકનો સંપર્ક કરો.`,
    };
  } else if (article) {
    title = {
      en: `${article.title.en} | Shraddha Physio Care`,
      gu: `${article.title.gu} | શ્રદ્ધા ફિઝિયો કેર`,
    };
    description = {
      en: `${article.excerpt.en} General educational information, not individual medical advice.`,
      gu: `${article.excerpt.gu} આ સામાન્ય શૈક્ષણિક માહિતી છે, વ્યક્તિગત તબીબી સલાહ નથી.`,
    };
  } else {
    title = staticPage?.title ?? {
      en: "Shraddha Physio Care in Kheralu",
      gu: "ખેરાલુમાં શ્રદ્ધા ફિઝિયો કેર",
    };
    description = staticPage?.description ?? {
      en: "Explore physiotherapy and rehabilitation at Shraddha Physio Care in Kheralu, Gujarat.",
      gu: "ખેરાલુ, ગુજરાતના શ્રદ્ધા ફિઝિયો કેરની ફિઝિયોથેરાપી અને પુનર્વસન સેવાઓ વિશે જાણો.",
    };
  }

  return createPageMetadata({
    path: `/${path}`,
    language,
    title,
    description,
    type: article ? "article" : "website",
  });
}

export default async function ContentRoute({ params, searchParams }: Props) {
  const [{ slug }, language] = await Promise.all([params, resolvePageLanguage(searchParams)]);
  const path = slug.join("/");
  if (!getContentRoute(slug)) notFound();

  const title = slug[slug.length - 1]
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const article = articles.find((item) => item.slug === slug[1] && isArticlePublished(item));
  const articleData = article ? {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title[language],
    description: article.excerpt[language],
    inLanguage: language === "en" ? "en-IN" : "gu-IN",
    mainEntityOfPage: localizedPageUrl(`/${path}`, language),
    publisher: {
      "@type": "Organization",
      name: clinic.name,
      url: siteUrl,
    },
    ...(article.featuredImage ? { image: new URL(article.featuredImage, siteUrl).toString() } : {}),
    ...(article.date ? { datePublished: article.date } : {}),
    ...(article.updatedAt ? { dateModified: article.updatedAt } : {}),
    ...(article.author ? { author: { "@type": "Person", name: article.author.name } } : {}),
  } : null;

  return <>
    <ContentPage path={path} title={title} description="Shraddha Physio Care in Kheralu, Gujarat." />
    {articleData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData).replace(/</g, "\\u003c") }} />}
  </>;
}
