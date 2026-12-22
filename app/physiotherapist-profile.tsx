import Image from "next/image";
import { clinic, pageText, type Language } from "./site-data";

export default function PhysiotherapistProfile({ language }: { language: Language }) {
  const text = pageText[language];
  const biography = clinic.physiotherapistBiography?.[language].trim()
    ? clinic.physiotherapistBiography[language]
    : text.biographyPending;

  return (
    <section className="section soft" id="physiotherapist">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">{text.profileEyebrow}</span>
          <h2>{text.profileTitle}</h2>
          <p>{text.profileIntro}</p>
        </div>
        <article className="profile-card">
          {clinic.physiotherapistPortrait ? (
            <Image
              className="profile-portrait"
              src={clinic.physiotherapistPortrait}
              alt={text.portraitAlt}
              width={720}
              height={900}
              sizes="(max-width: 700px) 100vw, 260px"
            />
          ) : (
            <div className="profile-portrait-placeholder" role="img" aria-label={text.portraitPending}>
              <svg aria-hidden="true" viewBox="0 0 80 80" fill="none">
                <circle cx="40" cy="28" r="13" />
                <path d="M15 69c2-15 11-23 25-23s23 8 25 23" />
              </svg>
              <span>{text.portraitPending}</span>
            </div>
          )}
          <div className="profile-copy">
            <span className="eyebrow">{language === "gu" ? "ફિઝિયોથેરાપિસ્ટ" : "Physiotherapist"}</span>
            <h3>{clinic.physiotherapist}</h3>
            <p className="qualification">{clinic.qualification[language]}</p>
            <p className="profile-biography">
              {biography}
            </p>
            <div className="contact-links">
              <a className="button" href={`/book-appointment?lang=${language}`}>{text.book}</a>
              <a className="button secondary" href={`tel:+91${clinic.phone}`}>{text.call}</a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
