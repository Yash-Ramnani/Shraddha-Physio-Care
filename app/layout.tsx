import type { Metadata } from "next";
import type { ReactNode } from "react";

const globalStyles = `
  :root {
    color-scheme: light;
    --navy: #092f60;
    --magenta: #e81778;
    --pink: #fce8f2;
    --canvas: #fff8fc;
    --ink: #172b45;
    --muted: #64748b;
    --line: #f2c7db;
    --white: #fff;
    --serif: Georgia, "Times New Roman", serif;
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; scroll-padding-top: 92px; }
  body {
    margin: 0;
    background: var(--white);
    color: var(--ink);
    font-family: Arial, Helvetica, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  a { color: inherit; text-decoration: none; }
  button, a { -webkit-tap-highlight-color: transparent; }
  button { font: inherit; }
  img { display: block; max-width: 100%; }
  ::selection { background: #f7c8df; color: var(--navy); }
  .site-header {
    position: sticky; top: 0; z-index: 20; background: rgba(255,255,255,.94);
    border-bottom: 1px solid rgba(9,47,96,.07); backdrop-filter: blur(16px);
  }
  .header-inner {
    width: min(1200px, calc(100% - 48px)); min-height: 82px; margin: auto;
    display: flex; align-items: center; justify-content: space-between; gap: 30px;
  }
  .brand { display: inline-flex; align-items: center; gap: 12px; min-width: 190px; }
  .brand img { width: 58px; height: 58px; object-fit: contain; }
  .brand-copy { display: grid; gap: 3px; }
  .brand-copy strong { color: var(--navy); font-size: 15px; letter-spacing: -.3px; }
  .brand-copy span { color: var(--muted); font-size: 10px; letter-spacing: .6px; }
  .desktop-nav { display: flex; align-items: center; gap: clamp(14px, 2vw, 28px); }
  .desktop-nav a:not(.button) { color: #40546c; font-size: 13px; font-weight: 600; transition: color .2s ease; }
  .desktop-nav a:hover:not(.button) { color: var(--magenta); }
  .button {
    display: inline-flex; align-items: center; justify-content: center; gap: 9px;
    min-height: 48px; padding: 0 22px; border: 0; border-radius: 999px;
    background: var(--magenta); color: var(--white); font-weight: 700; font-size: 14px;
    box-shadow: 0 10px 24px rgba(232,23,120,.18); transition: transform .2s ease, box-shadow .2s ease;
  }
  .button:hover { transform: translateY(-2px); box-shadow: 0 14px 28px rgba(232,23,120,.24); }
  .button.secondary { color: var(--navy); background: var(--white); border: 1px solid var(--line); box-shadow: none; }
  .menu-toggle { display: none; width: 44px; height: 44px; border: 1px solid var(--line); border-radius: 50%; color: var(--navy); background: white; font-size: 20px; }
  .mobile-nav { display: none; }
  .hero {
    overflow: hidden; position: relative; background: var(--canvas);
    background-image: radial-gradient(ellipse at 91% 10%, rgba(232,23,120,.08), transparent 30%);
  }
  .hero-inner {
    width: min(1200px, calc(100% - 48px)); margin: auto; min-height: 600px;
    display: grid; grid-template-columns: 1fr 1.03fr; align-items: center; gap: 56px; padding: 52px 0 64px;
  }
  .eyebrow { display: inline-flex; align-items: center; gap: 9px; color: var(--magenta); font-size: 11px; font-weight: 800; letter-spacing: 1.8px; text-transform: uppercase; }
  .eyebrow:before { content: ""; width: 25px; height: 1px; background: currentColor; }
  .hero h1 { max-width: 590px; margin: 23px 0 19px; color: var(--navy); font-family: var(--serif); font-size: clamp(50px, 6vw, 78px); font-weight: 500; letter-spacing: -3.2px; line-height: .99; }
  .hero h1 em { color: var(--magenta); font-style: normal; }
  .hero-copy { max-width: 510px; margin: 0; color: #5e6f83; font-size: 16px; line-height: 1.8; }
  .hero-actions { display: flex; flex-wrap: wrap; gap: 13px; margin-top: 30px; }
  .hero-note { display: flex; align-items: center; gap: 11px; margin-top: 27px; color: var(--muted); font-size: 12px; }
  .note-dot { display: grid; width: 31px; height: 31px; place-items: center; border-radius: 50%; background: #f9dce9; color: var(--magenta); font-size: 14px; }
  .hero-visual { position: relative; min-height: 470px; }
  .hero-photo { position: absolute; inset: 0 22px 18px 34px; overflow: hidden; border-radius: 180px 180px 32px 32px; box-shadow: 0 30px 70px rgba(9,47,96,.16); }
  .hero-photo img { width: 100%; height: 100%; object-fit: cover; object-position: center; }
  .photo-label { position: absolute; right: 0; bottom: 0; width: 205px; padding: 18px 20px; border: 1px solid rgba(255,255,255,.7); border-radius: 18px; background: rgba(255,255,255,.94); box-shadow: 0 16px 36px rgba(9,47,96,.13); }
  .photo-label span { display: block; margin-bottom: 7px; color: var(--magenta); font-size: 10px; font-weight: 800; letter-spacing: 1.4px; text-transform: uppercase; }
  .photo-label strong { display: block; color: var(--navy); font-family: var(--serif); font-size: 19px; font-weight: 500; line-height: 1.25; }
  .photo-mark { position: absolute; top: 35px; left: 0; z-index: 1; display: grid; width: 76px; height: 76px; place-items: center; border: 1px solid rgba(232,23,120,.22); border-radius: 50%; background: #fff; color: var(--magenta); font-family: var(--serif); font-size: 27px; box-shadow: 0 12px 28px rgba(9,47,96,.09); }
  .section { padding: 96px 0; }
  .section.soft { background: var(--canvas); }
  .container { width: min(1200px, calc(100% - 48px)); margin: auto; }
  .section-heading { max-width: 700px; margin: 0 auto 42px; text-align: center; }
  .section-heading h2 { margin: 15px 0 12px; color: var(--navy); font-family: var(--serif); font-size: clamp(34px, 4vw, 50px); font-weight: 500; letter-spacing: -1.5px; line-height: 1.12; }
  .section-heading p { max-width: 600px; margin: auto; color: var(--muted); font-size: 15px; line-height: 1.75; }
  .service-strip { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
  .service-tile { min-height: 112px; display: flex; align-items: center; gap: 15px; padding: 21px; border: 1px solid #f1e7ed; border-radius: 18px; background: var(--white); transition: transform .2s ease, border-color .2s ease; }
  .service-tile:hover { transform: translateY(-3px); border-color: var(--line); }
  .service-icon { display: grid; flex: 0 0 45px; width: 45px; height: 45px; place-items: center; border-radius: 14px; background: var(--pink); color: var(--magenta); font-size: 19px; }
  .service-tile strong { color: var(--navy); font-size: 14px; }
  .service-tile span span { display: block; margin-top: 5px; color: var(--muted); font-size: 11px; line-height: 1.45; }
  .split { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 76px; }
  .split-photo { position: relative; min-height: 480px; overflow: hidden; border-radius: 26px; background: var(--pink); }
  .split-photo img { width: 100%; height: 100%; min-height: 480px; object-fit: cover; }
  .photo-caption { position: absolute; left: 20px; bottom: 20px; padding: 13px 17px; border-radius: 12px; background: rgba(255,255,255,.95); color: var(--navy); font-size: 12px; font-weight: 700; }
  .split-copy .eyebrow { margin-bottom: 4px; }
  .split-copy h2 { margin: 14px 0 15px; color: var(--navy); font-family: var(--serif); font-size: clamp(35px, 4vw, 49px); font-weight: 500; letter-spacing: -1.5px; line-height: 1.12; }
  .split-copy p { margin: 0; color: var(--muted); font-size: 15px; line-height: 1.8; }
  .check-list { display: grid; gap: 13px; margin: 25px 0 30px; padding: 0; list-style: none; }
  .check-list li { display: flex; align-items: flex-start; gap: 11px; color: #3d5067; font-size: 14px; line-height: 1.55; }
  .check-list li:before { content: "✓"; display: grid; flex: 0 0 22px; width: 22px; height: 22px; place-items: center; margin-top: -1px; border-radius: 50%; background: var(--pink); color: var(--magenta); font-size: 12px; font-weight: 800; }
  .treatment-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .treatment { position: relative; min-height: 185px; padding: 25px; overflow: hidden; border: 1px solid #f1e3eb; border-radius: 20px; background: #fff; }
  .treatment:after { content: ""; position: absolute; right: -25px; bottom: -50px; width: 130px; height: 130px; border: 1px solid #f7d8e7; border-radius: 50%; }
  .treatment-number { color: var(--magenta); font-family: var(--serif); font-size: 25px; }
  .treatment h3 { margin: 17px 0 8px; color: var(--navy); font-size: 16px; }
  .treatment p { max-width: 285px; margin: 0; color: var(--muted); font-size: 13px; line-height: 1.65; }
  .profile-card { display: grid; grid-template-columns: 140px 1fr; align-items: center; gap: 26px; max-width: 760px; margin: auto; padding: 32px; border: 1px solid var(--line); border-radius: 22px; background: white; }
  .profile-mark { display: grid; width: 130px; height: 130px; place-items: center; border-radius: 50%; background: linear-gradient(145deg, #fce8f2, #f9d0e3); color: var(--magenta); font-family: var(--serif); font-size: 38px; }
  .profile-card h3 { margin: 0 0 7px; color: var(--navy); font-family: var(--serif); font-size: 27px; font-weight: 500; }
  .profile-card p { margin: 0; color: var(--muted); font-size: 14px; line-height: 1.7; }
  .profile-card .qualification { margin-bottom: 13px; color: var(--magenta); font-weight: 700; }
  .gallery-grid { display: grid; grid-template-columns: 1.2fr .8fr .8fr; grid-template-rows: 215px 215px; gap: 14px; }
  .gallery-item { position: relative; overflow: hidden; border-radius: 18px; background: var(--pink); }
  .gallery-item:first-child { grid-row: span 2; }
  .gallery-item img { width: 100%; height: 100%; object-fit: cover; transition: transform .45s ease; }
  .gallery-item:hover img { transform: scale(1.035); }
  .gallery-item span { position: absolute; left: 13px; bottom: 13px; padding: 8px 11px; border-radius: 999px; background: rgba(255,255,255,.94); color: var(--navy); font-size: 11px; font-weight: 700; }
  .hours-panel { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 35px; padding: 34px; border-radius: 23px; background: var(--navy); color: #fff; }
  .hours-panel h2 { margin: 0 0 9px; font-family: var(--serif); font-size: 33px; font-weight: 500; }
  .hours-panel p { margin: 0; color: rgba(255,255,255,.72); font-size: 14px; line-height: 1.7; }
  .hours-list { display: grid; gap: 10px; min-width: 230px; }
  .hours-row { display: flex; justify-content: space-between; gap: 20px; padding-bottom: 9px; border-bottom: 1px solid rgba(255,255,255,.18); color: rgba(255,255,255,.78); font-size: 12px; }
  .hours-row strong { color: white; font-weight: 700; }
  .contact-links { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 23px; }
  .final-cta { padding: 64px 0; background: linear-gradient(115deg, #fce8f2, #fff8fc 67%, #f9e3ed); }
  .cta-inner { display: flex; align-items: center; justify-content: space-between; gap: 28px; }
  .cta-inner h2 { margin: 0 0 8px; color: var(--navy); font-family: var(--serif); font-size: clamp(30px, 4vw, 43px); font-weight: 500; letter-spacing: -1px; }
  .cta-inner p { margin: 0; color: var(--muted); font-size: 14px; }
  .footer { padding: 42px 0 90px; background: #092849; color: white; }
  .footer-inner { display: grid; grid-template-columns: 1.5fr 1fr 1fr; gap: 40px; }
  .footer .brand-copy strong { color: white; }
  .footer .brand-copy span { color: rgba(255,255,255,.65); }
  .footer p, .footer a { color: rgba(255,255,255,.72); font-size: 12px; line-height: 1.8; }
  .footer h3 { margin: 6px 0 14px; font-size: 13px; }
  .footer-links { display: grid; gap: 5px; }
  .copyright { margin-top: 32px; padding-top: 18px; border-top: 1px solid rgba(255,255,255,.15); color: rgba(255,255,255,.55); font-size: 11px; }
  .mobile-bottom { display: none; }
  @media (max-width: 900px) {
    .desktop-nav { gap: 14px; }
    .desktop-nav a:not(.button) { font-size: 12px; }
    .header-inner { width: min(100% - 32px, 760px); }
    .hero-inner { gap: 30px; min-height: 550px; }
    .hero-visual { min-height: 410px; }
    .split { gap: 40px; }
    .service-strip { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 700px) {
    html { scroll-padding-top: 76px; }
    .header-inner { min-height: 72px; }
    .brand { min-width: 0; gap: 8px; }
    .brand img { width: 48px; height: 48px; }
    .brand-copy strong { font-size: 13px; }
    .brand-copy span { font-size: 9px; }
    .desktop-nav { display: none; }
    .menu-toggle { display: grid; place-items: center; }
    .mobile-nav { position: absolute; top: calc(100% + 1px); left: 0; right: 0; display: grid; gap: 0; padding: 8px 20px 18px; border-bottom: 1px solid var(--line); background: white; box-shadow: 0 18px 26px rgba(9,47,96,.08); }
    .mobile-nav a:not(.button) { padding: 13px 5px; border-bottom: 1px solid #f5edf1; color: var(--navy); font-size: 14px; font-weight: 600; }
    .mobile-nav .button { margin-top: 14px; }
    .hero-inner { width: min(100% - 36px, 520px); grid-template-columns: 1fr; gap: 30px; padding: 54px 0 46px; }
    .hero h1 { margin-top: 17px; font-size: clamp(48px, 13vw, 68px); letter-spacing: -2.6px; }
    .hero-copy { font-size: 14px; line-height: 1.75; }
    .hero-actions { gap: 10px; margin-top: 23px; }
    .button { min-height: 46px; padding: 0 18px; font-size: 13px; }
    .hero-visual { min-height: 350px; }
    .hero-photo { inset: 0 12px 12px 19px; border-radius: 130px 130px 25px 25px; }
    .photo-mark { top: 21px; left: 0; width: 60px; height: 60px; font-size: 22px; }
    .photo-label { width: 175px; padding: 14px 15px; }
    .photo-label strong { font-size: 16px; }
    .section { padding: 70px 0; }
    .container { width: min(100% - 36px, 520px); }
    .section-heading { margin-bottom: 29px; }
    .section-heading h2 { font-size: 36px; }
    .section-heading p { font-size: 14px; }
    .service-strip { gap: 10px; }
    .service-tile { min-height: 100px; gap: 10px; padding: 14px 12px; border-radius: 15px; }
    .service-icon { flex-basis: 38px; width: 38px; height: 38px; border-radius: 12px; font-size: 16px; }
    .service-tile strong { font-size: 12px; }
    .service-tile span span { font-size: 10px; }
    .split { grid-template-columns: 1fr; gap: 30px; }
    .split-photo, .split-photo img { min-height: 315px; }
    .split-copy h2 { font-size: 38px; }
    .treatment-grid { grid-template-columns: repeat(2, 1fr); gap: 10px; }
    .treatment { min-height: 165px; padding: 17px; border-radius: 16px; }
    .treatment h3 { margin: 12px 0 7px; font-size: 14px; }
    .treatment p { font-size: 11px; }
    .treatment-number { font-size: 21px; }
    .profile-card { grid-template-columns: 1fr; gap: 17px; padding: 23px; text-align: center; }
    .profile-mark { width: 92px; height: 92px; margin: auto; font-size: 29px; }
    .profile-card h3 { font-size: 24px; }
    .gallery-grid { grid-template-columns: 1fr 1fr; grid-template-rows: 240px 150px; gap: 10px; }
    .gallery-item:first-child { grid-row: auto; grid-column: span 2; }
    .gallery-item span { left: 8px; bottom: 8px; padding: 7px 9px; font-size: 10px; }
    .hours-panel { grid-template-columns: 1fr; gap: 22px; padding: 25px 21px; }
    .hours-panel h2 { font-size: 29px; }
    .hours-list { min-width: 0; }
    .cta-inner { align-items: flex-start; flex-direction: column; }
    .footer { padding-bottom: 102px; }
    .footer-inner { grid-template-columns: 1fr 1fr; gap: 26px 18px; }
    .footer-inner > div:first-child { grid-column: span 2; }
    .mobile-bottom { position: fixed; z-index: 18; right: 0; bottom: 0; left: 0; display: grid; grid-template-columns: 1fr 1.35fr; gap: 9px; padding: 10px 14px calc(10px + env(safe-area-inset-bottom)); border-top: 1px solid #f2d6e4; background: rgba(255,255,255,.96); backdrop-filter: blur(14px); }
    .mobile-bottom .button { min-height: 45px; padding: 0 12px; font-size: 12px; }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *:before, *:after { scroll-behavior: auto !important; transition-duration: .01ms !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
  }
`;

export const metadata: Metadata = {
  title: "Shraddha Physio Care | Physiotherapy Clinic in Kheralu",
  description:
    "Move better and live healthier with Shraddha Physio Care in Kheralu, Gujarat. Explore physiotherapy services, clinic details and appointment enquiries.",
  openGraph: {
    title: "Shraddha Physio Care | Physiotherapy Clinic in Kheralu",
    description:
      "Personalised physiotherapy and rehabilitation care in Kheralu, Gujarat.",
    type: "website",
    locale: "gu_IN",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="gu">
      <body>
        {children}
        <style>{globalStyles}</style>
      </body>
    </html>
  );
}
