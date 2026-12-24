'use client';

import { useEffect, useState, type FormEvent } from "react";
import { clinic, conditions } from "../site-data";
import { SiteFooter, SiteHeader, useSiteLanguage } from "../site-ui";

type BookingResponse = { bookingReference?: string; status?: string; notificationStatus?: string; error?: string };

function indiaToday() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

const formWords = {
  en: {
    title: "Request an appointment",
    intro: "Choose a preferred date and time. This is a request, not a confirmed appointment; it remains pending until the clinic contacts you.",
    step: ["Your details", "Visit preference", "Review and consent"],
    name: "Full name", phone: "Mobile number", age: "Age (optional)", gender: "Gender (optional)",
    choose: "Choose an option", condition: "Reason for visit", date: "Preferred date", time: "Available time",
    next: "Continue", back: "Back", send: "Submit request", loading: "Loading available times…",
    noSlots: "No available times for this date. Please choose another date or call the clinic.",
    consentPrivacy: "I have read the privacy notice and agree that the clinic can use these details to respond to my request.",
    consentWhatsApp: "I agree to receive appointment-related WhatsApp messages. (Optional)",
    privacy: "Privacy policy", review: "Review your request", pending: "Request received",
    pendingMessage: "Your request is pending clinic review. It is not confirmed until the clinic contacts you.",
    reference: "Booking reference", clinicWhatsapp: "The clinic WhatsApp notification was not delivered. Please contact the clinic directly.",
    error: "We could not submit your request. Please check your details and try again.",
    errors: { name: "Enter your full name.", phone: "Enter a valid 10-digit mobile number.", condition: "Choose a reason for your visit.", date: "Choose a future date.", time: "Choose an available clinic time.", consent: "Please agree to the privacy notice before submitting." },
    network: "The booking service is not configured or is temporarily unavailable. Please contact the clinic by phone or WhatsApp.",
    rateLimited: "Too many requests have been submitted. Please wait before trying again or contact the clinic.",
    unavailable: "The selected time is no longer available. Please choose another available time.",
    other: "Other", female: "Female", male: "Male", genderOther: "Other", preferNot: "Prefer not to say",
    clinic: "Clinic hours", hours: "10:00 AM–2:00 PM and 4:00 PM–6:00 PM. The clinic is closed for the 2:00 PM–4:00 PM break.",
    pendingStatus: "Status: Pending",
  },
  gu: {
    title: "મુલાકાત માટે વિનંતી",
    intro: "તમારી પસંદગીની તારીખ અને સમય માટે વિનંતી કરો. આ મુલાકાતની પુષ્ટિ નથી; ક્લિનિકનો સંપર્ક ન થાય ત્યાં સુધી વિનંતી બાકી રહેશે.",
    step: ["તમારી વિગતો", "મુલાકાતની પસંદગી", "તપાસ અને સંમતિ"],
    name: "પૂરું નામ", phone: "મોબાઇલ નંબર", age: "ઉંમર (વૈકલ્પિક)", gender: "લિંગ (વૈકલ્પિક)",
    choose: "વિકલ્પ પસંદ કરો", condition: "મુલાકાતનું કારણ", date: "પસંદગીની તારીખ", time: "ઉપલબ્ધ સમય",
    next: "આગળ વધો", back: "પાછળ", send: "વિનંતી મોકલો", loading: "ઉપલબ્ધ સમય તપાસી રહ્યા છીએ…",
    noSlots: "આ તારીખે સમય ઉપલબ્ધ નથી. બીજી તારીખ પસંદ કરો અથવા ક્લિનિકને કૉલ કરો.",
    consentPrivacy: "મેં ગોપનીયતા સૂચના વાંચી છે અને મારી વિનંતીનો જવાબ આપવા ક્લિનિક આ વિગતોનો ઉપયોગ કરી શકે તે માટે સંમત છું.",
    consentWhatsApp: "મુલાકાત સંબંધિત વોટ્સએપ સંદેશા મેળવવા હું સંમત છું. (વૈકલ્પિક)",
    privacy: "ગોપનીયતા નીતિ", review: "તમારી વિનંતી તપાસો", pending: "વિનંતી મળી",
    pendingMessage: "તમારી વિનંતીની ક્લિનિક સમીક્ષા કરશે. ક્લિનિકનો સંપર્ક ન થાય ત્યાં સુધી મુલાકાત નક્કી ગણાતી નથી.",
    reference: "બુકિંગ સંદર્ભ", clinicWhatsapp: "ક્લિનિકને વોટ્સએપ સૂચના મળી નથી. કૃપા કરીને સીધો સંપર્ક કરો.",
    error: "વિનંતી મોકલી શકાઈ નથી. વિગતો તપાસીને ફરી પ્રયાસ કરો.",
    errors: { name: "પૂરું નામ લખો.", phone: "યોગ્ય 10 અંકનો મોબાઇલ નંબર લખો.", condition: "મુલાકાતનું કારણ પસંદ કરો.", date: "આગળની તારીખ પસંદ કરો.", time: "ક્લિનિકનો ઉપલબ્ધ સમય પસંદ કરો.", consent: "મોકલતાં પહેલાં ગોપનીયતા સૂચના માટે સંમતિ આપો." },
    network: "બુકિંગ સેવા ગોઠવેલી નથી અથવા અત્યારે ઉપલબ્ધ નથી. કૃપા કરીને ફોન અથવા વોટ્સએપથી ક્લિનિકનો સંપર્ક કરો.",
    rateLimited: "ખૂબ વધુ વિનંતીઓ મોકલાઈ છે. થોડી વાર રાહ જુઓ અથવા ક્લિનિકનો સંપર્ક કરો.",
    unavailable: "પસંદ કરેલો સમય હવે ઉપલબ્ધ નથી. કૃપા કરીને અન્ય ઉપલબ્ધ સમય પસંદ કરો.",
    other: "અન્ય", female: "સ્ત્રી", male: "પુરુષ", genderOther: "અન્ય", preferNot: "જણાવવું નથી",
    clinic: "ક્લિનિકનો સમય",
    hours: "સવારે 10:00–2:00 અને સાંજે 4:00–6:00. બપોરે 2:00–4:00 વિરામનો સમય છે.",
    pendingStatus: "સ્થિતિ: બાકી",
  },
} as const;

