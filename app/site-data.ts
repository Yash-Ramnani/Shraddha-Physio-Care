export type Language = "en" | "gu";
export type Bilingual = Record<Language, string>;

export const clinic = {
  name: "Shraddha Physio Care",
  phone: "8511680034",
  whatsapp: "918511680034",
  address: {
    en: "Kharikui, Near Jhulelal Mandir, Main Bajar, Kheralu, Gujarat – 384325, India.",
    gu: "ખારીકુઈ, ઝુલેલાલ મંદિર પાસે, મેઈન બજાર, ખેરાલુ, ગુજરાત – 384325, ભારત.",
  } satisfies Bilingual,
  streetAddress: "Kharikui, Near Jhulelal Mandir, Main Bajar",
  locality: "Kheralu",
  region: "Gujarat",
  postalCode: "384325",
  countryCode: "IN",
  mapsUrl: "",
  googleBusinessProfileUrl: "",
  socialLinks: [] as { label: string; url: string }[],
  physiotherapist: "Ramnani Shraddha Bhagavandas (PT)",
  qualification: {
    en: "Bachelor of Physiotherapy (BPT)",
    gu: "બેચલર ઑફ ફિઝિયોથેરાપી (BPT)",
  } satisfies Bilingual,
  physiotherapistPortrait: null as string | null,
  physiotherapistBiography: null as Bilingual | null,
  hours: [
    { en: "Morning", gu: "સવાર", time: "10:00 AM – 2:00 PM", isOpen: true },
    { en: "Break", gu: "વિરામ", time: "2:00 PM – 4:00 PM", isOpen: false },
    { en: "Evening", gu: "સાંજ", time: "4:00 PM – 6:00 PM", isOpen: true },
  ],
};

export const bookingSettings = {
  timezone: "Asia/Kolkata",
  defaultSlotMinutes: 30,
  minimumSlotMinutes: 15,
  maximumSlotMinutes: 120,
  slotStepMinutes: 15,
  sessions: [
    { start: 10 * 60, end: 14 * 60 },
    { start: 16 * 60, end: 18 * 60 },
  ],
} as const;

