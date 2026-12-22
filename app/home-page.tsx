"use client";

import Image from "next/image";
import { useState } from "react";
import { articles, clinic, conditions as clinicConditions, faqs, treatments as clinicTreatments, type Language } from "./site-data";
import { Journey, Stories } from "./content-page";
import { DirectionsAction, Reveal, useSiteLanguage } from "./site-ui";

const clinicRoom = "/images/clinic-room.jpg";
const reception = "/images/reception.jpg";
const clinicFront = "/images/clinic-front.jpg";
const logo = "/images/logo.png";

const phone = clinic.phone;
const whatsapp = `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(
  "Hello Shraddha Physio Care, I would like to enquire about physiotherapy services and appointments.",
)}`;

const words = {
  en: {
    home: "Home",
    about: "Our clinic",
    conditions: "Conditions",
    treatments: "Treatments",
    knowledge: "Knowledge centre",
    gallery: "Gallery",
    contact: "Contact",
    book: "Request an appointment",
    eyebrow: "Physiotherapy & rehabilitation",
    titleOne: "Move Better.",
    titleTwo: "Live Healthier.",
    intro:
      "Personalised physiotherapy and rehabilitation care to help you move comfortably, recover better, and live healthier.",
    explore: "Explore treatments",
    hours: "Clinic hours",
    hoursLabel: "Clinic hours",
    serviceTitle: "Care that keeps you moving",
    serviceIntro:
      "A welcoming clinic focused on movement, comfort and individual attention.",
    clinicEyebrow: "A place for better movement",
    clinicTitle: "Thoughtful care, in a comfortable space.",
    clinicText:
      "Visit Shraddha Physio Care in Kheralu for physiotherapy and rehabilitation services in a calm, welcoming clinic. We focus on listening, assessment and care tailored to each person's needs.",
    clinicBullets: [
      "A welcoming, dedicated physiotherapy clinic",
      "Care guided by individual assessment",
      "Conveniently located in Kheralu",
    ],
    treatmentsEyebrow: "Our services",
    treatmentsTitle: "Physiotherapy treatments",
    treatmentsIntro:
      "Explore the treatment services featured by the clinic. Your physiotherapist can discuss which approach may be appropriate for you.",
    therapistEyebrow: "Meet your physiotherapist",
    therapistTitle: "Care with a personal touch.",
    therapistIntro:
      "Shraddha Physio Care is led by Ramnani Shraddha Bhagavandas (PT), Bachelor of Physiotherapy (BPT).",
    galleryEyebrow: "A look inside",
    galleryTitle: "The clinic, in real life.",
    galleryIntro:
      "A few views of Shraddha Physio Care, from the treatment space to the clinic entrance.",
    contactTitle: "We’re here to help you take the next step.",
    contactText:
      "Call or message the clinic for service information and appointment enquiries.",
    call: "Call the clinic",
    whatsapp: "WhatsApp",
    addressLabel: "Find us",
    footerTagline: "Move Better, Live Healthier.",
    rights: "All rights reserved.",
  },
  gu: {
    home: "હોમ",
    about: "અમારું ક્લિનિક",
    conditions: "તકલીફો",
    treatments: "સારવાર",
    knowledge: "જ્ઞાન કેન્દ્ર",
    gallery: "ગેલેરી",
    contact: "સંપર્ક",
    book: "મુલાકાત માટે વિનંતી",
    eyebrow: "ફિઝિયોથેરાપી અને પુનર્વસન",
    titleOne: "વધુ સારું ચાલો.",
    titleTwo: "સ્વસ્થ જીવન જીવો.",
    intro:
      "આરામથી હલનચલન, સારી પુનઃપ્રાપ્તિ અને સ્વસ્થ જીવન માટે વ્યક્તિગત ફિઝિયોથેરાપી અને પુનર્વસન સેવા.",
    explore: "સારવારો જુઓ",
    hours: "ક્લિનિકનો સમય",
    hoursLabel: "ક્લિનિકનો સમય",
    serviceTitle: "તમારી ગતિ માટે કાળજી",
    serviceIntro:
      "હલનચલન, આરામ અને વ્યક્તિગત ધ્યાન પર કેન્દ્રિત આવકારદાયક ક્લિનિક.",
    clinicEyebrow: "વધુ સારી ગતિ માટેનું સ્થળ",
    clinicTitle: "આરામદાયક જગ્યામાં સંભાળપૂર્વકની સેવા.",
    clinicText:
      "શાંત અને આવકારદાયક વાતાવરણમાં ફિઝિયોથેરાપી અને પુનર્વસન સેવાઓ માટે ખેરાલુમાં શ્રદ્ધા ફિઝિયો કેરની મુલાકાત લો. અમે દરેક વ્યક્તિની જરૂરિયાત મુજબ સાંભળવા, મૂલ્યાંકન અને કાળજી પર ધ્યાન આપીએ છીએ.",
    clinicBullets: [
      "સમર્પિત અને આવકારદાયક ફિઝિયોથેરાપી ક્લિનિક",
      "વ્યક્તિગત મૂલ્યાંકન અનુસાર સંભાળ",
      "ખેરાલુમાં સુવિધાજનક સ્થાન",
    ],
    treatmentsEyebrow: "અમારી સેવાઓ",
    treatmentsTitle: "ફિઝિયોથેરાપી સારવાર",
    treatmentsIntro:
      "ક્લિનિક દ્વારા દર્શાવેલી સારવાર સેવાઓ જાણો. તમારા માટે કઈ રીત યોગ્ય છે તે અંગે ફિઝિયોથેરાપિસ્ટ સાથે ચર્ચા કરો.",
    therapistEyebrow: "તમારા ફિઝિયોથેરાપિસ્ટને મળો",
    therapistTitle: "વ્યક્તિગત સ્પર્શ સાથે કાળજી.",
    therapistIntro:
      "શ્રદ્ધા ફિઝિયો કેરનું સંચાલન રમનાણી શ્રદ્ધા ભગવાનદાસ (PT), બેચલર ઑફ ફિઝિયોથેરાપી (BPT) કરે છે.",
    galleryEyebrow: "અંદરની એક ઝલક",
    galleryTitle: "વાસ્તવિક ક્લિનિકની ઝલક.",
    galleryIntro:
      "સારવારની જગ્યાથી લઈને ક્લિનિકના પ્રવેશદ્વાર સુધીની કેટલીક તસવીરો.",
    contactTitle: "આગળનું પગલું ભરવામાં અમે મદદ માટે અહીં છીએ.",
    contactText:
      "સેવાઓની માહિતી અને મુલાકાત માટે ક્લિનિકને કૉલ કરો અથવા સંદેશ મોકલો.",
    call: "ક્લિનિકને કૉલ કરો",
    whatsapp: "વોટ્સએપ",
    addressLabel: "અમારું સરનામું",
    footerTagline: "વધુ સારું ચાલો, સ્વસ્થ જીવન જીવો.",
    rights: "સર્વાધિકાર સુરક્ષિત.",
  },
} as const;

