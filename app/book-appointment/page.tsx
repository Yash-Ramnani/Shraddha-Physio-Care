import type { Metadata } from "next";
import BookingForm from "./booking-form";
import { createPageMetadata, resolvePageLanguage } from "../seo";
import type { Bilingual } from "../site-data";

const title: Bilingual = {
  en: "Request an Appointment | Shraddha Physio Care, Kheralu",
  gu: "મુલાકાત માટે વિનંતી | શ્રદ્ધા ફિઝિયો કેર, ખેરાલુ",
};
const description: Bilingual = {
  en: "Request a preferred appointment time at Shraddha Physio Care in Kheralu, Gujarat. Your request stays pending until the clinic contacts you.",
  gu: "ખેરાલુ, ગુજરાતના શ્રદ્ધા ફિઝિયો કેર ખાતે પસંદગીના સમય માટે વિનંતી કરો. ક્લિનિકનો સંપર્ક ન થાય ત્યાં સુધી વિનંતી બાકી રહેશે.",
};

export async function generateMetadata({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const language = await resolvePageLanguage(searchParams);
  return createPageMetadata({ path: "/book-appointment", language, title, description });
}

export default function AppointmentPage() {
  return <BookingForm />;
}