export const conditions = [
  {
    slug: "back-pain",
    title: { en: "Back Pain", gu: "કમરનો દુખાવો" },
    intro: { en: "Back discomfort can affect everyday movement and routines. An individual assessment helps guide the next steps.", gu: "કમરમાં અસ્વસ્થતા રોજિંદી ગતિ અને કામકાજને અસર કરી શકે છે. વ્યક્તિગત મૂલ્યાંકન આગળનાં પગલાં નક્કી કરવામાં મદદ કરે છે." },
    symptoms: { en: ["Aching or stiffness around the back", "Discomfort with some movements", "Changes in comfort during daily activities"], gu: ["પીઠમાં દુખાવો અથવા જકડન", "કેટલીક હિલચાલ સાથે અસ્વસ્થતા", "રોજિંદા કામમાં આરામમાં ફેરફાર"] },
    factors: { en: ["Daily activity and movement habits", "A recent strain or change in activity", "Individual health and work factors"], gu: ["રોજિંદી પ્રવૃત્તિ અને હલનચલનની ટેવો", "તાજેતરનો ખેંચાવ અથવા પ્રવૃત્તિમાં ફેરફાર", "વ્યક્તિગત સ્વાસ્થ્ય અને કામકાજનાં પરિબળો"] },
    approaches: { en: ["Physiotherapy assessment", "An individually discussed care plan", "Movement and rehabilitation approaches selected by the physiotherapist"], gu: ["ફિઝિયોથેરાપી મૂલ્યાંકન", "ચર્ચા દ્વારા નક્કી કરેલી વ્યક્તિગત સંભાળ યોજના", "ફિઝિયોથેરાપિસ્ટ દ્વારા પસંદ કરેલી ગતિ અને પુનર્વસન પદ્ધતિઓ"] },
  },
  {
    slug: "neck-pain",
    title: { en: "Neck Pain", gu: "ગરદનનો દુખાવો" },
    intro: { en: "Neck discomfort may make turning the head or working at a desk less comfortable. The reasons and suitable care differ from person to person.", gu: "ગરદનની અસ્વસ્થતાથી માથું ફેરવવું અથવા ડેસ્ક પર કામ કરવું મુશ્કેલ બની શકે છે. કારણો અને યોગ્ય સંભાળ વ્યક્તિ પ્રમાણે અલગ હોય છે." },
    symptoms: { en: ["Neck ache or stiffness", "Reduced comfort with head movement", "Shoulder-area tension"], gu: ["ગરદનમાં દુખાવો અથવા જકડન", "માથું ફેરવતી વખતે ઓછી અનુકૂળતા", "ખભાની આસપાસ તણાવ"] },
    factors: { en: ["Sustained positions or activity changes", "A recent strain", "Individual health factors"], gu: ["લાંબો સમય એક જ સ્થિતિમાં રહેવું અથવા પ્રવૃત્તિમાં ફેરફાર", "તાજેતરનો ખેંચાવ", "વ્યક્તિગત સ્વાસ્થ્યનાં પરિબળો"] },
    approaches: { en: ["A physiotherapy assessment", "Discussion of daily movement and work setup", "A care plan suited to your assessment"], gu: ["ફિઝિયોથેરાપી મૂલ્યાંકન", "રોજિંદી હિલચાલ અને કામની ગોઠવણી અંગે ચર્ચા", "મૂલ્યાંકનને અનુરૂપ સંભાળ યોજના"] },
  },
  {
    slug: "knee-pain",
    title: { en: "Knee Pain", gu: "ઘૂંટણનો દુખાવો" },
    intro: { en: "Knee symptoms can affect walking, standing and other daily activities. Assessment helps identify an appropriate way forward.", gu: "ઘૂંટણની તકલીફ ચાલવા, ઊભા રહેવા અને અન્ય રોજિંદા કામને અસર કરી શકે છે. મૂલ્યાંકન યોગ્ય આગળનો માર્ગ નક્કી કરવામાં મદદ કરે છે." },
    symptoms: { en: ["Knee ache or stiffness", "Discomfort during some activities", "Changes in ease of walking or standing"], gu: ["ઘૂંટણમાં દુખાવો અથવા જકડન", "કેટલીક પ્રવૃત્તિઓ દરમિયાન અસ્વસ્થતા", "ચાલવામાં કે ઊભા રહેવામાં ફેરફાર"] },
    factors: { en: ["Activity or load changes", "A recent injury or strain", "Individual health and movement factors"], gu: ["પ્રવૃત્તિ અથવા ભારમાં ફેરફાર", "તાજેતરની ઈજા અથવા ખેંચાવ", "વ્યક્તિગત સ્વાસ્થ્ય અને હલનચલનનાં પરિબળો"] },
    approaches: { en: ["An individual assessment", "Discussion of activity and movement goals", "A physiotherapist-guided plan"], gu: ["વ્યક્તિગત મૂલ્યાંકન", "પ્રવૃત્તિ અને હલનચલનના હેતુઓ અંગે ચર્ચા", "ફિઝિયોથેરાપિસ્ટના માર્ગદર્શન હેઠળની યોજના"] },
  },
  {
    slug: "shoulder-pain",
    title: { en: "Shoulder Pain", gu: "ખભાનો દુખાવો" },
    intro: { en: "Shoulder discomfort may affect reaching, dressing or other everyday movements. A clinician can assess the individual presentation.", gu: "ખભાની અસ્વસ્થતા હાથ ઊંચો કરવા, કપડાં પહેરવા અથવા અન્ય રોજિંદી હિલચાલને અસર કરી શકે છે. નિષ્ણાત વ્યક્તિગત સ્થિતિનું મૂલ્યાંકન કરી શકે છે." },
    symptoms: { en: ["Shoulder ache or stiffness", "Discomfort with some arm movements", "Difficulty with selected daily tasks"], gu: ["ખભામાં દુખાવો અથવા જકડન", "હાથની કેટલીક હિલચાલમાં અસ્વસ્થતા", "રોજિંદા અમુક કામ કરવામાં તકલીફ"] },
    factors: { en: ["A change in activity", "A recent strain or injury", "Individual health and movement factors"], gu: ["પ્રવૃત્તિમાં ફેરફાર", "તાજેતરનો ખેંચાવ અથવા ઈજા", "વ્યક્તિગત સ્વાસ્થ્ય અને હલનચલનનાં પરિબળો"] },
    approaches: { en: ["Physiotherapy assessment", "Discussion of comfortable movement and daily needs", "A plan based on individual assessment"], gu: ["ફિઝિયોથેરાપી મૂલ્યાંકન", "અનુકૂળ હિલચાલ અને રોજિંદી જરૂરિયાતોની ચર્ચા", "વ્યક્તિગત મૂલ્યાંકન આધારિત યોજના"] },
  },
  {
    slug: "sciatica",
    title: { en: "Sciatica", gu: "સાયટિકા" },
    intro: { en: "Pain or altered sensation travelling from the lower back towards the leg needs an individual assessment. Symptoms can have different causes.", gu: "કમરથી પગ તરફ જતો દુખાવો અથવા સંવેદનામાં ફેરફાર હોય તો વ્યક્તિગત મૂલ્યાંકન જરૂરી છે. લક્ષણોનાં કારણો અલગ હોઈ શકે છે." },
    symptoms: { en: ["Pain travelling from the back into the leg", "Tingling or altered sensation", "Symptoms that vary with position or activity"], gu: ["કમરથી પગ તરફ જતો દુખાવો", "ઝણઝણાટી અથવા સંવેદનામાં ફેરફાર", "સ્થિતિ અથવા પ્રવૃત્તિ પ્રમાણે બદલાતાં લક્ષણો"] },
    factors: { en: ["Several possible spinal or nerve-related causes", "Movement and activity factors", "Individual health history"], gu: ["રીઢ અથવા નસ સાથે જોડાયેલાં અલગ અલગ સંભવિત કારણો", "હલનચલન અને પ્રવૃત્તિનાં પરિબળો", "વ્યક્તિગત સ્વાસ્થ્ય ઇતિહાસ"] },
    approaches: { en: ["Prompt clinical assessment", "A care plan based on assessment findings", "Referral for medical care when appropriate"], gu: ["સમયસર નિષ્ણાત મૂલ્યાંકન", "મૂલ્યાંકનના તારણો આધારિત સંભાળ યોજના", "જરૂર જણાય ત્યારે તબીબી સારવાર માટે રેફરલ"] },
  },
  {
    slug: "paralysis-rehabilitation",
    title: { en: "Paralysis Rehabilitation", gu: "પેરાલિસિસ પુનર્વસન" },
    intro: { en: "Rehabilitation after paralysis is individual and should be guided by the person's medical team and physiotherapy assessment.", gu: "પેરાલિસિસ પછીનું પુનર્વસન વ્યક્તિગત હોય છે અને દર્દીની તબીબી ટીમ તથા ફિઝિયોથેરાપી મૂલ્યાંકનના માર્ગદર્શન હેઠળ થવું જોઈએ." },
    symptoms: { en: ["Changes in movement or strength", "Difficulty with selected daily activities", "Individual rehabilitation goals"], gu: ["હલનચલન અથવા શક્તિમાં ફેરફાર", "રોજિંદા અમુક કામ કરવામાં મુશ્કેલી", "વ્યક્તિગત પુનર્વસન હેતુઓ"] },
    factors: { en: ["The underlying diagnosis and its effects", "Current medical advice", "The person's needs and abilities"], gu: ["મૂળ નિદાન અને તેની અસરો", "હાલની તબીબી સલાહ", "વ્યક્તિની જરૂરિયાતો અને ક્ષમતાઓ"] },
    approaches: { en: ["Coordination with the treating medical team", "Assessment-led movement and functional goals", "Progress reviews with the physiotherapist"], gu: ["સારવાર કરતી તબીબી ટીમ સાથે સંકલન", "મૂલ્યાંકન આધારિત હલનચલન અને દૈનિક કાર્યના હેતુઓ", "ફિઝિયોથેરાપિસ્ટ સાથે પ્રગતિની સમીક્ષા"] },
  },
  {
    slug: "post-surgery-rehabilitation",
    title: { en: "Post-Surgery Rehabilitation", gu: "ઓપરેશન પછીનું પુનર્વસન" },
    intro: { en: "Rehabilitation after surgery should follow the surgeon's precautions and an individual physiotherapy assessment.", gu: "ઓપરેશન પછીનું પુનર્વસન સર્જનની સૂચનાઓ અને વ્યક્તિગત ફિઝિયોથેરાપી મૂલ્યાંકન અનુસાર થવું જોઈએ." },
    symptoms: { en: ["Changes in movement after an operation", "A need to work towards daily activities", "Recovery guidance specific to the procedure"], gu: ["ઓપરેશન પછી હલનચલનમાં ફેરફાર", "રોજિંદી પ્રવૃત્તિઓ માટે ફરીથી તૈયારીની જરૂરિયાત", "ચોક્કસ ઓપરેશનને અનુરૂપ પુનઃપ્રાપ્તિ માર્ગદર્શન"] },
    factors: { en: ["The procedure and its stage of recovery", "Surgeon instructions and precautions", "Individual health and goals"], gu: ["ઓપરેશનનો પ્રકાર અને પુનઃપ્રાપ્તિનો તબક્કો", "સર્જનની સૂચનાઓ અને સાવચેતીઓ", "વ્યક્તિગત સ્વાસ્થ્ય અને હેતુઓ"] },
    approaches: { en: ["Follow the surgeon's guidance", "Assessment-led rehabilitation planning", "Progress evaluation as advised"], gu: ["સર્જનના માર્ગદર્શનનું પાલન", "મૂલ્યાંકન આધારિત પુનર્વસન આયોજન", "સલાહ મુજબ પ્રગતિનું મૂલ્યાંકન"] },
  },
  {
    slug: "sports-injuries",
    title: { en: "Sports Injuries", gu: "રમતગમતની ઈજાઓ" },
    intro: { en: "Sports-related pain or injury varies widely. A professional assessment can help determine suitable next steps.", gu: "રમતગમતને લગતો દુખાવો અથવા ઈજા અલગ અલગ હોઈ શકે છે. નિષ્ણાત મૂલ્યાંકન યોગ્ય આગળનાં પગલાં નક્કી કરવામાં મદદરૂપ થઈ શકે છે." },
    symptoms: { en: ["Pain or discomfort during activity", "Changes in movement after an injury", "Difficulty returning to usual activity"], gu: ["પ્રવૃત્તિ દરમિયાન દુખાવો અથવા અસ્વસ્થતા", "ઈજા પછી હલનચલનમાં ફેરફાર", "સામાન્ય પ્રવૃત્તિ ફરી શરૂ કરવામાં મુશ્કેલી"] },
    factors: { en: ["The activity and injury mechanism", "Recent changes in training or load", "Individual health and recovery factors"], gu: ["પ્રવૃત્તિ અને ઈજાની રીત", "તાલીમ અથવા ભારમાં તાજેતરના ફેરફારો", "વ્યક્તિગત સ્વાસ્થ્ય અને પુનઃપ્રાપ્તિનાં પરિબળો"] },
    approaches: { en: ["Assessment before returning to activity", "A plan aligned with individual goals", "Review if symptoms change or persist"], gu: ["પ્રવૃત્તિ ફરી શરૂ કરતાં પહેલાં મૂલ્યાંકન", "વ્યક્તિગત હેતુઓને અનુરૂપ યોજના", "લક્ષણો બદલાય અથવા ચાલુ રહે તો સમીક્ષા"] },
  },
] as const;