const features = [
  { icon: "↗", en: ["Joint care", "Movement and mobility"], gu: ["સાંધાની સંભાળ", "હલનચલન અને ગતિશીલતા"] },
  { icon: "⌁", en: ["Spine care", "Back and neck support"], gu: ["રીઢની સંભાળ", "પીઠ અને ગરદન માટે સહાય"] },
  { icon: "◌", en: ["Muscle care", "Personalised treatment"], gu: ["સ્નાયુઓની સંભાળ", "વ્યક્તિગત સારવાર"] },
  { icon: "⌖", en: ["Better mobility", "Support for daily movement"], gu: ["વધુ સારી ગતિશીલતા", "રોજિંદી ગતિમાં સહાય"] },
];

const gallery = [
  { image: clinicRoom, en: "Treatment room at Shraddha Physio Care, Kheralu", gu: "ખેરાલુ સ્થિત શ્રદ્ધા ફિઝિયો કેરનો સારવાર ખંડ" },
  { image: reception, en: "Reception at Shraddha Physio Care, Kheralu", gu: "ખેરાલુ સ્થિત શ્રદ્ધા ફિઝિયો કેરનું રિસેપ્શન" },
  { image: clinicFront, en: "Shraddha Physio Care clinic entrance in Kheralu", gu: "ખેરાલુમાં શ્રદ્ધા ફિઝિયો કેરનો પ્રવેશદ્વાર" },
];

