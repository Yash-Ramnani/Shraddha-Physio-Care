"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clinic, type Language, pageText } from "./site-data";

let currentLanguage: Language = "gu";
const languageListeners = new Set<() => void>();

function subscribeToLanguage(listener: () => void) {
  languageListeners.add(listener);
  return () => {
    languageListeners.delete(listener);
  };
}

function getLanguage() {
  return currentLanguage;
}

function getServerLanguage(): Language {
  return "gu";
}

function setSiteLanguage(language: Language) {
  currentLanguage = language;
  if (typeof window !== "undefined") {
    window.localStorage.setItem("shraddha-language", language);
    const url = new URL(window.location.href);
    url.searchParams.set("lang", language);
    window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`);
    document.documentElement.lang = language;
  }
  languageListeners.forEach((listener) => listener());
}

export function useSiteLanguage() {
  const language = useSyncExternalStore(subscribeToLanguage, getLanguage, getServerLanguage);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) {
      document.documentElement.lang = language;
      return;
    }
    initialized.current = true;
    const requested = new URLSearchParams(window.location.search).get("lang");
    const saved = window.localStorage.getItem("shraddha-language");
    if (requested === "en" || requested === "gu") setSiteLanguage(requested);
    else if (saved === "en" || saved === "gu") setSiteLanguage(saved);
    else document.documentElement.lang = language;
  }, [language]);

  return [language, setSiteLanguage] as const;
}

export function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();
  return <motion.div
    className={className}
    initial={reduceMotion ? false : { opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: reduceMotion ? 0 : 0.45, ease: "easeOut" }}
  >{children}</motion.div>;
}

export function SiteHeader({ language, setLanguage }: {
  language: Language;
  setLanguage: (language: Language) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = pageText[language];
  const links = [
    ["/", t.home],
    ["/about", t.about],
    ["/conditions", t.conditions],
    ["/treatments", t.treatments],
    ["/knowledge-centre", t.knowledge],
    ["/gallery", t.gallery],
    ["/contact", t.contact],
  ];
  const languageButton = (
    <button className="button secondary" type="button" onClick={() => { setLanguage(language === "gu" ? "en" : "gu"); setMenuOpen(false); }} aria-label={language === "gu" ? "Switch to English" : "ગુજરાતીમાં જુઓ"}>
      {language === "gu" ? "EN" : "ગુજ"}
    </button>
  );
  const appointment = <a className="button" href={`/book-appointment?lang=${language}`}>{t.book} <span aria-hidden="true">↗</span></a>;

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href={`/?lang=${language}`} aria-label={`${clinic.name} home`} onClick={() => setMenuOpen(false)}>
          <Image src="/images/logo.png" alt="Shraddha Physio Care logo" width={1254} height={1254} sizes="58px" />
          <span className="brand-copy"><strong>{clinic.name}</strong><span>{language === "gu" ? "વધુ સારું ચાલો, સ્વસ્થ જીવન જીવો." : "Move Better, Live Healthier."}</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([href, label]) => <a key={href} href={`${href}?lang=${language}`}>{label}</a>)}
          {languageButton}
          {appointment}
        </nav>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "×" : "☰"}</button>
      </div>
      <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation" hidden={!menuOpen}>
        {links.map(([href, label]) => <a key={href} href={`${href}?lang=${language}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
        {languageButton}
        {appointment}
      </nav>
    </header>
  );
}

export function SiteFooter({ language }: { language: Language }) {
  const t = pageText[language];
  const whatsappUrl = `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent("Hello Shraddha Physio Care, I would like to enquire about physiotherapy services and appointments.")}`;

  return <>
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div>
            <a className="brand" href={`/?lang=${language}`}>
              <Image src="/images/logo.png" alt="" width={1254} height={1254} sizes="58px" />
              <span className="brand-copy"><strong>{clinic.name}</strong><span>{language === "gu" ? "વધુ સારું ચાલો, સ્વસ્થ જીવન જીવો." : "Move Better, Live Healthier."}</span></span>
            </a>
            <p>{clinic.address[language]}</p>
          </div>
          <div>
            <h3>{language === "gu" ? "ઝડપી લિંક્સ" : "Explore"}</h3>
            <div className="footer-links">
              <a href={`/conditions?lang=${language}`}>{t.conditions}</a>
              <a href={`/treatments?lang=${language}`}>{t.treatments}</a>
              <a href={`/knowledge-centre?lang=${language}`}>{t.knowledge}</a>
              <a href={`/gallery?lang=${language}`}>{t.gallery}</a>
              <a href={`/privacy-policy?lang=${language}`}>{t.privacy}</a>
            </div>
          </div>
          <div>
            <h3>{t.contact}</h3>
            <div className="footer-links">
              <a href={`tel:+91${clinic.phone}`}>+91 {clinic.phone}</a>
              <a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a>
              <a href={`/contact?lang=${language}`}>{t.address}</a>
              <a href={`/book-appointment?lang=${language}`}>{t.book}</a>
              {clinic.googleBusinessProfileUrl && <a href={clinic.googleBusinessProfileUrl} target="_blank" rel="noreferrer">Google Business Profile</a>}
            </div>
            {clinic.socialLinks.length > 0 && <div className="footer-social">
              <h4>{t.social}</h4>
              <div className="footer-links">{clinic.socialLinks.map((link) => <a href={link.url} key={link.label} target="_blank" rel="noreferrer">{link.label}</a>)}</div>
            </div>}
            <button className="footer-action" type="button" onClick={() => window.dispatchEvent(new Event("open-analytics-settings"))}>{t.analyticsSettings}</button>
          </div>
        </div>
        <div className="copyright">© {new Date().getFullYear()} {clinic.name}. {language === "gu" ? "સર્વાધિકાર સુરક્ષિત." : "All rights reserved."}</div>
      </div>
    </footer>
    <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat with Shraddha Physio Care on WhatsApp"><svg aria-hidden="true" viewBox="0 0 32 32" width="27" height="27" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 4a11 11 0 0 0-9.4 16.7L5 27l6.5-1.6A11 11 0 1 0 16 4Z" /><path d="M12 11c.5-.5 1.1-.4 1.4.3l1 2c.2.4.1.8-.2 1.1l-.8.8c1 1.8 2.4 3.2 4.2 4.1l.8-.9c.3-.3.7-.4 1.1-.2l2 1c.7.3.8 1 .3 1.5-.6.7-1.5 1.1-2.5 1-4.8-.7-8.5-4.4-9.2-9.2-.1-1 .3-1.9 1-2.5Z" /></svg></a>
    <div className="mobile-bottom" aria-label={language === "gu" ? "ઝડપી સંપર્ક" : "Quick contact"}>
      <a className="button secondary" href={whatsappUrl} target="_blank" rel="noreferrer">{t.whatsapp}</a>
      <a className="button" href={`/book-appointment?lang=${language}`}>{t.book}</a>
    </div>
  </>;
}

export function DirectionsAction({ language }: { language: Language }) {
  const text = pageText[language];

  if (clinic.mapsUrl) {
    return <a className="button secondary" href={clinic.mapsUrl} target="_blank" rel="noreferrer">{text.directions}</a>;
  }

  return (
    <div className="directions-action">
      <button className="button secondary" type="button" disabled>{text.directions}</button>
      <small>{text.map}</small>
    </div>
  );
}