export const treatments = [
  { slug: "cupping-therapy", title: { en: "Cupping Therapy", gu: "કપિંગ થેરાપી" }, description: { en: "Ask the physiotherapist about the clinic's cupping service and whether it is appropriate for your individual needs.", gu: "ક્લિનિકની કપિંગ સેવા અને તે તમારી જરૂરિયાત માટે યોગ્ય છે કે નહીં તે અંગે ફિઝિયોથેરાપિસ્ટ સાથે ચર્ચા કરો." } },
  { slug: "iastm-therapy", title: { en: "IASTM Therapy", gu: "IASTM થેરાપી" }, description: { en: "Speak with the physiotherapist about this instrument-assisted approach, the assessment process and suitability for you.", gu: "આ સાધન આધારિત પદ્ધતિ, મૂલ્યાંકન પ્રક્રિયા અને તમારી સ્થિતિ માટેની યોગ્યતા અંગે ફિઝિયોથેરાપિસ્ટ સાથે વાત કરો." } },
  { slug: "massage-gun-therapy", title: { en: "Massage Gun Therapy", gu: "મસાજ ગન થેરાપી" }, description: { en: "Contact the clinic to discuss how this service is used and whether it is suitable after an individual assessment.", gu: "આ સેવાનો ઉપયોગ કેવી રીતે થાય છે અને વ્યક્તિગત મૂલ્યાંકન પછી તે યોગ્ય છે કે નહીં તે જાણવા ક્લિનિકનો સંપર્ક કરો." } },
  { slug: "acupuncture-therapy", title: { en: "Acupuncture Therapy", gu: "એક્યુપંક્ચર થેરાપી" }, description: { en: "Ask the physiotherapist about the clinic's acupuncture service, screening and individual suitability.", gu: "ક્લિનિકની એક્યુપંક્ચર સેવા, પ્રાથમિક તપાસ અને વ્યક્તિગત યોગ્યતા અંગે ફિઝિયોથેરાપિસ્ટને પૂછો." } },
  { slug: "taping-therapy", title: { en: "Taping Therapy", gu: "ટેપીંગ થેરાપી" }, description: { en: "Discuss taping options with the physiotherapist as part of an individual assessment and care plan.", gu: "વ્યક્તિગત મૂલ્યાંકન અને સંભાળ યોજનાના ભાગરૂપે ટેપીંગના વિકલ્પો અંગે ફિઝિયોથેરાપિસ્ટ સાથે ચર્ચા કરો." } },
  { slug: "manual-therapy", title: { en: "Manual Therapy", gu: "મેન્યુઅલ થેરાપી" }, description: { en: "The physiotherapist can discuss whether a manual approach is suitable following an individual assessment.", gu: "વ્યક્તિગત મૂલ્યાંકન પછી મેન્યુઅલ પદ્ધતિ યોગ્ય છે કે નહીં તે અંગે ફિઝિયોથેરાપિસ્ટ ચર્ચા કરી શકે છે." } },
] as const;

export type TreatmentMedia =
  | {
  type: "image";
  src: string;
  alt: Bilingual;
  caption: Bilingual;
}
  | {
  type: "video";
  src: string;
  alt: Bilingual;
  caption: Bilingual;
  captions?: { src: string; language: Language } | null;
};

export type TreatmentDetail = {
  media: TreatmentMedia[];
  potentialBenefits: Bilingual;
  whatToExpect: Bilingual;
  relatedConditions: string[];
};

export const treatmentDetails: Record<string, TreatmentDetail> = Object.fromEntries(treatments.map((treatment) => [treatment.slug, {
  media: [],
  potentialBenefits: {
    en: "Potential benefits depend on individual assessment. Ask the physiotherapist whether this service is appropriate for you.",
    gu: "સંભવિત લાભ વ્યક્તિગત મૂલ્યાંકન પર આધારિત છે. આ સેવા તમારા માટે યોગ્ય છે કે નહીં તે ફિઝિયોથેરાપિસ્ટને પૂછો.",
  },
  whatToExpect: {
    en: "The physiotherapist will discuss the service, your relevant health history and individual suitability.",
    gu: "ફિઝિયોથેરાપિસ્ટ સેવા, તમારા સંબંધિત સ્વાસ્થ્ય ઇતિહાસ અને વ્યક્તિગત યોગ્યતા અંગે ચર્ચા કરશે.",
  },
  relatedConditions: [],
}]));