export default function BookingPage() {
  const [language, setLanguage] = useSiteLanguage();
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [condition, setCondition] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [slots, setSlots] = useState<string[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [availabilityFailed, setAvailabilityFailed] = useState(false);
  const [whatsappConsent, setWhatsappConsent] = useState(false);
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");
  const [notificationStatus, setNotificationStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const copy = formWords[language];
  const gu = language === "gu";
  const [minimumDate] = useState(() => indiaToday());

  useEffect(() => {
    if (!date) return;
    const controller = new AbortController();
    fetch(`/api/appointments/availability?date=${encodeURIComponent(date)}`, { signal: controller.signal, cache: "no-store" })
      .then(async (response) => {
        const body = await response.json() as { slots?: string[]; error?: string };
        if (!response.ok) throw new Error(body.error || "availability_unavailable");
        if (!Array.isArray(body.slots) || body.slots.some((slot) => typeof slot !== "string")) {
          throw new Error("availability_unavailable");
        }
        setSlots(body.slots);
        setAvailabilityFailed(false);
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setSlots([]);
          setAvailabilityFailed(true);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setSlotsLoading(false);
      });
    return () => controller.abort();
  }, [date]);

  const validateStep = () => {
    if (step === 0) {
      if (name.trim().length < 2) { setError(copy.errors.name); return false; }
      if (phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "").length !== 10) { setError(copy.errors.phone); return false; }
    }
    if (step === 1) {
      if (!condition) { setError(copy.errors.condition); return false; }
      if (!date || date < minimumDate) { setError(copy.errors.date); return false; }
      if (!time || !slots.includes(time)) { setError(copy.errors.time); return false; }
    }
    setError("");
    return true;
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step < 2) {
      if (validateStep()) setStep(step + 1);
      return;
    }
    if (!privacyConsent) { setError(copy.errors.consent); return; }
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, age, gender, condition, date, time, whatsappConsent, privacyConsent }),
      });
      const result = await response.json() as BookingResponse;
      if (!response.ok) {
        if (response.status === 503 || response.status === 502) throw new Error(copy.network);
        if (result.error === "slot_unavailable") throw new Error(copy.unavailable);
        if (result.error === "rate_limited") throw new Error(copy.rateLimited);
        throw new Error(copy.error);
      }
      if (!result.bookingReference || result.status !== "PENDING") throw new Error(copy.error);
      setReference(result.bookingReference);
      setNotificationStatus(result.notificationStatus || "not_configured");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : copy.error);
    } finally {
      setSubmitting(false);
    }
  };

  const conditionName = conditions.find((item) => item.slug === condition)?.title[language] ?? copy.other;
  const genderName = gender === "female" ? copy.female : gender === "male" ? copy.male : gender === "other" ? copy.genderOther : copy.preferNot;

  return <>
    <SiteHeader language={language} setLanguage={setLanguage} />
    <main className="content-page booking-page">
      <section className="section">
        <div className="container booking-container">
          {!reference ? <>
            <div className="section-heading"><span className="eyebrow">{copy.title}</span><h1>{copy.title}</h1><p>{copy.intro}</p></div>
            <div className="booking-steps" role="list" aria-label={gu ? "પગલાં" : "Booking steps"}>{copy.step.map((label, index) => <div className={`booking-step ${step === index ? "active" : step > index ? "complete" : ""}`} key={label} role="listitem" aria-current={step === index ? "step" : undefined}><span aria-hidden="true">{step > index ? "✓" : index + 1}</span><strong>{label}</strong></div>)}</div>
            <form className="booking-form" onSubmit={submit} noValidate aria-busy={submitting}>
              {step === 0 && <div className="form-grid">
                <label className="form-field form-full"><span>{copy.name} *</span><input autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} maxLength={80} required /></label>
                <label className="form-field"><span>{copy.phone} *</span><input autoComplete="tel" inputMode="tel" value={phone} onChange={(event) => setPhone(event.target.value)} maxLength={16} required /></label>
                <label className="form-field"><span>{copy.age}</span><input inputMode="numeric" type="number" min="1" max="120" value={age} onChange={(event) => setAge(event.target.value)} /></label>
                <label className="form-field form-full"><span>{copy.gender}</span><select value={gender} onChange={(event) => setGender(event.target.value)}><option value="">{copy.choose}</option><option value="female">{copy.female}</option><option value="male">{copy.male}</option><option value="other">{copy.genderOther}</option><option value="prefer_not_to_say">{copy.preferNot}</option></select></label>
              </div>}
              {step === 1 && <div className="form-grid">
                <label className="form-field form-full"><span>{copy.condition} *</span><select value={condition} onChange={(event) => setCondition(event.target.value)} required><option value="">{copy.choose}</option>{conditions.map((item) => <option value={item.slug} key={item.slug}>{item.title[language]}</option>)}<option value="other">{copy.other}</option></select></label>
                <label className="form-field form-full"><span>{copy.date} *</span><input type="date" min={minimumDate} value={date} onChange={(event) => { setDate(event.target.value); setSlots([]); setTime(""); setError(""); setAvailabilityFailed(false); setSlotsLoading(Boolean(event.target.value)); }} required /></label>
                <fieldset className="form-field form-full slots-field" aria-busy={slotsLoading}><legend>{copy.time} *</legend>{slotsLoading ? <p role="status" aria-live="polite">{copy.loading}</p> : availabilityFailed ? <p className="form-error" role="alert">{copy.network}</p> : slots.length ? <div className="time-slots">{slots.map((slot) => <button type="button" className={time === slot ? "selected" : ""} aria-pressed={time === slot} key={slot} onClick={() => { setTime(slot); setError(""); }}>{slot}</button>)}</div> : date ? <p role="status">{copy.noSlots}</p> : <p>{gu ? "પહેલાં તારીખ પસંદ કરો." : "Select a date first."}</p>}</fieldset>
                <div className="form-full hours-note"><strong>{copy.clinic}</strong><p>{copy.hours}</p></div>
              </div>}
              {step === 2 && <div className="review-card"><h2>{copy.review}</h2><dl>
                <div><dt>{copy.name}</dt><dd>{name}</dd></div><div><dt>{copy.phone}</dt><dd>{phone}</dd></div>
                {age && <div><dt>{copy.age}</dt><dd>{age}</dd></div>}{gender && <div><dt>{copy.gender}</dt><dd>{genderName}</dd></div>}
                <div><dt>{copy.condition}</dt><dd>{conditionName}</dd></div><div><dt>{copy.date}</dt><dd>{date}</dd></div><div><dt>{copy.time}</dt><dd>{time}</dd></div>
              </dl><label className="consent-check"><input type="checkbox" checked={privacyConsent} onChange={(event) => setPrivacyConsent(event.target.checked)} /><span>{copy.consentPrivacy} <a href={`/privacy-policy?lang=${language}`} target="_blank" rel="noreferrer">{copy.privacy}</a></span></label><label className="consent-check"><input type="checkbox" checked={whatsappConsent} onChange={(event) => setWhatsappConsent(event.target.checked)} /><span>{copy.consentWhatsApp}</span></label><p className="medical-note">{copy.pending}</p></div>}
              {error && <p className="form-error" role="alert">{error}</p>}
              <div className="form-actions">{step > 0 && <button className="button secondary" type="button" onClick={() => { setStep(step - 1); setError(""); }}>{copy.back}</button>}<button className="button" type="submit" disabled={submitting || slotsLoading}>{submitting ? (gu ? "મોકલી રહ્યા છીએ…" : "Submitting…") : step < 2 ? copy.next : copy.send}</button></div>
            </form>
          </> : <section className="booking-confirmation" role="status" aria-live="polite"><span className="confirmation-mark" aria-hidden="true">✓</span><span className="eyebrow">{copy.pendingStatus}</span><h1>{copy.pending}</h1><p>{copy.pendingMessage}</p><div className="reference-box"><span>{copy.reference}</span><strong>{reference}</strong></div>{notificationStatus !== "sent" && <p className="form-error">{copy.clinicWhatsapp}</p>}<a className="button" href={`tel:+91${clinic.phone}`}>{gu ? "ક્લિનિકને કૉલ કરો" : "Call the clinic"}</a></section>}
        </div>
      </section>
    </main>
    <SiteFooter language={language} />
  </>;
}