export default function HomePage() {
  const [language, setLanguage] = useSiteLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const t = words[language];
  const gu = language === "gu";

  const closeMenu = () => setMenuOpen(false);
  const route = (path: string) => `${path}?lang=${language}`;

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#home" aria-label="Shraddha Physio Care home" onClick={closeMenu}>
            <Image src={logo} alt="Shraddha Physio Care logo" width={1254} height={1254} sizes="58px" priority />
            <span className="brand-copy">
              <strong>Shraddha Physio Care</strong>
              <span>{t.footerTagline}</span>
            </span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#home">{t.home}</a>
            <a href={route("/about")}>{t.about}</a>
            <a href={route("/conditions")}>{t.conditions}</a>
            <a href={route("/treatments")}>{t.treatments}</a>
            <a href={route("/knowledge-centre")}>{t.knowledge}</a>
            <a href={route("/gallery")}>{t.gallery}</a>
            <a href={route("/contact")}>{t.contact}</a>
            <button className="button secondary" onClick={() => setLanguage(gu ? "en" : "gu")} aria-label={gu ? "Switch to English" : "ગુજરાતીમાં જુઓ"}>
              {gu ? "EN" : "ગુજ"}
            </button>
            <a className="button" href={route("/book-appointment")}>{t.book} <span aria-hidden="true">↗</span></a>
          </nav>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="home-mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
        <nav className="mobile-nav" id="home-mobile-navigation" aria-label={gu ? "મોબાઇલ નેવિગેશન" : "Mobile navigation"} hidden={!menuOpen}>
            <a href="#home" onClick={closeMenu}>{t.home}</a>
            <a href={route("/about")} onClick={closeMenu}>{t.about}</a>
            <a href={route("/conditions")} onClick={closeMenu}>{t.conditions}</a>
            <a href={route("/treatments")} onClick={closeMenu}>{t.treatments}</a>
            <a href={route("/knowledge-centre")} onClick={closeMenu}>{t.knowledge}</a>
            <a href={route("/gallery")} onClick={closeMenu}>{t.gallery}</a>
            <a href={route("/contact")} onClick={closeMenu}>{t.contact}</a>
            <button className="button secondary" onClick={() => { setLanguage(gu ? "en" : "gu"); closeMenu(); }}>
              {gu ? "Switch to English" : "ગુજરાતીમાં જુઓ"}
            </button>
            <a className="button" href={route("/book-appointment")} onClick={closeMenu}>{t.book} <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-inner">
            <div>
              <span className="eyebrow">{t.eyebrow}</span>
              <h1>{t.titleOne}<br /><em>{t.titleTwo}</em></h1>
              <p className="hero-copy">{t.intro}</p>
              <div className="hero-actions">
                <a className="button" href={route("/book-appointment")}>{t.book} <span aria-hidden="true">↗</span></a>
                <a className="button secondary" href="#treatments">{t.explore}</a>
              </div>
              <div className="hero-note">
                <span className="note-dot" aria-hidden="true">⌖</span>
                <span>{gu ? "ખેરાલુ, ગુજરાત" : "Kheralu, Gujarat"} · {t.hours}: 10–2 &amp; 4–6</span>
              </div>
            </div>
            <div className="hero-visual" aria-label="Inside Shraddha Physio Care">
              <div className="photo-mark" aria-hidden="true">✳</div>
              <div className="hero-photo">
                <Image src={clinicRoom} alt={gu ? "ખેરાલુ સ્થિત શ્રદ્ધા ફિઝિયો કેરનો સારવાર ખંડ" : "Treatment room at Shraddha Physio Care in Kheralu"} width={2000} height={1500} priority sizes="(max-width: 700px) 100vw, 50vw" />
              </div>
              <div className="photo-label">
                <span>{t.hoursLabel}</span>
                <strong>10:00–2:00<br />4:00–6:00</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="features-title">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">{gu ? "શ્રદ્ધા ફિઝિયો કેર" : "Shraddha Physio Care"}</span>
              <h2 id="features-title">{t.serviceTitle}</h2>
              <p>{t.serviceIntro}</p>
            </div>
            <div className="service-strip">
              {features.map((feature) => (
                <div className="service-tile" key={feature.en[0]}>
                  <span className="service-icon" aria-hidden="true">{feature.icon}</span>
                  <span>
                    <strong>{gu ? feature.gu[0] : feature.en[0]}</strong>
                    <span>{gu ? feature.gu[1] : feature.en[1]}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section soft" id="clinic">
          <div className="container split">
            <div className="split-photo">
              <Image src={reception} alt={gu ? "શ્રદ્ધા ફિઝિયો કેરનું રિસેપ્શન" : "Reception at Shraddha Physio Care"} width={2000} height={1500} sizes="(max-width: 700px) 100vw, 50vw" />
              <span className="photo-caption">{gu ? "ખેરાલુમાં આપનું સ્વાગત છે" : "Welcome to our Kheralu clinic"}</span>
            </div>
            <div className="split-copy">
              <span className="eyebrow">{t.clinicEyebrow}</span>
              <h2>{t.clinicTitle}</h2>
              <p>{t.clinicText}</p>
              <ul className="check-list">
                {t.clinicBullets.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <a className="button secondary" href="#contact">{t.contact} <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <section className="section" id="treatments">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">{t.treatmentsEyebrow}</span>
              <h2>{t.treatmentsTitle}</h2>
              <p>{t.treatmentsIntro}</p>
            </div>
            <div className="treatment-grid">
              {clinicTreatments.map((treatment, index) => (
                <Reveal className="treatment-reveal" key={treatment.slug}>
                <article className="treatment" key={treatment.slug}>
                  <span className="treatment-number">0{index + 1}</span>
                  <h3>{gu ? treatment.title.gu : treatment.title.en}</h3>
                  <p>{gu ? treatment.description.gu : treatment.description.en}</p>
                  <a className="content-card-link" href={route(`/treatments/${treatment.slug}`)}>{gu ? "વધુ જાણો" : "Learn more"} ↗</a>
                </article>
                </Reveal>
              ))}
            </div>
            <div className="section-more"><a className="button secondary" href={route("/treatments")}>{gu ? "બધી સારવાર જુઓ" : "Explore all treatments"} ↗</a></div>
          </div>
        </section>

        <section className="section soft" id="conditions">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">{gu ? "વ્યક્તિગત મૂલ્યાંકન" : "Individual assessment"}</span>
              <h2>{gu ? "વધુ સારી હિલચાલ તરફનું પહેલું પગલું." : "A first step towards better movement."}</h2>
              <p>{gu ? "લક્ષણો અને સંભાળ વ્યક્તિ પ્રમાણે અલગ હોય છે. દરેક વિષય વિશે વધુ જાણો." : "Symptoms and care vary from person to person. Learn more about each topic."}</p>
            </div>
            <div className="condition-grid">
              {clinicConditions.map((condition, index) => <a className="condition-link" href={route(`/conditions/${condition.slug}`)} key={condition.slug}>
                <span>0{index + 1}</span><strong>{condition.title[language as Language]}</strong><b aria-hidden="true">↗</b>
              </a>)}
            </div>
            <div className="section-more"><a className="button secondary" href={route("/conditions")}>{gu ? "બધી તકલીફો જુઓ" : "Explore all conditions"} ↗</a></div>
          </div>
        </section>

        <section className="section soft" id="physiotherapist">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">{t.therapistEyebrow}</span>
              <h2>{t.therapistTitle}</h2>
              <p>{t.therapistIntro}</p>
            </div>
            <div className="profile-card">
              <div className="profile-mark" aria-hidden="true">SB</div>
              <div>
                <h3>Ramnani Shraddha Bhagavandas (PT)</h3>
                <p className="qualification">{gu ? "બેચલર ઑફ ફિઝિયોથેરાપી (BPT)" : "Bachelor of Physiotherapy (BPT)"}</p>
                <p>{gu ? "ફિઝિયોથેરાપિસ્ટ" : "Physiotherapist"}</p>
              </div>
            </div>
          </div>
        </section>

        <Journey language={language} />
        <section className="section soft">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">{gu ? "વારંવાર પૂછાતા પ્રશ્નો" : "Helpful information"}</span>
              <h2>{gu ? "તમારા પ્રશ્નોના જવાબ." : "Answers to common questions."}</h2>
            </div>
            <div className="faq-list">
              {faqs.map((faq) => <details className="faq-item" key={faq.question.en}>
                <summary>{faq.question[language]}</summary>
                <p>{faq.answer[language]}</p>
              </details>)}
            </div>
          </div>
        </section>
        <Stories language={language} />

        <section className="section" id="knowledge">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">{gu ? "શૈક્ષણિક લેખો" : "Educational reading"}</span>
              <h2>{t.knowledge}</h2>
              <p>{gu ? "હલનચલન અને ફિઝિયોથેરાપી અંગે સામાન્ય માહિતી. લેખો વ્યક્તિગત સલાહનો વિકલ્પ નથી." : "General information about movement and physiotherapy. Articles are not a substitute for individual advice."}</p>
            </div>
            <div className="content-card-grid">
              {articles.filter((article) => article.reviewed).slice(0, 3).map((article, index) => <a className="content-card" href={route(`/knowledge-centre/${article.slug}`)} key={article.slug}>
                <span className="content-card-index">0{index + 1}</span>
                <h2>{article.title[language]}</h2>
                <p>{article.excerpt[language]}</p>
                <span className="content-card-link">{gu ? "લેખ વાંચો" : "Read article"} ↗</span>
              </a>)}
              {articles.every((article) => !article.reviewed) && <p className="medical-note" style={{ gridColumn: "1 / -1" }}>{gu ? "ક્લિનિકની સમીક્ષા પછી શૈક્ષણિક લેખો અહીં પ્રકાશિત થશે." : "Educational articles will be published here after clinic review."}</p>}
            </div>
          </div>
        </section>

        <section className="section" id="gallery">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">{t.galleryEyebrow}</span>
              <h2>{t.galleryTitle}</h2>
              <p>{t.galleryIntro}</p>
            </div>
            <div className="gallery-grid">
              {gallery.map((item) => (
                <div className="gallery-item" key={item.en}>
                  <Image src={item.image} alt={gu ? item.gu : item.en} width={2000} height={1500} sizes="(max-width: 700px) 50vw, 40vw" />
                  <span>{gu ? item.gu : item.en}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section soft" id="contact">
          <div className="container">
            <div className="hours-panel">
              <div>
                <span className="eyebrow" style={{ color: "#ffc4df" }}>{t.addressLabel}</span>
                <h2>Shraddha Physio Care</h2>
                <p>{clinic.address[language]}</p>
                <div className="contact-links">
                  <a className="button" href={`tel:+91${phone}`}>{t.call}</a>
                  <a className="button secondary" href={whatsapp} target="_blank" rel="noreferrer">{t.whatsapp}</a>
                  <DirectionsAction language={language} />
                </div>
              </div>
              <div className="hours-list" aria-label={t.hours}>
                <div className="hours-row"><span>{gu ? "સવાર" : "Morning"}</span><strong>10:00 AM – 2:00 PM</strong></div>
                <div className="hours-row"><span>{gu ? "વિરામ" : "Break"}</span><strong>2:00 PM – 4:00 PM</strong></div>
                <div className="hours-row"><span>{gu ? "સાંજ" : "Evening"}</span><strong>4:00 PM – 6:00 PM</strong></div>
              </div>
            </div>
          </div>
        </section>

        <section className="final-cta">
          <div className="container cta-inner">
            <div>
              <h2>{gu ? "વધુ સારી ગતિ તરફ પહેલું પગલું." : "Take the first step towards better movement."}</h2>
              <p>{t.contactText}</p>
            </div>
            <a className="button" href={route("/book-appointment")}>{t.book} <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-inner">
            <div>
              <a className="brand" href="#home">
                <Image src={logo} alt="" width={1254} height={1254} sizes="58px" />
                <span className="brand-copy"><strong>Shraddha Physio Care</strong><span>{t.footerTagline}</span></span>
              </a>
              <p>{gu ? "ફિઝિયોથેરાપી અને પુનર્વસન સેવા, ખેરાલુ." : "Physiotherapy and rehabilitation care in Kheralu."}</p>
            </div>
            <div>
              <h3>{gu ? "ઝડપી લિંક્સ" : "Explore"}</h3>
              <div className="footer-links">
                <a href={route("/about")}>{t.about}</a>
                <a href={route("/conditions")}>{t.conditions}</a>
                <a href={route("/treatments")}>{t.treatments}</a>
                <a href={route("/knowledge-centre")}>{t.knowledge}</a>
                <a href={route("/gallery")}>{t.gallery}</a>
                <a href={route("/contact")}>{t.contact}</a>
                <a href={route("/privacy-policy")}>{gu ? "ગોપનીયતા નીતિ" : "Privacy policy"}</a>
              </div>
            </div>
            <div>
              <h3>{t.contact}</h3>
              <div className="footer-links">
                <a href={`tel:+91${phone}`}>+91 {phone}</a>
                <a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
                <a href="#contact">{gu ? "ખેરાલુ, ગુજરાત" : "Kheralu, Gujarat"}</a>
                {clinic.googleBusinessProfileUrl && <a href={clinic.googleBusinessProfileUrl} target="_blank" rel="noreferrer">Google Business Profile</a>}
              </div>
              {clinic.socialLinks.length > 0 && <div className="footer-social">
                <h4>{gu ? "અમને અનુસરો" : "Follow"}</h4>
                <div className="footer-links">{clinic.socialLinks.map((link) => <a href={link.url} key={link.label} target="_blank" rel="noreferrer">{link.label}</a>)}</div>
              </div>}
              <button className="footer-action" type="button" onClick={() => window.dispatchEvent(new Event("open-analytics-settings"))}>{gu ? "ગોપનીયતા અને એનાલિટિક્સ સેટિંગ્સ" : "Privacy and analytics settings"}</button>
            </div>
          </div>
          <div className="copyright">© {new Date().getFullYear()} Shraddha Physio Care. {t.rights}</div>
        </div>
      </footer>

      <a className="whatsapp-float" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with Shraddha Physio Care on WhatsApp"><svg aria-hidden="true" viewBox="0 0 32 32" width="27" height="27" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 4a11 11 0 0 0-9.4 16.7L5 27l6.5-1.6A11 11 0 1 0 16 4Z" /><path d="M12 11c.5-.5 1.1-.4 1.4.3l1 2c.2.4.1.8-.2 1.1l-.8.8c1 1.8 2.4 3.2 4.2 4.1l.8-.9c.3-.3.7-.4 1.1-.2l2 1c.7.3.8 1 .3 1.5-.6.7-1.5 1.1-2.5 1-4.8-.7-8.5-4.4-9.2-9.2-.1-1 .3-1.9 1-2.5Z" /></svg></a>
      <div className="mobile-bottom" aria-label={gu ? "ઝડપી સંપર્ક" : "Quick contact"}>
        <a className="button secondary" href={whatsapp} target="_blank" rel="noreferrer">{t.whatsapp}</a>
        <a className="button" href={route("/book-appointment")}>{t.book} <span aria-hidden="true">↗</span></a>
      </div>
    </>
  );
}