export const galleryCategories = [
  { slug: "clinic-interior", title: { en: "Clinic interior", gu: "ક્લિનિકની અંદરની જગ્યા" } },
  { slug: "clinic-entrance", title: { en: "Clinic entrance", gu: "ક્લિનિકનો પ્રવેશદ્વાર" } },
  { slug: "reception", title: { en: "Reception", gu: "રિસેપ્શન" } },
  { slug: "treatment-area", title: { en: "Treatment area", gu: "સારવારની જગ્યા" } },
  { slug: "equipment", title: { en: "Equipment", gu: "સાધનો" } },
  { slug: "physiotherapy-sessions", title: { en: "Physiotherapy sessions", gu: "ફિઝિયોથેરાપી સત્રો" } },
] as const;

export type ClinicGalleryPhoto = {
  id: string;
  src: string;
  width: number;
  height: number;
  category: (typeof galleryCategories)[number]["slug"];
  alt: Bilingual;
  caption: Bilingual;
};

export const clinicGallery: ClinicGalleryPhoto[] = [
  {
    id: "treatment-room",
    src: "/images/clinic-room.jpg",
    width: 2000,
    height: 1500,
    category: "treatment-area",
    alt: { en: "Treatment room at Shraddha Physio Care, Kheralu", gu: "ખેરાલુ સ્થિત શ્રદ્ધા ફિઝિયો કેરનો સારવાર ખંડ" },
    caption: { en: "Treatment room", gu: "સારવાર ખંડ" },
  },
  {
    id: "reception",
    src: "/images/clinic-reception.webp",
    width: 1125,
    height: 1500,
    category: "reception",
    alt: { en: "Reception desk and visitor chair inside the clinic", gu: "ક્લિનિકની અંદર રિસેપ્શન ડેસ્ક અને મુલાકાતીઓ માટેની ખુરશી" },
    caption: { en: "Reception", gu: "રિસેપ્શન" },
  },
  {
    id: "clinic-entrance",
    src: "/images/clinic-front.jpg",
    width: 2000,
    height: 1500,
    category: "clinic-entrance",
    alt: { en: "Shraddha Physio Care clinic entrance in Kheralu", gu: "ખેરાલુમાં શ્રદ્ધા ફિઝિયો કેરનો પ્રવેશદ્વાર" },
    caption: { en: "Clinic entrance", gu: "ક્લિનિકનો પ્રવેશદ્વાર" },
  },
  {
    id: "waiting-area",
    src: "/images/clinic-waiting-area.webp",
    width: 1800,
    height: 1350,
    category: "clinic-interior",
    alt: { en: "Waiting area with chairs and a sofa inside the clinic", gu: "ક્લિનિકની અંદર ખુરશીઓ અને સોફા સાથે રાહ જોવાની જગ્યા" },
    caption: { en: "Waiting area", gu: "રાહ જોવાની જગ્યા" },
  },
  {
    id: "treatment-area-1",
    src: "/images/clinic-treatment-area-1.webp",
    width: 1800,
    height: 1350,
    category: "treatment-area",
    alt: { en: "Several treatment beds in the clinic room", gu: "ક્લિનિકના રૂમમાં સારવાર માટેના અનેક બેડ" },
    caption: { en: "Treatment area", gu: "સારવારની જગ્યા" },
  },
  {
    id: "treatment-area-2",
    src: "/images/clinic-treatment-area-2.webp",
    width: 1125,
    height: 1500,
    category: "treatment-area",
    alt: { en: "Curtained treatment beds inside the clinic", gu: "ક્લિનિકની અંદર પડદા સાથેના સારવાર બેડ" },
    caption: { en: "Treatment tables", gu: "સારવારના બેડ" },
  },
  {
    id: "treatment-area-3",
    src: "/images/clinic-treatment-area-3.webp",
    width: 1800,
    height: 1350,
    category: "treatment-area",
    alt: { en: "Treatment beds and equipment in a clinic room", gu: "ક્લિનિકના રૂમમાં સારવારના બેડ અને સાધનો" },
    caption: { en: "Treatment area with equipment", gu: "સાધનો સાથે સારવારની જગ્યા" },
  },
  {
    id: "reception-desk",
    src: "/images/clinic-reception-desk.webp",
    width: 1125,
    height: 1500,
    category: "reception",
    alt: { en: "Clinic reception desk and seating area", gu: "ક્લિનિકનું રિસેપ્શન ડેસ્ક અને બેસવાની જગ્યા" },
    caption: { en: "Reception desk", gu: "રિસેપ્શન ડેસ્ક" },
  },
];

export type PatientTestimonial = {
  id: string;
  quote: Bilingual;
  attribution: Bilingual | null;
  publicationConsentConfirmed: boolean;
};

export const testimonials: PatientTestimonial[] = [];

export function getPublishableTestimonials(items: readonly PatientTestimonial[] = testimonials) {
  return items.filter((item) =>
    item.publicationConsentConfirmed && item.quote.en.trim() !== "" && item.quote.gu.trim() !== "",
  );
}

export const journey = [
  { en: "Initial consultation", gu: "પ્રારંભિક મુલાકાત", icon: "01" },
  { en: "Assessment", gu: "મૂલ્યાંકન", icon: "02" },
  { en: "Personalised care plan", gu: "વ્યક્તિગત સંભાળ યોજના", icon: "03" },
  { en: "Physiotherapy sessions", gu: "ફિઝિયોથેરાપી સત્રો", icon: "04" },
  { en: "Progress evaluation", gu: "પ્રગતિનું મૂલ્યાંકન", icon: "05" },
  { en: "Follow-up", gu: "ફોલો-અપ", icon: "06" },
] as const;

