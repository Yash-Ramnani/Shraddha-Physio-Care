"use client";

import Script from "next/script";
import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { getPrivacySafeAnalyticsPage } from "./analytics-policy";

type Preference = "accepted" | "declined" | null;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";
const analyticsConfigured = /^G-[A-Z0-9]+$/.test(measurementId);
const preferenceKey = "shraddha-analytics-consent";
const preferenceChangeEvent = "shraddha-analytics-consent-change";
const deniedConsent = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};
const grantedAnalyticsConsent = {
  analytics_storage: "granted",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};

function subscribeToPreference(listener: () => void) {
  const handlePreferenceChange = () => {
    if (getPreferenceSnapshot() !== "accepted") {
      window.gtag?.("consent", "update", deniedConsent);
    }
    listener();
  };
  window.addEventListener("storage", handlePreferenceChange);
  window.addEventListener(preferenceChangeEvent, handlePreferenceChange);
  return () => {
    window.removeEventListener("storage", handlePreferenceChange);
    window.removeEventListener(preferenceChangeEvent, handlePreferenceChange);
  };
}

function getPreferenceSnapshot(): Preference {
  try {
    const savedPreference = window.localStorage.getItem(preferenceKey);
    return savedPreference === "accepted" || savedPreference === "declined" ? savedPreference : null;
  } catch {
    return null;
  }
}

function getServerPreference(): Preference {
  return null;
}

function subscribeToDocumentLanguage(listener: () => void) {
  const observer = new MutationObserver(listener);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  return () => observer.disconnect();
}

function getDocumentLanguage(): "en" | "gu" {
  return document.documentElement.lang === "en" ? "en" : "gu";
}

function getServerLanguage(): "en" | "gu" {
  return "gu";
}

const copy = {
  en: {
    title: "Privacy-respecting analytics",
    message: "Optional analytics helps us understand general page use. It is not loaded unless you opt in. Appointment pages and form details are never sent.",
    accept: "Allow analytics",
    decline: "Decline",
    unavailable: "Analytics is not configured. No analytics script is active.",
    storageError: "Your preference could not be saved, so analytics will remain off.",
    loadError: "Google Analytics could not be loaded. No analytics data is being sent.",
    close: "Close",
  },
  gu: {
    title: "ગોપનીયતાનું ધ્યાન રાખતું એનાલિટિક્સ",
    message: "વૈકલ્પિક એનાલિટિક્સથી સામાન્ય પેજ વપરાશ સમજવામાં મદદ મળે છે. તમારી સંમતિ પહેલાં તે લોડ થતું નથી. મુલાકાતના પેજ અથવા ફોર્મની વિગતો મોકલાતી નથી.",
    accept: "એનાલિટિક્સની મંજૂરી આપો",
    decline: "મંજૂરી ન આપો",
    unavailable: "એનાલિટિક્સ ગોઠવેલું નથી. કોઈ એનાલિટિક્સ સ્ક્રિપ્ટ સક્રિય નથી.",
    storageError: "તમારી પસંદગી સાચવી શકાઈ નથી, તેથી એનાલિટિક્સ બંધ રહેશે.",
    loadError: "Google Analytics લોડ થઈ શક્યું નથી. એનાલિટિક્સ માહિતી મોકલાતી નથી.",
    close: "બંધ કરો",
  },
} as const;

export default function AnalyticsConsent() {
  const pathname = usePathname();
  const preference = useSyncExternalStore(subscribeToPreference, getPreferenceSnapshot, getServerPreference);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [analyticsLoaded, setAnalyticsLoaded] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const language = useSyncExternalStore(subscribeToDocumentLanguage, getDocumentLanguage, getServerLanguage);
  const text = copy[language];

  useEffect(() => {
    const openSettings = () => setSettingsOpen(true);
    window.addEventListener("open-analytics-settings", openSettings);
    return () => window.removeEventListener("open-analytics-settings", openSettings);
  }, []);

  useEffect(() => {
    if (!measurementId || analyticsConfigured) return;
    console.error("NEXT_PUBLIC_GA_MEASUREMENT_ID must be a GA4 Measurement ID beginning with G-.");
  }, []);

  useEffect(() => {
    if (!analyticsLoaded || preference !== "accepted") return;
    const page = getPrivacySafeAnalyticsPage(pathname);
    if (!page) return;

    window.gtag?.("event", "page_view", {
      page_path: page.path,
      page_location: `${window.location.origin}${page.path}`,
      page_referrer: window.location.origin,
      page_title: page.title,
    });
  }, [analyticsLoaded, pathname, preference]);

  const savePreference = (nextPreference: Exclude<Preference, null>) => {
    try {
      window.localStorage.setItem(preferenceKey, nextPreference);
    } catch {
      setStorageError(true);
      return;
    }

    window.dispatchEvent(new Event(preferenceChangeEvent));
    if (nextPreference === "declined") {
      setAnalyticsLoaded(false);
    }
    setSettingsOpen(false);
  };

  const handleAnalyticsReady = () => {
    window.dataLayer = window.dataLayer ?? [];
    window.gtag = window.gtag ?? ((...args: unknown[]) => window.dataLayer?.push(args));
    if (getPreferenceSnapshot() !== "accepted") {
      return;
    }
    window.gtag("consent", "update", grantedAnalyticsConsent);
    window.gtag("js", new Date());
    window.gtag("config", measurementId, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    setLoadError(false);
    setAnalyticsLoaded(true);
  };

  const showPanel = settingsOpen || (analyticsConfigured && preference === null);

  return (
    <>
      {analyticsConfigured && preference === "accepted" && (
        <>
          <Script id="google-analytics-bootstrap" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};window.gtag('consent','default',${JSON.stringify(deniedConsent)});if(window.localStorage.getItem('${preferenceKey}')==='accepted'){window.gtag('consent','update',${JSON.stringify(grantedAnalyticsConsent)});window.gtag('js',new Date());window.gtag('config','${measurementId}',{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false});}`}
          </Script>
          <Script
            id="google-analytics"
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`}
            strategy="afterInteractive"
            onReady={handleAnalyticsReady}
            onError={() => {
              console.error("Google Analytics could not be loaded.");
              setLoadError(true);
              setSettingsOpen(true);
            }}
          />
        </>
      )}
      {showPanel && (
        <section className="analytics-consent" aria-label={text.title} aria-live="polite">
          <h2>{text.title}</h2>
          <p>{analyticsConfigured ? text.message : text.unavailable}</p>
          {storageError && <p role="alert">{text.storageError}</p>}
          {loadError && <p role="alert">{text.loadError}</p>}
          {analyticsConfigured ? (
            <div className="analytics-consent-actions">
              <button className="button" type="button" onClick={() => savePreference("accepted")}>{text.accept}</button>
              <button className="button secondary" type="button" onClick={() => savePreference("declined")}>{text.decline}</button>
            </div>
          ) : (
            <button className="button secondary" type="button" onClick={() => setSettingsOpen(false)}>{text.close}</button>
          )}
        </section>
      )}
    </>
  );
}
