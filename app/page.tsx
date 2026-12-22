import type { Metadata } from "next";
import HomePage from "./home-page";
import { createPageMetadata, resolvePageLanguage } from "./seo";
import type { Bilingual } from "./site-data";

const title: Bilingual = {
  en: "Physiotherapist in Kheralu | Shraddha Physio Care",
  gu: "ખેરાલુમાં ફિઝિયોથેરાપી ક્લિનિક | શ્રદ્ધા ફિઝિયો કેર",
};
const description: Bilingual = {
  en: "Shraddha Physio Care is a physiotherapy clinic in Kheralu, Gujarat, with individual assessment for back pain, knee pain, sports injuries, spine and joint care.",
  gu: "શ્રદ્ધા ફિઝિયો કેર ખેરાલુ, ગુજરાતમાં ફિઝિયોથેરાપી ક્લિનિક છે. પીઠ, ઘૂંટણ, રમતગમતની ઈજાઓ, રીઢ અને સાંધા અંગે વ્યક્તિગત મૂલ્યાંકન માટે સંપર્ક કરો.",
};

export async function generateMetadata({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const language = await resolvePageLanguage(searchParams);
  return createPageMetadata({ path: "/", language, title, description });
}

export default function Home() {
  return <HomePage />;
}