export const faqs = [
  {
    question: { en: "What is physiotherapy?", gu: "ફિઝિયોથેરાપી શું છે?" },
    answer: { en: "Physiotherapy is a health profession concerned with movement and physical function. An individual assessment helps a physiotherapist discuss what support may suit your needs.", gu: "ફિઝિયોથેરાપી હલનચલન અને શારીરિક કાર્ય સાથે સંબંધિત આરોગ્ય સેવા છે. વ્યક્તિગત મૂલ્યાંકનથી તમારી જરૂરિયાત માટે કઈ સહાય યોગ્ય હોઈ શકે તે અંગે ફિઝિયોથેરાપિસ્ટ ચર્ચા કરી શકે છે." },
  },
  {
    question: { en: "When should I visit a physiotherapist?", gu: "ફિઝિયોથેરાપિસ્ટને ક્યારે મળવું?" },
    answer: { en: "Consider asking for an assessment if pain or movement concerns persist, affect daily activities or worry you. For severe or urgent symptoms, seek appropriate medical care.", gu: "દુખાવો અથવા હલનચલનની તકલીફ ચાલુ રહે, રોજિંદા કામને અસર કરે અથવા ચિંતા થાય તો મૂલ્યાંકન કરાવવાનું વિચારો. ગંભીર અથવા તાત્કાલિક લક્ષણો હોય તો યોગ્ય તબીબી સહાય લો." },
  },
  {
    question: { en: "Do I need an appointment?", gu: "શું અગાઉથી મુલાકાત લેવી જરૂરી છે?" },
    answer: { en: "Please send an appointment request or contact the clinic to check availability. A submitted request remains pending until the clinic contacts you.", gu: "મુલાકાતની વિનંતી મોકલો અથવા સમય જાણવા ક્લિનિકનો સંપર્ક કરો. ક્લિનિકનો સંપર્ક ન થાય ત્યાં સુધી મોકલેલી વિનંતી બાકી રહે છે." },
  },
  {
    question: { en: "What should I bring to my first visit?", gu: "પ્રથમ મુલાકાતે શું સાથે લાવવું?" },
    answer: { en: "You may bring relevant reports, referrals or care instructions if you have them. Do not send sensitive medical records through the public booking form.", gu: "હોય તો સંબંધિત રિપોર્ટ, રેફરલ અથવા સારવારની સૂચનાઓ સાથે લાવી શકો છો. જાહેર બુકિંગ ફોર્મમાં સંવેદનશીલ તબીબી રેકોર્ડ મોકલશો નહીં." },
  },
  {
    question: { en: "How long is a physiotherapy session?", gu: "ફિઝિયોથેરાપી સત્ર કેટલો સમય ચાલે છે?" },
    answer: { en: "Session length can vary according to the visit and care needed. Contact the clinic for details before your appointment.", gu: "મુલાકાત અને જરૂરી સંભાળ પ્રમાણે સત્રનો સમય બદલાઈ શકે છે. મુલાકાત પહેલાં વધુ માહિતી માટે ક્લિનિકનો સંપર્ક કરો." },
  },
  {
    question: { en: "Where is the clinic and when is it open?", gu: "ક્લિનિક ક્યાં છે અને ક્યારે ખુલ્લું રહે છે?" },
    answer: { en: "Shraddha Physio Care is in Kheralu, Gujarat. See the contact page for the address and current opening hours; call to confirm holiday availability.", gu: "શ્રદ્ધા ફિઝિયો કેર ખેરાલુ, ગુજરાતમાં છે. સરનામું અને ક્લિનિકનો સમય જાણવા સંપર્ક પેજ જુઓ; રજાના દિવસે ખુલ્લું છે કે નહીં તે જાણવા કૉલ કરો." },
  },
] as const;

export const articleCategories = [
  { slug: "back-spine-health", title: { en: "Back and spine health", gu: "પીઠ અને રીઢનું સ્વાસ્થ્ય" } },
  { slug: "neck-shoulder-health", title: { en: "Neck and shoulder health", gu: "ગરદન અને ખભાનું સ્વાસ્થ્ય" } },
  { slug: "knee-joint-health", title: { en: "Knee and joint health", gu: "ઘૂંટણ અને સાંધાનું સ્વાસ્થ્ય" } },
  { slug: "posture-ergonomics", title: { en: "Posture and ergonomics", gu: "બેસવાની રીત અને કાર્યસ્થળની ગોઠવણી" } },
  { slug: "physiotherapy-awareness", title: { en: "Physiotherapy awareness", gu: "ફિઝિયોથેરાપી જાગૃતિ" } },
  { slug: "rehabilitation-education", title: { en: "Rehabilitation education", gu: "પુનર્વસન અંગેની માહિતી" } },
  { slug: "injury-prevention", title: { en: "Injury prevention", gu: "ઈજા નિવારણ" } },
] as const;

export type ArticleContributor = {
  name: string;
  qualification: string | null;
};

export type KnowledgeArticle = {
  slug: string;
  reviewed: boolean;
  publicationStatus: "draft" | "published";
  category: Bilingual;
  categorySlug: string;
  date: string | null;
  updatedAt: string | null;
  minutes: number;
  title: Bilingual;
  excerpt: Bilingual;
  body: Record<Language, string[]>;
  featuredImage: string | null;
  author: ArticleContributor | null;
  reviewer: ArticleContributor | null;
};

const articleCategoryByName: Record<string, (typeof articleCategories)[number]["slug"]> = {
  "Back Care": "back-spine-health",
  Posture: "posture-ergonomics",
  "Joint Health": "knee-joint-health",
  Physiotherapy: "physiotherapy-awareness",
  Rehabilitation: "rehabilitation-education",
  "General Physiotherapy": "physiotherapy-awareness",
};

