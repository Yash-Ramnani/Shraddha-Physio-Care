import { clinic, pageText, type Language } from "./site-data";

export default function PhysiotherapistProfile({ language }: { language: Language }) {
  const text = pageText[language];

  return (
    <section className="section soft" id="physiotherapist">
      <div className="container">
        <div className="section-heading">
          <h2>{text.profileTitle}</h2>
        </div>
        <article className="profile-card">
          <div className="profile-copy">
            <h3>{clinic.physiotherapist}</h3>
            <p className="qualification">{clinic.qualification[language]}</p>
          </div>
        </article>
      </div>
    </section>
  );
}
