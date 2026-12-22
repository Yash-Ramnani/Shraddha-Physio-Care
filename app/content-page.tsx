"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type MouseEvent } from "react";
import ClinicGallery from "./clinic-gallery";
import PhysiotherapistProfile from "./physiotherapist-profile";
import TreatmentMediaGallery from "./treatment-media-gallery";
import {
  articleCategories,
  articles,
  clinic,
  clinicGallery,
  conditions,
  faqs,
  getPublishableTestimonials,
  isArticlePublished,
  journey,
  pageText,
  testimonials,
  treatments,
  treatmentDetails,
  type Language,
} from "./site-data";
import { DirectionsAction, Reveal, SiteFooter, SiteHeader, useSiteLanguage } from "./site-ui";

const publishedArticles = articles.filter(isArticlePublished);

function ShareLinks({ title, language }: { title: string; language: Language }) {
  const [copyStatus, setCopyStatus] = useState("");
  const text = pageText[language];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopyStatus(text.copied);
    } catch {
      setCopyStatus(text.copyError);
    }
  };

  const shareOnWhatsApp = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.open(`https://wa.me/?text=${encodeURIComponent(`${title} ${window.location.href}`)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="share-links" aria-label={text.share}>
      <span>{text.share}:</span>
      <a href="https://wa.me/" target="_blank" rel="noreferrer" onClick={shareOnWhatsApp}>WhatsApp</a>
      <button type="button" onClick={() => void copyLink()}>{text.copyLink}</button>
      {copyStatus && <span role="status">{copyStatus}</span>}
    </div>
  );
}

function SectionTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{description && <p>{description}</p>}</div>;
}

function Cards({ items, type, language }: { items: readonly { slug: string; title: Record<Language, string>; description?: Record<Language, string>; intro?: Record<Language, string> }[]; type: "conditions" | "treatments"; language: Language }) {
  const t = pageText[language];
  return <div className="content-card-grid">{items.map((item, index) => <Reveal className="content-card-reveal" key={item.slug}><a className="content-card" href={`/${type}/${item.slug}?lang=${language}`}>
    <span className="content-card-index">0{index + 1}</span>
    <h2>{item.title[language]}</h2>
    <p>{item.description?.[language] ?? item.intro?.[language]}</p>
    <span className="content-card-link">{t.learn} <span aria-hidden="true">↗</span></span>
  </a></Reveal>)}</div>;
}

export default function ContentPage({ path, title, description }: { path: string; title: string; description: string }) {
  const [language, setLanguage] = useSiteLanguage();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const t = pageText[language];
  const gu = language === "gu";
  const segments = path.split("/");
  const page = segments[0];
  const detail = segments[1];
  const whatsappUrl = `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent("Hello Shraddha Physio Care, I would like to enquire about physiotherapy services and appointments.")}`;

  const filteredArticles = useMemo(() => publishedArticles.filter((article) => {
    const matchesText = `${article.title[language]} ${article.excerpt[language]} ${article.category[language]}`.toLocaleLowerCase().includes(search.toLocaleLowerCase());
    const matchesCategory = !category || article.categorySlug === category;
    return matchesText && matchesCategory;
  }), [category, language, search]);

  const condition = conditions.find((item) => item.slug === detail);
  const treatment = treatments.find((item) => item.slug === detail);
  const article = articles.find((item) => item.slug === detail && isArticlePublished(item));

  let content;
  if (page === "about") {
    content = <main className="content-page">
      <section className="content-hero"><div className="container content-hero-inner"><span className="eyebrow">{t.about}</span><h1>{gu ? "વ્યક્તિગત કાળજી, આપનું સ્થાનિક ફિઝિયોથેરાપી ક્લિનિક." : "Personal attention at your local physiotherapy clinic."}</h1><p>{gu ? "શ્રદ્ધા ફિઝિયો કેર ખેરાલુમાં ફિઝિયોથેરાપી અને પુનર્વસન સેવા આપે છે. અમારી મુલાકાત લો અને તમારી જરૂરિયાતો અંગે ચર્ચા કરો." : "Shraddha Physio Care offers physiotherapy and rehabilitation services in Kheralu. Visit us to discuss your individual needs."}</p><a className="button" href={`/book-appointment?lang=${language}`}>{t.book}</a></div></section>
      <section className="section"><div className="container split"><div className="split-photo"><Image src={clinicGallery[0].src} alt={gu ? "શ્રદ્ધા ફિઝિયો કેરની સારવારની જગ્યા" : "Treatment space at Shraddha Physio Care"} width={clinicGallery[0].width} height={clinicGallery[0].height} sizes="(max-width: 700px) 100vw, 50vw" /></div><div className="split-copy"><span className="eyebrow">{t.clinic}</span><h2>{gu ? "સાંભળવું, મૂલ્યાંકન અને વ્યક્તિગત સંભાળ." : "Listening, assessment and individual care."}</h2><p>{gu ? "દરેક વ્યક્તિની જરૂરિયાત અલગ હોય છે. મુલાકાત દરમિયાન તમારી ચિંતાઓ, દૈનિક પ્રવૃત્તિઓ અને હેતુઓ અંગે વાત કરો. આગળની સંભાળ મૂલ્યાંકન અને તમારા સંજોગો પર આધારિત રહેશે." : "Every person's needs are different. Discuss your concerns, daily activities and goals during a visit. Any next steps depend on assessment and your circumstances."}</p></div></div></section>
      <PhysiotherapistProfile language={language} />
      <Journey language={language} />
      <Faq language={language} />
      <Stories language={language} />
    </main>;
  } else if (page === "conditions" && !detail) {
    content = <main className="content-page"><section className="section"><div className="container"><SectionTitle eyebrow={gu ? "વ્યક્તિગત મૂલ્યાંકન" : "Individual assessment"} title={t.allConditions} description={gu ? "દરેક તકલીફની તપાસ અને સંભાળ વ્યક્તિગત હોય છે. વધુ માહિતી માટે સંબંધિત વિષય પસંદ કરો." : "Assessment and care vary for each person. Select a topic to learn more."} /><Cards items={conditions} type="conditions" language={language} /><p className="medical-note">{t.disclaimer}</p></div></section></main>;
  } else if (condition) {
    const related = conditions.filter((item) => item.slug !== condition.slug).slice(0, 3);
    content = <main className="content-page"><section className="content-hero"><div className="container content-hero-inner"><a className="back-link" href={`/conditions?lang=${language}`}>← {t.allConditions}</a><span className="eyebrow">{gu ? "માહિતી અને માર્ગદર્શન" : "Information and guidance"}</span><h1>{condition.title[language]}</h1><p>{condition.intro[language]}</p><a className="button" href={`/book-appointment?lang=${language}`}>{t.book}</a></div></section><section className="section"><div className="container detail-layout"><div><h2>{t.symptoms}</h2><ul className="check-list">{condition.symptoms[language].map((item) => <li key={item}>{item}</li>)}</ul><h2>{t.factors}</h2><ul className="check-list">{condition.factors[language].map((item) => <li key={item}>{item}</li>)}</ul><h2>{t.approaches}</h2><ul className="check-list">{condition.approaches[language].map((item) => <li key={item}>{item}</li>)}</ul><p className="medical-note">{t.disclaimer}</p></div><aside className="detail-aside"><span className="eyebrow">{t.appointment}</span><h2>{gu ? "તમારી સ્થિતિ અંગે ચર્ચા કરો." : "Discuss your situation."}</h2><p>{t.pending}</p><p>{t.localClinic}</p><div className="contact-links"><a className="button" href={`/book-appointment?lang=${language}`}>{t.book}</a><a className="button secondary" href={`tel:+91${clinic.phone}`}>{t.call}</a></div><a className="text-link" href={whatsappUrl} target="_blank" rel="noreferrer">{t.whatsapp} ↗</a><a className="text-link" href={`/contact?lang=${language}`}>{t.address} ↗</a></aside></div><div className="container related-block"><h2>{gu ? "સંબંધિત વિષયો" : "Related topics"}</h2><Cards items={related} type="conditions" language={language} /></div></section></main>;
  } else if (page === "treatments" && !detail) {
    content = <main className="content-page"><section className="section"><div className="container"><SectionTitle eyebrow={gu ? "મૂલ્યાંકન આધારિત સેવા" : "Assessment-led services"} title={t.allTreatments} description={gu ? "ક્લિનિક દ્વારા દર્શાવેલી સારવાર વિશે જાણો. યોગ્યતા અને વિગતો અંગે ફિઝિયોથેરાપિસ્ટ સાથે વાત કરો." : "Explore services featured by the clinic. Discuss suitability and details with the physiotherapist."} /><Cards items={treatments} type="treatments" language={language} /></div></section></main>;
  } else if (treatment) {
    const details = treatmentDetails[treatment.slug];
    content = (
      <main className="content-page">
        <section className="content-hero">
          <div className="container content-hero-inner">
            <a className="back-link" href={`/treatments?lang=${language}`}>← {t.allTreatments}</a>
            <span className="eyebrow">{gu ? "ક્લિનિક સેવા" : "Clinic service"}</span>
            <h1>{treatment.title[language]}</h1>
            <p>{treatment.description[language]}</p>
            <a className="button" href={`/book-appointment?lang=${language}`}>{t.book}</a>
          </div>
        </section>
        <section className="section">
          <div className="container treatment-detail-grid">
            <div>
              <h2>{t.benefits}</h2>
              <p>{details.potentialBenefits[language]}</p>
              <h2>{t.whatToExpect}</h2>
              <p>{details.whatToExpect[language]}</p>
              {details.relatedConditions.length > 0 && (
                <>
                  <h2>{t.conditions}</h2>
                  {details.relatedConditions.map((slug) => {
                    const related = conditions.find((item) => item.slug === slug);
                    return related ? <a className="text-link" href={`/conditions/${slug}?lang=${language}`} key={slug}>{related.title[language]} ↗</a> : null;
                  })}
                </>
              )}
              <p>{t.localClinic}</p>
              <div className="contact-links">
                <a className="button" href={`/book-appointment?lang=${language}`}>{t.book}</a>
                <a className="button secondary" href={`tel:+91${clinic.phone}`}>{t.call}</a>
              </div>
              <a className="text-link" href={whatsappUrl} target="_blank" rel="noreferrer">{t.whatsapp} ↗</a>
              <a className="text-link" href={`/contact?lang=${language}`}>{t.address} ↗</a>
              <ShareLinks title={treatment.title[language]} language={language} />
              <p className="medical-note">{t.disclaimer}</p>
            </div>
            <TreatmentMediaGallery media={details.media} language={language} />
          </div>
        </section>
      </main>
    );
  } else if (page === "knowledge-centre" && !detail) {
    const categories = articleCategories.filter((item) =>
      publishedArticles.some((publishedArticle) => publishedArticle.categorySlug === item.slug),
    );
    content = (
      <main className="content-page">
        <section className="section">
          <div className="container">
            <SectionTitle
              eyebrow={gu ? "શૈક્ષણિક લેખો" : "Educational articles"}
              title={t.knowledge}
              description={gu
                ? "રોજિંદા હલનચલન અને ફિઝિયોથેરાપી અંગે સામાન્ય માહિતી. લેખો વ્યક્તિગત સલાહનો વિકલ્પ નથી."
                : "General information about movement and physiotherapy. Articles are not a substitute for individual advice."}
            />
            <div className="article-tools">
              <label className="search-field">
                <span className="visually-hidden">{t.search}</span>
                <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t.search} />
              </label>
              {publishedArticles.length > 0 && (
                <div className="category-pills" role="group" aria-label={gu ? "લેખોની કેટેગરી" : "Article categories"}>
                  <button className={!category ? "active" : ""} type="button" aria-pressed={!category} onClick={() => setCategory("")}>
                    {t.allCategories}
                  </button>
                  {categories.map((item) => (
                    <button
                      className={category === item.slug ? "active" : ""}
                      type="button"
                      aria-pressed={category === item.slug}
                      key={item.slug}
                      onClick={() => setCategory(item.slug)}
                    >
                      {item.title[language]}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="content-card-grid">
              {filteredArticles.map((item) => (
                <article className="content-card article-card" key={item.slug}>
                  {item.featuredImage && (
                    <Image
                      className="article-featured-image"
                      src={item.featuredImage}
                      alt={item.title[language]}
                      width={1200}
                      height={800}
                      sizes="(max-width: 700px) 100vw, 33vw"
                    />
                  )}
                  <span className="eyebrow">{item.category[language]}</span>
                  <h2>{item.title[language]}</h2>
                  <p>{item.excerpt[language]}</p>
                  {item.date && (
                    <small>
                      {new Date(item.date).toLocaleDateString(gu ? "gu-IN" : "en-IN")}
                      {item.updatedAt && ` · ${t.updated} ${new Date(item.updatedAt).toLocaleDateString(gu ? "gu-IN" : "en-IN")}`}
                      {` · ${item.minutes} ${gu ? "મિનિટ વાંચન" : "min read"}`}
                    </small>
                  )}
                  <a className="content-card-link" href={`/knowledge-centre/${item.slug}?lang=${language}`}>{t.read} ↗</a>
                </article>
              ))}
            </div>
            {filteredArticles.length === 0 && (
              <p className="medical-note">
                {publishedArticles.length === 0 && !search && !category
                  ? t.articlesPending
                  : t.noResults}
              </p>
            )}
            {publishedArticles.length > 0 && <p className="medical-note">{t.reviewed}</p>}
          </div>
        </section>
      </main>
    );
  } else if (article) {
    const related = publishedArticles.filter((item) => item.slug !== article.slug)
      .sort((left, right) => Number(right.categorySlug === article.categorySlug) - Number(left.categorySlug === article.categorySlug))
      .slice(0, 2);
    content = (
      <main className="content-page">
        <article className="section article-detail">
          <div className="article-body">
            <a className="back-link" href={`/knowledge-centre?lang=${language}`}>← {t.knowledge}</a>
            <span className="eyebrow">{article.category[language]}</span>
            <h1>{article.title[language]}</h1>
            {(article.date || article.updatedAt) && (
              <p className="article-meta">
                {article.date && new Date(article.date).toLocaleDateString(gu ? "gu-IN" : "en-IN")}
                {article.updatedAt && ` · ${t.updated} ${new Date(article.updatedAt).toLocaleDateString(gu ? "gu-IN" : "en-IN")}`}
                {` · ${article.minutes} ${gu ? "મિનિટ વાંચન" : "min read"}`}
              </p>
            )}
            {(article.author || article.reviewer) && (
              <p className="article-contributors">
                {article.author && `${t.author}: ${article.author.name}${article.author.qualification ? ` (${article.author.qualification})` : ""}`}
                {article.author && article.reviewer && " · "}
                {article.reviewer && `${t.reviewer}: ${article.reviewer.name}${article.reviewer.qualification ? ` (${article.reviewer.qualification})` : ""}`}
              </p>
            )}
            {article.featuredImage && (
              <Image
                className="article-detail-image"
                src={article.featuredImage}
                alt={article.title[language]}
                width={1200}
                height={800}
                sizes="(max-width: 900px) 100vw, 760px"
                preload
              />
            )}
            <p className="article-excerpt">{article.excerpt[language]}</p>
            {article.body[language].map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <p className="medical-note">{t.articleNotice}</p>
            <ShareLinks title={article.title[language]} language={language} />
          </div>
        </article>
        {related.length > 0 && (
          <section className="section soft">
            <div className="container">
              <h2 className="related-heading">{t.related}</h2>
              <div className="content-card-grid">
                {related.map((item) => (
                  <a className="content-card" href={`/knowledge-centre/${item.slug}?lang=${language}`} key={item.slug}>
                    <span className="eyebrow">{item.category[language]}</span>
                    <h2>{item.title[language]}</h2>
                    <p>{item.excerpt[language]}</p>
                    <span className="content-card-link">{t.read} ↗</span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    );
  } else if (page === "gallery") {
    content = (
      <main className="content-page">
        <section className="section">
          <div className="container">
            <SectionTitle
              eyebrow={gu ? "ક્લિનિકની ઝલક" : "Inside the clinic"}
              title={t.gallery}
              description={gu
                ? "શ્રદ્ધા ફિઝિયો કેરની વાસ્તવિક જગ્યાઓની તસવીરો."
                : "Real photographs of spaces at Shraddha Physio Care."}
            />
            <ClinicGallery language={language} showCategories />
          </div>
        </section>
      </main>
    );
  } else if (page === "contact") {
    content = <main className="content-page"><section className="section"><div className="container"><SectionTitle eyebrow={gu ? "અમે મદદ માટે અહીં છીએ" : "We are here to help"} title={t.contact} description={gu ? "સેવા અને મુલાકાત અંગે પૂછપરછ માટે ક્લિનિકનો સંપર્ક કરો." : "Contact the clinic with questions about services or appointments."} /><div className="contact-page-grid"><div className="contact-card"><span className="eyebrow">{t.address}</span><h2>{clinic.name}</h2><p>{clinic.address[language]}</p><a className="text-link" href={`tel:+91${clinic.phone}`}>+91 {clinic.phone} ↗</a><div className="contact-links"><a className="button" href={`tel:+91${clinic.phone}`}>{t.call}</a><a className="button secondary" href={whatsappUrl} target="_blank" rel="noreferrer">{t.whatsapp}</a><a className="button" href={`/book-appointment?lang=${language}`}>{t.book}</a></div></div><div className="map-placeholder"><span aria-hidden="true">⌖</span><strong>{t.address}</strong><p>{clinic.address[language]}</p><DirectionsAction language={language} /></div><div className="contact-card"><span className="eyebrow">{t.opening}</span><div className="hours-list">{clinic.hours.map((row) => <div className="hours-row" key={row.en}><span>{row[language]}</span><strong>{row.time}</strong></div>)}</div><p>{gu ? "રવિવાર અથવા રજાના સમયની પુષ્ટિ માટે ક્લિનિકનો સંપર્ક કરો." : "Contact the clinic to confirm Sunday or holiday hours."}</p></div></div></div></section></main>;
  } else if (page === "privacy-policy") {
    content = <main className="content-page"><section className="section"><div className="container article-body"><SectionTitle eyebrow={gu ? "તમારી માહિતી" : "Your information"} title={t.privacy} /><h2>{gu ? "માહિતીનો ઉપયોગ" : "How information is used"}</h2><p>{t.privacyText}</p><h2>{gu ? "જરૂરી માહિતી" : "Information requested"}</h2><p>{gu ? "મુલાકાતની વિનંતી માટે નામ, ફોન નંબર, પસંદ કરેલ સમય અને વૈકલ્પિક માહિતી પૂછવામાં આવે છે. બિનજરૂરી આરોગ્ય વિગતો મોકલશો નહીં." : "Appointment requests ask for a name, phone number, preferred time and optional details. Do not send unnecessary medical information."}</p><h2>{gu ? "સંપર્ક" : "Contact"}</h2><p>{clinic.name}, {clinic.address[language]} <a className="text-link" href={`tel:+91${clinic.phone}`}>+91 {clinic.phone}</a></p></div></section></main>;
  } else {
    content = <main className="content-page"><section className="section"><div className="container"><SectionTitle eyebrow={clinic.name} title={title} description={description} /><Link className="button" href="/">{t.home}</Link></div></section></main>;
  }

  return <><SiteHeader language={language} setLanguage={setLanguage} />{content}<SiteFooter language={language} /></>;
}

export function Journey({ language }: { language: Language }) {
  const [active, setActive] = useState(0);
  const gu = language === "gu";
  return <section className="section soft"><div className="container"><SectionTitle eyebrow={gu ? "તમારી મુલાકાત" : "Your visit"} title={pageText[language].journey} description={gu ? "દરેક વ્યક્તિનો અનુભવ અલગ હોય છે. આ સામાન્ય મુલાકાતના તબક્કા છે." : "Each person's experience is different. These are general stages of a visit."} /><div className="journey-grid">{journey.map((step, index) => <button type="button" className={`journey-step ${active === index ? "active" : ""}`} onClick={() => setActive(index)} key={step.en} aria-pressed={active === index}><span>{step.icon}</span><strong>{step[language]}</strong></button>)}</div><p className="journey-note">{gu ? `પગલું ${active + 1}:` : `Step ${active + 1}:`} {gu ? "તમારા વ્યક્તિગત સંજોગો અનુસાર ફિઝિયોથેરાપિસ્ટ સાથે આગળની પ્રક્રિયા નક્કી કરો." : "Discuss the next step with your physiotherapist based on your individual circumstances."}</p></div></section>;
}

export function Faq({ language }: { language: Language }) {
  return <section className="section soft"><div className="container"><SectionTitle eyebrow={language === "gu" ? "વારંવાર પૂછાતા પ્રશ્નો" : "Helpful information"} title={language === "gu" ? "તમારા પ્રશ્નોના જવાબ." : "Answers to common questions."} /><div className="faq-list">{faqs.map((item) => <details className="faq-item" key={item.question.en}><summary>{item.question[language]}</summary><p>{item.answer[language]}</p></details>)}</div></div></section>;
}

export function Stories({ language }: { language: Language }) {
  const gu = language === "gu";
  const visibleTestimonials = getPublishableTestimonials(testimonials);
  return (
    <section className="section">
      <div className="container">
        <SectionTitle
          eyebrow={pageText[language].stories}
          title={gu ? "સાચા અનુભવો, યોગ્ય સંમતિ સાથે." : "Real experiences, shared with permission."}
          description={visibleTestimonials.length > 0 ? pageText[language].consent : undefined}
        />
        {visibleTestimonials.length > 0 ? (
          <div className="testimonial-grid">
            {visibleTestimonials.map((item) => (
              <figure className="testimonial-card" key={item.id}>
                <blockquote>{item.quote[language]}</blockquote>
                {item.attribution?.[language] && <figcaption>{item.attribution[language]}</figcaption>}
              </figure>
            ))}
          </div>
        ) : (
          <div className="story-placeholder">
            <span aria-hidden="true">♡</span>
            <p>{pageText[language].noStories}</p>
            <small>{pageText[language].consent}</small>
          </div>
        )}
      </div>
    </section>
  );
}