const articleDrafts = [
  { slug: "understanding-back-discomfort", reviewed: false, category: { en: "Back Care", gu: "પીઠની સંભાળ" }, date: null, minutes: 3, title: { en: "Understanding back discomfort", gu: "કમરની અસ્વસ્થતાને સમજીએ" }, excerpt: { en: "A starting point for understanding back discomfort and deciding when to seek an assessment.", gu: "કમરની અસ્વસ્થતા સમજવા અને મૂલ્યાંકન ક્યારે કરાવવું તે નક્કી કરવા માટેની પ્રાથમિક માહિતી." }, body: { en: ["Back discomfort can have different causes, and an online article cannot identify the cause for an individual. Notice how symptoms relate to activity and daily routines.", "A physiotherapist or doctor can discuss your symptoms and assess your needs. Seek urgent medical care for severe or rapidly worsening symptoms or other concerning changes."], gu: ["કમરની અસ્વસ્થતાનાં અલગ અલગ કારણો હોઈ શકે છે; ઓનલાઇન લેખ વ્યક્તિગત કારણ નક્કી કરી શકતો નથી. લક્ષણો પ્રવૃત્તિ અને રોજિંદા કામ સાથે કેવી રીતે જોડાય છે તે નોંધો.", "ફિઝિયોથેરાપિસ્ટ અથવા ડૉક્ટર સાથે લક્ષણો અને જરૂરિયાતો અંગે ચર્ચા કરો. ગંભીર અથવા ઝડપથી વધતાં લક્ષણો કે અન્ય ચિંતાજનક ફેરફાર હોય તો તાત્કાલિક તબીબી સહાય લો."] } },
  { slug: "neck-comfort-at-work", reviewed: false, category: { en: "Posture", gu: "બેસવાની રીત" }, date: null, minutes: 3, title: { en: "Neck comfort during desk work", gu: "ડેસ્ક પર કામ કરતી વખતે ગરદનનો આરામ" }, excerpt: { en: "Small changes to your work routine may help make desk time more comfortable.", gu: "કામની દિનચર્યામાં નાના ફેરફારો ડેસ્ક પરનો સમય વધુ અનુકૂળ બનાવવામાં મદદ કરી શકે છે." }, body: { en: ["There is no single perfect sitting posture for everyone. Changing position from time to time and setting up a comfortable work area are practical options.", "If neck discomfort persists, changes or concerns you, seek an individual assessment rather than relying on general online guidance."], gu: ["દરેક માટે બેસવાની એક જ યોગ્ય રીત હોતી નથી. સમયાંતરે સ્થિતિ બદલવી અને કામ કરવાની જગ્યા અનુકૂળ રાખવી ઉપયોગી બની શકે છે.", "ગરદનની અસ્વસ્થતા ચાલુ રહે, બદલાય અથવા ચિંતા થાય તો સામાન્ય ઓનલાઇન માહિતી પર આધાર રાખવાને બદલે વ્યક્તિગત મૂલ્યાંકન કરાવો."] } },
  { slug: "knee-health-and-movement", reviewed: false, category: { en: "Joint Health", gu: "સાંધાનું સ્વાસ્થ્ય" }, date: null, minutes: 3, title: { en: "Knee health and everyday movement", gu: "ઘૂંટણનું સ્વાસ્થ્ય અને રોજિંદી હિલચાલ" }, excerpt: { en: "Learn why knee symptoms and activity needs can vary from one person to another.", gu: "ઘૂંટણનાં લક્ષણો અને પ્રવૃત્તિની જરૂરિયાતો વ્યક્તિ પ્રમાણે કેમ બદલાય છે તે જાણો." }, body: { en: ["Knee discomfort has many possible causes. Activity, health history and the nature of the symptoms all matter when deciding what support may be appropriate.", "A clinician can discuss your concerns and help you decide whether further assessment or care is appropriate."], gu: ["ઘૂંટણની અસ્વસ્થતાનાં ઘણાં સંભવિત કારણો હોઈ શકે છે. કઈ સહાય યોગ્ય છે તે નક્કી કરતી વખતે પ્રવૃત્તિ, સ્વાસ્થ્ય ઇતિહાસ અને લક્ષણોનો પ્રકાર મહત્ત્વનો છે.", "નિષ્ણાત તમારી ચિંતાઓ અંગે ચર્ચા કરી શકે છે અને વધુ મૂલ્યાંકન અથવા સંભાળની જરૂર છે કે નહીં તે નક્કી કરવામાં મદદ કરી શકે છે."] } },
  { slug: "what-to-expect-from-physiotherapy", reviewed: false, category: { en: "Physiotherapy", gu: "ફિઝિયોથેરાપી" }, date: null, minutes: 4, title: { en: "What to expect from physiotherapy", gu: "ફિઝિયોથેરાપી વખતે શું અપેક્ષા રાખવી" }, excerpt: { en: "A general introduction to an initial consultation and an individual physiotherapy assessment.", gu: "પ્રારંભિક મુલાકાત અને વ્યક્તિગત ફિઝિયોથેરાપી મૂલ્યાંકનનો સામાન્ય પરિચય." }, body: { en: ["An initial visit commonly includes a conversation about your concerns, relevant history and goals. The physiotherapist may then assess movement and discuss possible next steps.", "The exact process depends on your needs. Ask questions and share any medical advice or precautions relevant to your care."], gu: ["પ્રારંભિક મુલાકાતમાં સામાન્ય રીતે તમારી તકલીફો, સંબંધિત ઇતિહાસ અને હેતુઓ અંગે ચર્ચા થાય છે. ત્યારબાદ ફિઝિયોથેરાપિસ્ટ હલનચલનનું મૂલ્યાંકન કરીને આગળનાં વિકલ્પો સમજાવી શકે છે.", "ચોક્કસ પ્રક્રિયા તમારી જરૂરિયાત પર આધારિત હોય છે. તમારી સંભાળ માટે સંબંધિત તબીબી સલાહ અથવા સાવચેતી જણાવો અને પ્રશ્નો પૂછો."] } },
  { slug: "planning-a-return-to-activity", reviewed: false, category: { en: "Rehabilitation", gu: "પુનર્વસન" }, date: null, minutes: 3, title: { en: "Planning a return to activity", gu: "પ્રવૃત્તિ ફરી શરૂ કરવાનું આયોજન" }, excerpt: { en: "Returning to activity after a setback is individual and should reflect your circumstances.", gu: "તકલીફ પછી પ્રવૃત્તિ ફરી શરૂ કરવી વ્યક્તિગત હોય છે અને તમારી પરિસ્થિતિને અનુરૂપ હોવી જોઈએ." }, body: { en: ["A return-to-activity plan depends on the reason for the interruption, your current symptoms and any medical guidance. A single timetable will not fit everyone.", "If you have had surgery or a significant injury, follow your treating clinician's instructions and ask before changing your activity."], gu: ["પ્રવૃત્તિ ફરી શરૂ કરવાની યોજના વિરામનું કારણ, હાલનાં લક્ષણો અને તબીબી માર્ગદર્શન પર આધારિત છે. એક જ સમયપત્રક દરેકને લાગુ પડતું નથી.", "ઓપરેશન અથવા ગંભીર ઈજા થઈ હોય તો સારવાર કરતા નિષ્ણાતની સૂચનાઓ પાળો અને પ્રવૃત્તિમાં ફેરફાર કરતાં પહેલાં પૂછો."] } },
  { slug: "when-to-seek-an-assessment", reviewed: false, category: { en: "General Physiotherapy", gu: "સામાન્ય ફિઝિયોથેરાપી" }, date: null, minutes: 3, title: { en: "When to seek a physiotherapy assessment", gu: "ફિઝિયોથેરાપી મૂલ્યાંકન ક્યારે કરાવવું" }, excerpt: { en: "Understand when discussing movement concerns with a qualified professional may be useful.", gu: "હલનચલન અંગેની તકલીફો નિષ્ણાત સાથે ક્યારે ચર્ચવી તે સમજીએ." }, body: { en: ["Consider seeking advice when pain or movement changes affect everyday activities, persist, or cause concern. The appropriate professional depends on your symptoms and medical history.", "Sudden severe symptoms, a serious injury, or other urgent warning signs should be assessed through appropriate medical services."], gu: ["દુખાવો અથવા હલનચલનમાં ફેરફાર રોજિંદા કામને અસર કરે, ચાલુ રહે અથવા ચિંતા ઊભી કરે ત્યારે સલાહ લેવાનું વિચારો. યોગ્ય નિષ્ણાત તમારા લક્ષણો અને તબીબી ઇતિહાસ પર આધારિત છે.", "અચાનક ગંભીર લક્ષણો, મોટી ઈજા અથવા અન્ય તાત્કાલિક ચેતવણીનાં ચિહ્નો હોય તો યોગ્ય તબીબી સેવાઓ દ્વારા તપાસ કરાવો."] } },
];

