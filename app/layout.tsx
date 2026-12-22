import type { Metadata } from "next";
import type { ReactNode } from "react";
import AnalyticsConsent from "./analytics-consent";
import { clinic } from "./site-data";

const globalStyles = `
  :root {
    color-scheme: light;
    --navy: #092f60;
    --magenta: #b80f5e;
    --pink: #fce8f2;
    --canvas: #fff8fc;
    --ink: #172b45;
    --muted: #64748b;
    --line: #f2c7db;
    --white: #fff;
    --font-body: Arial, Helvetica, sans-serif;
    --font-display: Georgia, "Times New Roman", serif;
    --serif: var(--font-display);
    --content-width: 1200px;
    --section-space: 96px;
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; scroll-padding-top: 92px; }
  body {
    margin: 0;
    background: var(--white);
    color: var(--ink);
    font-family: var(--font-body);
    -webkit-font-smoothing: antialiased;
  }
  :lang(gu) body, :lang(gu) button, :lang(gu) input, :lang(gu) select, :lang(gu) textarea {
    font-family: "Noto Sans Gujarati", "Nirmala UI", "Shruti", Arial, sans-serif;
  }
  a { color: inherit; text-decoration: none; }
  button, a { -webkit-tap-highlight-color: transparent; }
  button { font: inherit; }
  :focus-visible { outline: 3px solid var(--navy); outline-offset: 3px; }
  .footer :focus-visible { outline-color: #fff; }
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
    box-shadow: 0 10px 24px rgba(184,15,94,.18); transition: transform .2s ease, box-shadow .2s ease;
  }
  .button:focus-visible { box-shadow: 0 0 0 2px #fff; }
  .button:hover { transform: translateY(-2px); box-shadow: 0 14px 28px rgba(184,15,94,.24); }
  .button:disabled { cursor: not-allowed; opacity: .65; transform: none; }
  .button.secondary { color: var(--navy); background: var(--white); border: 1px solid var(--line); box-shadow: none; }
  .menu-toggle { display: none; width: 44px; height: 44px; border: 1px solid var(--line); border-radius: 50%; color: var(--navy); background: white; font-size: 20px; }
  .mobile-nav { display: none; }
  .mobile-nav[hidden] { display: none; }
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
  .section { padding: var(--section-space) 0; }
  .section.soft { background: var(--canvas); }
  .container { width: min(var(--content-width), calc(100% - 48px)); margin: auto; }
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
  .profile-card { display: grid; grid-template-columns: minmax(190px, 260px) minmax(0, 1fr); align-items: center; gap: 34px; max-width: 900px; margin: auto; padding: 32px; border: 1px solid var(--line); border-radius: 22px; background: white; }
  .profile-portrait, .profile-portrait-placeholder { width: 100%; aspect-ratio: 4 / 5; border-radius: 18px; object-fit: cover; }
  .profile-portrait-placeholder { display: grid; align-content: center; justify-items: center; gap: 16px; padding: 20px; background: var(--canvas); color: var(--muted); text-align: center; }
  .profile-portrait-placeholder svg { width: 76px; height: 76px; stroke: var(--magenta); stroke-width: 2; }
  .profile-portrait-placeholder span { max-width: 190px; font-size: 12px; line-height: 1.6; }
  .profile-copy h3 { margin: 12px 0 8px; color: var(--navy); font-family: var(--serif); font-size: clamp(24px, 3vw, 32px); font-weight: 500; }
  .profile-copy p { margin: 0; color: var(--muted); font-size: 14px; line-height: 1.7; }
  .profile-copy .qualification { margin-bottom: 10px; color: var(--magenta); font-weight: 700; }
  .profile-copy .contact-links { margin-top: 22px; }
  .clinic-gallery-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
  .clinic-photo-card { min-width: 0; margin: 0; overflow: hidden; border: 1px solid #f1e3eb; border-radius: 18px; background: white; }
  .clinic-photo-trigger { position: relative; display: block; width: 100%; aspect-ratio: 4 / 3; overflow: hidden; padding: 0; border: 0; background: var(--pink); cursor: zoom-in; }
  .clinic-photo-trigger img { width: 100%; height: 100%; object-fit: cover; transition: transform .35s ease; }
  .clinic-photo-trigger:hover img { transform: scale(1.035); }
  .clinic-photo-open { position: absolute; right: 12px; bottom: 12px; display: grid; width: 36px; height: 36px; place-items: center; border-radius: 50%; background: rgba(255,255,255,.95); color: var(--navy); }
  .clinic-photo-card figcaption { display: grid; gap: 3px; padding: 13px 15px; }
  .clinic-photo-card figcaption strong { color: var(--navy); font-size: 13px; }
  .clinic-photo-card figcaption > span { color: var(--muted); font-size: 11px; }
  .gallery-category-filters { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 24px; }
  .gallery-category-filters button { min-height: 38px; padding: 0 13px; border: 1px solid var(--line); border-radius: 999px; background: white; color: var(--navy); font-size: 12px; font-weight: 700; cursor: pointer; }
  .gallery-category-filters button.active { border-color: var(--navy); background: var(--navy); color: white; }
  .clinic-photo-lightbox { width: min(1040px, calc(100vw - 32px)); max-width: none; max-height: calc(100dvh - 32px); overflow: auto; padding: 22px; border: 0; border-radius: 20px; background: #071e38; color: white; }
  .clinic-photo-lightbox::backdrop { background: rgba(3,15,29,.82); }
  .clinic-lightbox-content { position: relative; display: grid; gap: 12px; margin: 0; }
  .clinic-lightbox-image { display: grid; min-height: 180px; max-height: calc(100dvh - 170px); place-items: center; overflow: hidden; }
  .clinic-lightbox-image img { width: 100%; height: 100%; max-height: calc(100dvh - 170px); object-fit: contain; }
  .clinic-lightbox-content figcaption { padding-right: 52px; color: white; font-size: 14px; }
  .lightbox-close { position: absolute; top: 10px; right: 10px; z-index: 1; display: grid; width: 42px; height: 42px; place-items: center; border: 1px solid rgba(255,255,255,.55); border-radius: 50%; background: rgba(7,30,56,.86); color: white; font-size: 26px; cursor: pointer; }
  .lightbox-navigation { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
  .lightbox-navigation button { min-height: 40px; padding: 0 13px; border: 1px solid rgba(255,255,255,.35); border-radius: 999px; background: transparent; color: white; font-size: 12px; cursor: pointer; }
  .lightbox-navigation span { color: rgba(255,255,255,.75); font-size: 12px; }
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
  .footer-social { margin-top: 17px; }
  .footer-social h4 { margin: 0 0 8px; font-size: 12px; }
  .footer-action { margin-top: 13px; padding: 0; border: 0; background: none; color: rgba(255,255,255,.72); font: inherit; font-size: 12px; line-height: 1.8; text-align: left; text-decoration: underline; cursor: pointer; }
  .footer-action:hover { color: white; }
  .copyright { margin-top: 32px; padding-top: 18px; border-top: 1px solid rgba(255,255,255,.15); color: rgba(255,255,255,.55); font-size: 11px; }
  .mobile-bottom { display: none; }
  .whatsapp-float { position: fixed; right: 24px; bottom: 24px; z-index: 15; display: grid; width: 54px; height: 54px; place-items: center; border-radius: 50%; background: #178f59; color: white; font-size: 24px; box-shadow: 0 8px 25px rgba(9,47,96,.2); }
  .content-page h1, .content-page h2 { color: var(--navy); font-family: var(--serif); font-weight: 500; letter-spacing: -1px; }
  .content-page p { color: var(--muted); line-height: 1.8; }
  .content-page .section-heading h1 { margin: 15px 0 12px; font-size: clamp(36px, 4vw, 52px); line-height: 1.12; }
  .content-hero { padding: 78px 0 82px; background: var(--canvas); }
  .content-hero-inner { max-width: 930px; }
  .content-hero h1 { max-width: 820px; margin: 17px 0; font-size: clamp(42px, 6vw, 70px); line-height: 1.05; }
  .content-hero p { max-width: 680px; margin: 0 0 25px; font-size: 17px; }
  .back-link { display: inline-flex; margin-bottom: 24px; color: var(--navy); font-size: 13px; font-weight: 700; }
  .content-card-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
  .content-card { display: flex; min-height: 220px; flex-direction: column; align-items: flex-start; padding: 23px; border: 1px solid #f1e3eb; border-radius: 20px; background: white; transition: transform .2s ease, box-shadow .2s ease, border-color .2s ease; }
  .content-card:hover { transform: translateY(-3px); border-color: var(--line); box-shadow: 0 14px 32px rgba(9,47,96,.08); }
  .content-card-index { color: var(--magenta); font-family: var(--serif); font-size: 22px; }
  .content-card h2 { margin: 12px 0 7px; font-family: Arial, Helvetica, sans-serif; font-size: 18px; font-weight: 700; letter-spacing: -.3px; }
  .content-card p { margin: 0 0 16px; font-size: 13px; line-height: 1.65; }
  .content-card-link { display: inline-flex; gap: 7px; margin-top: auto; color: var(--magenta); font-size: 12px; font-weight: 800; }
  .medical-note { padding: 15px 17px; border-left: 3px solid var(--magenta); border-radius: 0 12px 12px 0; background: var(--canvas); font-size: 13px; }
  .detail-layout { display: grid; grid-template-columns: minmax(0, 1fr) 310px; gap: 56px; }
  .detail-layout h2, .treatment-detail-grid h2, .article-body h2 { margin: 30px 0 10px; font-size: 27px; }
  .detail-layout h2:first-child { margin-top: 0; }
  .detail-aside, .contact-card { align-self: start; padding: 26px; border: 1px solid var(--line); border-radius: 20px; background: var(--canvas); }
  .detail-aside h2 { margin: 14px 0 9px; font-size: 26px; }
  .detail-aside p { margin-bottom: 20px; font-size: 13px; }
  .text-link { display: block; margin-top: 16px; color: var(--magenta); font-size: 13px; font-weight: 700; }
  .related-block { margin-top: 72px; }
  .related-block > h2, .related-heading { margin: 0 0 24px; font-size: 34px; }
  .treatment-detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 45px; }
  .treatment-detail-grid h2:first-child { margin-top: 0; }
  .treatment-media-gallery { display: grid; align-content: start; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 13px; }
  .treatment-media-card { min-width: 0; margin: 0; overflow: hidden; border: 1px solid #f1e3eb; border-radius: 18px; background: white; }
  .treatment-media-frame { position: relative; aspect-ratio: 4 / 3; overflow: hidden; background: #071e38; }
  .treatment-media-frame img { object-fit: cover; }
  .treatment-media-frame iframe, .treatment-media-frame video { display: block; width: 100%; height: 100%; border: 0; object-fit: contain; }
  .treatment-media-card figcaption { padding: 12px 14px; color: var(--navy); font-size: 12px; line-height: 1.55; }
  .treatment-media-placeholder { display: grid; min-height: 300px; align-content: center; justify-items: center; gap: 12px; padding: 26px; border: 1px dashed #e2a8c5; border-radius: 22px; background: var(--canvas); text-align: center; }
  .treatment-media-placeholder > span { display: grid; width: 56px; height: 56px; place-items: center; border-radius: 50%; background: var(--pink); color: var(--magenta); font-size: 24px; }
  .treatment-media-placeholder strong { color: var(--navy); }
  .treatment-media-placeholder p { max-width: 320px; margin: 0; font-size: 13px; }
  .treatment-media-error { display: grid; min-height: 180px; place-items: center; padding: 20px; background: var(--canvas); color: #a51d36; font-size: 13px; text-align: center; }
  .article-tools { display: grid; gap: 17px; margin: 0 0 26px; }
  .search-field input { width: 100%; max-width: 480px; min-height: 48px; padding: 0 15px; border: 1px solid var(--line); border-radius: 12px; background: white; color: var(--ink); font: inherit; }
  .category-pills { display: flex; flex-wrap: wrap; gap: 8px; }
  .category-pills button, .share-links button, .share-links a { min-height: 38px; padding: 0 13px; border: 1px solid var(--line); border-radius: 999px; background: white; color: var(--navy); font-size: 12px; font-weight: 700; cursor: pointer; }
  .category-pills button.active { border-color: var(--navy); background: var(--navy); color: white; }
  .article-card .eyebrow { font-size: 10px; }
  .article-card small { margin: 0 0 16px; color: var(--muted); font-size: 11px; }
  .article-body { max-width: 760px; margin: auto; }
  .article-body .section-heading { margin-bottom: 30px; text-align: left; }
  .article-body .section-heading h1 { font-size: 46px; }
  .article-body > h1 { margin: 14px 0; font-size: clamp(38px, 5vw, 56px); line-height: 1.08; }
  .article-body > p { font-size: 16px; }
  .article-meta { color: var(--muted); font-size: 12px !important; }
  .article-excerpt { color: var(--navy) !important; font-size: 19px !important; }
  .share-links { display: flex; flex-wrap: wrap; align-items: center; gap: 9px; margin-top: 24px; color: var(--muted); font-size: 13px; }
  .share-links button, .share-links a { display: inline-flex; align-items: center; }
  .analytics-consent { position: fixed; right: 16px; bottom: 16px; z-index: 40; width: min(460px, calc(100vw - 32px)); max-height: calc(100dvh - 32px); overflow-y: auto; padding: 22px; border: 1px solid var(--line); border-radius: 18px; background: white; box-shadow: 0 18px 55px rgba(9,47,96,.22); }
  .analytics-consent h2 { margin: 0 0 8px; color: var(--navy); font-family: var(--serif); font-size: 23px; font-weight: 500; }
  .analytics-consent p { margin: 0 0 14px; color: var(--muted); font-size: 13px; line-height: 1.65; }
  .analytics-consent p[role="alert"] { color: #a51d36; }
  .analytics-consent-actions { display: flex; flex-wrap: wrap; gap: 9px; }
  .article-featured-image, .article-detail-image { width: 100%; height: auto; border-radius: 16px; object-fit: cover; }
  .article-featured-image { aspect-ratio: 3 / 2; margin-bottom: 16px; }
  .article-detail-image { margin: 22px 0; }
  .article-contributors { color: var(--muted); font-size: 13px !important; }
  .testimonial-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
  .testimonial-card { margin: 0; padding: 25px; border: 1px solid var(--line); border-radius: 18px; background: white; }
  .testimonial-card blockquote { margin: 0; color: var(--navy); font-family: var(--serif); font-size: 19px; line-height: 1.6; }
  .testimonial-card figcaption { margin-top: 14px; color: var(--muted); font-size: 12px; font-weight: 700; }
  .contact-page-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
  .contact-card h2 { margin: 12px 0; font-size: 25px; }
  .contact-card > p { font-size: 14px; }
  .contact-card .hours-list { margin-top: 17px; }
  .contact-card .hours-row { border-color: var(--line); color: var(--muted); }
  .contact-card .hours-row strong { color: var(--navy); }
  .map-placeholder { display: grid; min-height: 245px; align-content: center; justify-items: center; padding: 22px; border: 1px dashed #dea2c0; border-radius: 20px; background: linear-gradient(135deg, #fff8fc, #fce8f2); text-align: center; }
  .map-placeholder > span { color: var(--magenta); font-size: 34px; }
  .map-placeholder strong { margin-top: 8px; color: var(--navy); }
  .map-placeholder p { font-size: 12px; }
  .directions-action { display: grid; justify-items: center; gap: 7px; }
  .directions-action small { max-width: 360px; color: var(--muted); font-size: 11px; line-height: 1.6; text-align: center; }
  .journey-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 9px; }
  .journey-step { position: relative; min-height: 142px; padding: 17px 11px; border: 1px solid #eedee6; border-radius: 16px; background: white; color: var(--navy); text-align: left; cursor: pointer; }
  .journey-step:after { content: ""; position: absolute; top: 35px; right: -11px; z-index: 1; width: 12px; height: 1px; background: var(--line); }
  .journey-step:last-child:after { display: none; }
  .journey-step > span { display: grid; width: 36px; height: 36px; margin-bottom: 15px; place-items: center; border-radius: 50%; background: var(--pink); color: var(--magenta); font-size: 11px; font-weight: 800; }
  .journey-step strong { font-size: 12px; line-height: 1.45; }
  .journey-step.active { border-color: var(--magenta); box-shadow: 0 8px 22px rgba(232,23,120,.09); }
  .journey-note { padding: 15px; border-radius: 12px; background: white; font-size: 13px; }
  .story-placeholder { max-width: 740px; margin: auto; padding: 30px; border: 1px dashed #dfa9c4; border-radius: 20px; background: var(--canvas); text-align: center; }
  .story-placeholder > span { color: var(--magenta); font-size: 28px; }
  .story-placeholder p { color: var(--navy); }
  .story-placeholder small { color: var(--muted); line-height: 1.7; }
  .condition-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
  .condition-link { display: grid; grid-template-columns: 35px 1fr 15px; align-items: center; gap: 10px; min-height: 72px; padding: 13px 15px; border: 1px solid #f1e3eb; border-radius: 14px; background: white; transition: border-color .2s ease, transform .2s ease; }
  .condition-link:hover { transform: translateY(-2px); border-color: var(--line); }
  .condition-link > span { color: var(--magenta); font-family: var(--serif); font-size: 15px; }
  .condition-link strong { color: var(--navy); font-size: 13px; line-height: 1.4; }
  .condition-link b { color: var(--magenta); font-size: 13px; }
  .section-more { display: flex; justify-content: center; margin-top: 26px; }
  .content-card-reveal, .treatment-reveal { display: flex; min-width: 0; }
  .content-card-reveal .content-card, .treatment-reveal .treatment { width: 100%; }
  .treatment-reveal .treatment { display: flex; flex-direction: column; align-items: flex-start; }
  .treatment-reveal .treatment .content-card-link { margin-top: auto; padding-top: 10px; }
  .faq-list { max-width: 850px; margin: auto; border-top: 1px solid var(--line); }
  .faq-item { padding: 18px 4px; border-bottom: 1px solid var(--line); }
  .faq-item summary { position: relative; padding-right: 32px; color: var(--navy); font-size: 15px; font-weight: 700; cursor: pointer; list-style: none; }
  .faq-item summary::-webkit-details-marker { display: none; }
  .faq-item summary:after { content: "+"; position: absolute; top: -4px; right: 4px; color: var(--magenta); font-size: 22px; font-weight: 400; }
  .faq-item[open] summary:after { content: "−"; }
  .faq-item p { max-width: 760px; margin: 12px 0 0; color: var(--muted); font-size: 14px; }
  .booking-container { max-width: 800px; }
  .booking-container > .section-heading h1 { margin: 15px 0 12px; color: var(--navy); font-family: var(--serif); font-size: clamp(36px, 4vw, 52px); font-weight: 500; }
  .booking-steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin: 0 0 22px; }
  .booking-step { display: flex; align-items: center; gap: 9px; color: var(--muted); font-size: 12px; }
  .booking-step > span { display: grid; flex: 0 0 30px; width: 30px; height: 30px; place-items: center; border: 1px solid var(--line); border-radius: 50%; background: white; font-size: 12px; }
  .booking-step.active { color: var(--navy); font-weight: 700; }
  .booking-step.active > span, .booking-step.complete > span { border-color: var(--magenta); background: var(--magenta); color: white; }
  .booking-form { padding: 25px; border: 1px solid var(--line); border-radius: 20px; background: white; box-shadow: 0 15px 45px rgba(9,47,96,.06); }
  .form-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 17px; }
  .form-full { grid-column: 1 / -1; }
  .form-field { display: grid; gap: 7px; min-width: 0; margin: 0; padding: 0; border: 0; color: var(--navy); font-size: 13px; font-weight: 700; }
  .form-field input, .form-field select { width: 100%; min-width: 0; min-height: 48px; padding: 0 13px; border: 1px solid #e8dce3; border-radius: 11px; background: white; color: var(--ink); font: inherit; font-weight: 400; }
  .form-field input:focus, .form-field select:focus { outline: 3px solid rgba(232,23,120,.14); border-color: var(--magenta); }
  .slots-field legend { margin-bottom: 10px; }
  .slots-field > p { margin: 6px 0; color: var(--muted); font-size: 13px; font-weight: 400; }
  .time-slots { display: grid; grid-template-columns: repeat(auto-fill, minmax(84px, 1fr)); gap: 9px; }
  .time-slots button { min-height: 42px; border: 1px solid var(--line); border-radius: 10px; background: white; color: var(--navy); font-weight: 700; cursor: pointer; }
  .time-slots button.selected { border-color: var(--magenta); background: var(--pink); color: var(--navy); }
  .hours-note { padding: 13px 15px; border-radius: 12px; background: var(--canvas); color: var(--navy); font-size: 13px; }
  .hours-note p { margin: 5px 0 0; font-size: 12px; }
  .form-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 22px; }
  .form-actions .button:disabled { cursor: wait; opacity: .7; }
  .form-error { padding: 11px 13px; border-radius: 10px; background: #fff0f1; color: #a51d36 !important; font-size: 13px; }
  .review-card h2 { margin: 0 0 15px; font-size: 28px; }
  .review-card dl { display: grid; gap: 0; margin: 0 0 19px; }
  .review-card dl > div { display: flex; justify-content: space-between; gap: 15px; padding: 10px 0; border-bottom: 1px solid #f2e8ee; font-size: 13px; }
  .review-card dt { color: var(--muted); }
  .review-card dd { margin: 0; color: var(--navy); font-weight: 700; text-align: right; }
  .consent-check { display: flex; align-items: flex-start; gap: 10px; margin: 13px 0; color: var(--ink); font-size: 12px; line-height: 1.65; }
  .consent-check input { flex: 0 0 18px; width: 18px; height: 18px; margin: 1px 0 0; accent-color: var(--magenta); }
  .consent-check a { color: var(--magenta); font-weight: 700; text-decoration: underline; }
  .booking-confirmation { max-width: 640px; margin: 30px auto; padding: 38px; border: 1px solid var(--line); border-radius: 22px; background: white; text-align: center; }
  .booking-confirmation h1 { margin: 14px 0; font-size: 40px; }
  .booking-confirmation p { font-size: 14px; }
  .confirmation-mark { display: grid; width: 58px; height: 58px; margin: auto auto 18px; place-items: center; border-radius: 50%; background: #e6f5ee; color: #178f59; font-size: 26px; }
  .reference-box { display: grid; gap: 6px; margin: 22px 0; padding: 16px; border-radius: 12px; background: var(--canvas); }
  .reference-box span { color: var(--muted); font-size: 12px; }
  .reference-box strong { color: var(--navy); font-size: 20px; letter-spacing: 1px; }
  .treatment-detail-image { width: 100%; height: auto; align-self: start; border-radius: 20px; }
  .visually-hidden { position: absolute; width: 1px; height: 1px; padding: 0; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; clip-path: inset(50%); }
  @media (max-width: 900px) {
    .desktop-nav { display: none; }
    .menu-toggle { display: grid; place-items: center; }
    .mobile-nav { position: absolute; top: calc(100% + 1px); left: 0; right: 0; display: grid; max-height: calc(100dvh - 82px); gap: 0; overflow-y: auto; overscroll-behavior: contain; padding: 8px 20px 18px; border-bottom: 1px solid var(--line); background: white; box-shadow: 0 18px 26px rgba(9,47,96,.08); }
    .mobile-nav a:not(.button) { padding: 13px 5px; border-bottom: 1px solid #f5edf1; color: var(--navy); font-size: 14px; font-weight: 600; }
    .mobile-nav .button { margin-top: 14px; }
    .header-inner { width: min(100% - 32px, 760px); }
    .hero-inner { gap: 30px; min-height: 550px; }
    .hero-visual { min-height: 410px; }
    .split { gap: 40px; }
    .service-strip { grid-template-columns: repeat(2, 1fr); }
    .content-card-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .journey-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .condition-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .clinic-gallery-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .content-card-reveal, .treatment-reveal { width: 100%; }
  }
  @media (max-width: 900px) and (min-width: 701px) {
    .mobile-bottom { position: fixed; z-index: 18; right: 0; bottom: 0; left: 0; display: grid; grid-template-columns: 1fr 1.35fr; gap: 9px; padding: 10px 20px calc(10px + env(safe-area-inset-bottom)); border-top: 1px solid #f2d6e4; background: rgba(255,255,255,.96); backdrop-filter: blur(14px); }
    .mobile-bottom .button { min-height: 45px; font-size: 12px; }
    .analytics-consent { bottom: 82px; max-height: calc(100dvh - 98px); }
    .footer { padding-bottom: 95px; }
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
    .mobile-nav { position: absolute; top: calc(100% + 1px); left: 0; right: 0; display: grid; max-height: calc(100dvh - 72px); gap: 0; overflow-y: auto; overscroll-behavior: contain; padding: 8px 20px 18px; border-bottom: 1px solid var(--line); background: white; box-shadow: 0 18px 26px rgba(9,47,96,.08); }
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
    .profile-card { grid-template-columns: 1fr; gap: 22px; padding: 20px; }
    .profile-portrait, .profile-portrait-placeholder { width: min(100%, 240px); margin: auto; }
    .profile-copy h3 { font-size: 25px; }
    .clinic-gallery-grid { grid-template-columns: 1fr; gap: 12px; }
    .clinic-gallery-grid.compact { grid-template-columns: 1fr; }
    .gallery-category-filters { flex-wrap: nowrap; overflow-x: auto; padding: 3px 2px 7px; }
    .gallery-category-filters button { flex: 0 0 auto; }
    .clinic-photo-lightbox { padding: 12px; }
    .clinic-lightbox-image { max-height: calc(100dvh - 150px); }
    .clinic-lightbox-image img { max-height: calc(100dvh - 150px); }
    .hours-panel { grid-template-columns: 1fr; gap: 22px; padding: 25px 21px; }
    .hours-panel h2 { font-size: 29px; }
    .hours-list { min-width: 0; }
    .cta-inner { align-items: flex-start; flex-direction: column; }
    .footer { padding-bottom: 102px; }
    .footer-inner { grid-template-columns: 1fr 1fr; gap: 26px 18px; }
    .footer-inner > div:first-child { grid-column: span 2; }
    .mobile-bottom { position: fixed; z-index: 18; right: 0; bottom: 0; left: 0; display: grid; grid-template-columns: 1fr 1.35fr; gap: 9px; padding: 10px 14px calc(10px + env(safe-area-inset-bottom)); border-top: 1px solid #f2d6e4; background: rgba(255,255,255,.96); backdrop-filter: blur(14px); }
    .mobile-bottom .button { min-height: 45px; padding: 0 12px; font-size: 12px; }
    .whatsapp-float { display: none; }
    .analytics-consent { right: 12px; bottom: 82px; left: 12px; width: auto; max-height: calc(100dvh - 98px); padding: 18px; }
    .content-hero { padding: 54px 0; }
    .content-hero h1 { font-size: 43px; letter-spacing: -1.5px; }
    .content-hero p { font-size: 14px; }
    .content-card-grid { grid-template-columns: 1fr; gap: 11px; }
    .content-card { min-height: 0; padding: 19px; }
    .detail-layout, .treatment-detail-grid, .contact-page-grid { grid-template-columns: 1fr; gap: 25px; }
    .treatment-media-gallery, .testimonial-grid { grid-template-columns: 1fr; }
    .detail-aside { order: -1; }
    .journey-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .journey-step { min-height: 125px; }
    .journey-step:after { display: none; }
    .article-body .section-heading h1, .article-body > h1 { font-size: 38px; }
    .category-pills { flex-wrap: nowrap; padding-bottom: 4px; overflow-x: auto; }
    .category-pills button { flex: 0 0 auto; }
    .article-detail { padding-top: 50px; }
    .booking-container { width: min(100% - 28px, 520px); }
    .booking-page .section { padding-bottom: 118px; }
    .booking-form { padding: 19px 15px; }
    .booking-steps { gap: 5px; }
    .booking-step { align-items: flex-start; flex-direction: column; font-size: 10px; }
    .form-grid { grid-template-columns: 1fr; gap: 14px; }
    .form-full { grid-column: auto; }
    .booking-confirmation { padding: 27px 19px; }
    .booking-confirmation h1 { font-size: 34px; }
    .condition-grid { grid-template-columns: 1fr; }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *:before, *:after { scroll-behavior: auto !important; transition-duration: .01ms !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
  }
`;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://shraddhaphysiocare.vercel.app"),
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
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://shraddhaphysiocare.vercel.app"}/`,
    languages: {
      "en-IN": `${process.env.NEXT_PUBLIC_SITE_URL || "https://shraddhaphysiocare.vercel.app"}/?lang=en`,
      "gu-IN": `${process.env.NEXT_PUBLIC_SITE_URL || "https://shraddhaphysiocare.vercel.app"}/?lang=gu`,
    },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://shraddhaphysiocare.vercel.app";
  const sameAs = [
    ...clinic.socialLinks.map((link) => link.url),
    clinic.googleBusinessProfileUrl,
  ].filter(Boolean);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: clinic.name,
    url: siteUrl,
    telephone: `+91${clinic.phone}`,
    image: `${siteUrl}/images/clinic-front.jpg`,
    logo: `${siteUrl}/images/logo.png`,
    ...(clinic.mapsUrl ? { hasMap: clinic.mapsUrl } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: clinic.streetAddress,
      addressLocality: clinic.locality,
      addressRegion: clinic.region,
      postalCode: clinic.postalCode,
      addressCountry: clinic.countryCode,
    },
  };

  return (
    <html lang="gu">
      <body>
        {children}
        <AnalyticsConsent />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        <style>{globalStyles}</style>
      </body>
    </html>
  );
}