type ArticleEditorialMetadata = Pick<
  KnowledgeArticle,
  "publicationStatus" | "updatedAt" | "featuredImage" | "author" | "reviewer"
>;

export const articleEditorialBySlug: Partial<Record<string, ArticleEditorialMetadata>> = {};

export const articles: KnowledgeArticle[] = articleDrafts.map((article) => {
  const categorySlug = articleCategoryByName[article.category.en];
  const category = articleCategories.find((item) => item.slug === categorySlug);
  if (!category) throw new Error(`Unknown article category: ${article.category.en}`);
  const editorial = articleEditorialBySlug[article.slug];
  return {
    ...article,
    category: category.title,
    categorySlug: category.slug,
    publicationStatus: editorial?.publicationStatus ?? "draft",
    updatedAt: editorial?.updatedAt ?? null,
    featuredImage: editorial?.featuredImage ?? null,
    author: editorial?.author ?? null,
    reviewer: editorial?.reviewer ?? null,
  };
});

export function isArticlePublished(article: Pick<KnowledgeArticle, "reviewed" | "publicationStatus">) {
  return article.reviewed && article.publicationStatus === "published";
}

export const pageText = {
  en: {
    home: "Home", about: "About us", conditions: "Conditions", treatments: "Treatments",
    knowledge: "Knowledge centre", gallery: "Gallery", contact: "Contact", book: "Request an appointment",
    learn: "Learn more", allConditions: "Conditions we treat", allTreatments: "Our treatments",
    read: "Read article", related: "Related reading", symptoms: "Common symptoms",
    factors: "Possible contributing factors", approaches: "Physiotherapy and care",
    disclaimer: "This information is general and does not diagnose or replace professional medical advice. Seek urgent medical care for emergencies.",
    appointment: "Request an appointment", whatsapp: "WhatsApp the clinic", call: "Call the clinic",
    pending: "Requests are subject to clinic review. Your appointment is not confirmed until the clinic contacts you.",
    search: "Search articles", allCategories: "All topics", reviewed: "Educational information. Please consult the clinic for individual guidance.",
    video: "Treatment media",
    benefits: "Discussion points", whatToExpect: "What to expect", stories: "Patient stories",
    noStories: "Approved patient feedback will be added only after the clinic receives and records the patient's informed permission.",
    consent: "Patient words or photographs are shown only after the clinic confirms permission for the exact material and its publication.",
    articlesPending: "Educational articles will appear after clinic review and approval in both languages.",
    updated: "Updated",
    author: "Author",
    reviewer: "Reviewed by",
    portraitPending: "A clinic-approved portrait will be added when supplied.",
    biographyPending: "A personal introduction approved by the physiotherapist will be added when supplied.",
    profileTitle: "Meet the physiotherapist",
    profileIntro: "Physiotherapy and rehabilitation at Shraddha Physio Care in Kheralu.",
    profileEyebrow: "Your physiotherapist",
    portraitAlt: "Portrait of the physiotherapist",
    viewPhoto: "View photograph",
    closePhoto: "Close photograph",
    previousPhoto: "Previous photograph",
    nextPhoto: "Next photograph",
    allPhotos: "All photographs",
    galleryCategories: "Filter clinic photographs by category",
    photoViewer: "Clinic photograph viewer",
    noPhotos: "No photographs are available in this category yet.",
    treatmentMediaPending: "Clinic photographs or videos for this treatment will be added after they are supplied and approved.",
    mediaError: "This media file could not be displayed. Check the approved local file path and format.",
    journey: "Your visit, step by step", clinic: "A welcoming local clinic", address: "Clinic address",
    opening: "Opening hours", map: "The directions button will be enabled when the clinic provides its official Google Maps URL.",
    directions: "Get directions", localClinic: "Contact our Kheralu clinic to discuss an individual assessment.",
    share: "Share", copyLink: "Copy link", copied: "Link copied.", copyError: "Could not copy the link. Please copy the page address from your browser.",
    social: "Follow", analyticsSettings: "Privacy and analytics settings",
    privacy: "Privacy policy", privacyText: "We use the details you submit only to review and respond to your appointment request. Booking details are handled on the clinic server and are not publicly accessible. WhatsApp contact is sent only with your consent when applicable. If optional analytics is configured, it loads only after you opt in and receives only general page categories; appointment routes and form details are excluded. You can change your analytics choice using Privacy and analytics settings in the footer. Contact the clinic if you need to discuss your information.",
    articleNotice: "This educational article is general information, not an individual diagnosis or treatment plan. Clinic review may be required before publication.",
    noResults: "No articles match this search.", browse: "Explore the clinic", ask: "Ask the clinic about this service.",
  },
  gu: {
    home: "હોમ", about: "અમારા વિશે", conditions: "તકલીફો", treatments: "સારવારો",
    knowledge: "જ્ઞાન કેન્દ્ર", gallery: "ગેલેરી", contact: "સંપર્ક", book: "મુલાકાત માટે વિનંતી",
    learn: "વધુ જાણો", allConditions: "અમે સંભાળીએ છીએ તેવી તકલીફો", allTreatments: "અમારી સારવાર પદ્ધતિઓ",
    read: "લેખ વાંચો", related: "સંબંધિત લેખો", symptoms: "સામાન્ય લક્ષણો",
    factors: "સંભવિત કારણો", approaches: "ફિઝિયોથેરાપી અને સંભાળ",
    disclaimer: "આ સામાન્ય માહિતી છે; તે નિદાન કે નિષ્ણાતની તબીબી સલાહનો વિકલ્પ નથી. કટોકટીમાં તાત્કાલિક તબીબી સહાય લો.",
    appointment: "મુલાકાત માટે વિનંતી", whatsapp: "ક્લિનિકને વોટ્સએપ કરો", call: "ક્લિનિકને કૉલ કરો",
    pending: "વિનંતીની સમીક્ષા ક્લિનિક કરશે. ક્લિનિકનો સંપર્ક ન થાય ત્યાં સુધી તમારી મુલાકાત નક્કી ગણાતી નથી.",
    search: "લેખ શોધો", allCategories: "બધા વિષયો", reviewed: "શૈક્ષણિક માહિતી. વ્યક્તિગત માર્ગદર્શન માટે ક્લિનિકની સલાહ લો.",
    video: "સારવારની તસવીરો અને વિડિયો",
    benefits: "ચર્ચાના મુદ્દા", whatToExpect: "શું અપેક્ષા રાખવી", stories: "દર્દીઓના અનુભવો",
    noStories: "દર્દીની જાણકારીપૂર્વકની સંમતિ મેળવ્યા અને નોંધ્યા પછી જ મંજૂર પ્રતિસાદ ઉમેરવામાં આવશે.",
    consent: "દર્દીના શબ્દો અથવા ફોટા ચોક્કસ સામગ્રીના પ્રકાશન માટે ક્લિનિક સંમતિની પુષ્ટિ કરે ત્યાર પછી જ બતાવવામાં આવશે.",
    articlesPending: "બંને ભાષામાં ક્લિનિકની સમીક્ષા અને મંજૂરી પછી શૈક્ષણિક લેખો અહીં પ્રકાશિત થશે.",
    updated: "સુધારેલ",
    author: "લેખક",
    reviewer: "સમીક્ષક",
    portraitPending: "ક્લિનિક દ્વારા મંજૂર કરેલો ફોટો મળ્યા પછી અહીં ઉમેરવામાં આવશે.",
    biographyPending: "ફિઝિયોથેરાપિસ્ટ દ્વારા મંજૂર કરાયેલ વ્યક્તિગત પરિચય મળ્યા પછી ઉમેરવામાં આવશે.",
    profileTitle: "ફિઝિયોથેરાપિસ્ટને મળો",
    profileIntro: "ખેરાલુના શ્રદ્ધા ફિઝિયો કેરમાં ફિઝિયોથેરાપી અને પુનર્વસન સેવા.",
    profileEyebrow: "તમારા ફિઝિયોથેરાપિસ્ટ",
    portraitAlt: "ફિઝિયોથેરાપિસ્ટનો ફોટો",
    viewPhoto: "ફોટો જુઓ",
    closePhoto: "ફોટો બંધ કરો",
    previousPhoto: "પહેલાનો ફોટો",
    nextPhoto: "આગળનો ફોટો",
    allPhotos: "બધા ફોટા",
    galleryCategories: "કેટેગરી પ્રમાણે ક્લિનિકના ફોટા જુઓ",
    photoViewer: "ક્લિનિકના ફોટા જોવાની વિન્ડો",
    noPhotos: "આ કેટેગરીમાં હજી કોઈ ફોટો ઉપલબ્ધ નથી.",
    treatmentMediaPending: "આ સારવારની તસવીરો અથવા વિડિયો ક્લિનિક દ્વારા પૂરા પાડ્યા અને મંજૂર કર્યા પછી ઉમેરવામાં આવશે.",
    mediaError: "આ મીડિયા બતાવી શકાયું નથી. મંજૂર કરેલી સ્થાનિક ફાઇલનું સરનામું અને ફોર્મેટ તપાસો.",
    journey: "તમારી મુલાકાતનાં પગલાં", clinic: "આવકારદાયક સ્થાનિક ક્લિનિક", address: "ક્લિનિકનું સરનામું",
    opening: "ખુલવાનો સમય", map: "ક્લિનિકની સત્તાવાર Google Maps લિંક મળ્યા પછી દિશાનું બટન સક્રિય થશે.",
    directions: "દિશા મેળવો", localClinic: "વ્યક્તિગત મૂલ્યાંકન અંગે ચર્ચા કરવા ખેરાલુના ક્લિનિકનો સંપર્ક કરો.",
    share: "શેર કરો", copyLink: "લિંક કૉપી કરો", copied: "લિંક કૉપી થઈ.", copyError: "લિંક કૉપી થઈ શકી નથી. બ્રાઉઝરમાંથી પેજનું સરનામું કૉપી કરો.",
    social: "અમને અનુસરો", analyticsSettings: "ગોપનીયતા અને એનાલિટિક્સ સેટિંગ્સ",
    privacy: "ગોપનીયતા નીતિ", privacyText: "તમે આપેલી માહિતીનો ઉપયોગ માત્ર તમારી મુલાકાતની વિનંતી તપાસવા અને જવાબ આપવા માટે થશે. બુકિંગની વિગતો ક્લિનિકના સર્વર પર સુરક્ષિત રહેશે અને જાહેરમાં ઉપલબ્ધ નહીં હોય. લાગુ પડે ત્યારે તમારી સંમતિથી જ વોટ્સએપ સંપર્ક કરવામાં આવશે. વૈકલ્પિક એનાલિટિક્સ ગોઠવેલું હોય તો તે તમારી સંમતિ પછી જ લોડ થાય છે અને માત્ર સામાન્ય પેજ કેટેગરી મેળવે છે; મુલાકાતના પેજ અને ફોર્મની વિગતો મોકલાતી નથી. ફૂટરમાં ગોપનીયતા અને એનાલિટિક્સ સેટિંગ્સથી પસંદગી બદલી શકો છો. તમારી માહિતી અંગે ચર્ચા કરવા ક્લિનિકનો સંપર્ક કરો.",
    articleNotice: "આ શૈક્ષણિક લેખ સામાન્ય માહિતી છે, વ્યક્તિગત નિદાન કે સારવાર યોજના નથી. પ્રકાશન પહેલાં ક્લિનિકની સમીક્ષા જરૂરી હોઈ શકે છે.",
    noResults: "આ શોધ માટે કોઈ લેખ મળ્યો નથી.", browse: "ક્લિનિક વિશે વધુ જાણો", ask: "આ સેવા વિશે ક્લિનિકને પૂછો.",
  },
} as const;

export function getContentRoute(segments: readonly string[]): "condition" | "treatment" | "article" | "static" | null {
  if (segments.length === 1 && ["about", "conditions", "treatments", "knowledge-centre", "gallery", "contact", "privacy-policy"].includes(segments[0])) {
    return "static";
  }
  if (segments.length !== 2) return null;

  const [section, slug] = segments;
  if (section === "conditions" && conditions.some((item) => item.slug === slug)) return "condition";
  if (section === "treatments" && treatments.some((item) => item.slug === slug)) return "treatment";
  if (section === "knowledge-centre" && articles.some((item) => item.slug === slug && isArticlePublished(item))) return "article";
  return null;
}

export const routeSlugs = [
  "about", "conditions", ...conditions.map((item) => `conditions/${item.slug}`),
  "treatments", ...treatments.map((item) => `treatments/${item.slug}`),
  "knowledge-centre", ...articles.filter(isArticlePublished).map((item) => `knowledge-centre/${item.slug}`),
  "gallery", "contact", "privacy-policy",
].map((path) => path.split("/"));
