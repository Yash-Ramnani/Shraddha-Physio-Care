import { bookingSettings, clinic } from "../site-data";
import { isValidClinicSlot as isValidClinicSlotForSessions } from "../booking-rules";
export { slotsOverlap } from "../booking-rules";

type SupabaseConfig = { url: string; key: string };

export class ServiceError extends Error {
  constructor(message: string, readonly status = 503) {
    super(message);
  }
}

export function getSupabaseConfig(): SupabaseConfig {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new ServiceError("booking_service_unconfigured");
  try {
    return { url: new URL(url).origin, key };
  } catch {
    throw new ServiceError("booking_service_unconfigured");
  }
}

export async function supabaseRequest<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const config = getSupabaseConfig();
  const response = await fetch(`${config.url}/rest/v1/${path}`, {
    ...init,
    cache: "no-store",
    signal: init.signal ?? AbortSignal.timeout(10000),
    headers: {
      apikey: config.key,
      Authorization: `Bearer ${config.key}`,
      "Content-Type": "application/json",
      ...init.headers,
    },
  });

  if (!response.ok) {
    const body = await response.text();
    let parsedBody: unknown;
    try {
      parsedBody = JSON.parse(body);
    } catch {
      parsedBody = undefined;
    }
    const errorBody =
      parsedBody && typeof parsedBody === "object" && !Array.isArray(parsedBody)
        ? (parsedBody as Record<string, unknown>)
        : {};
    const diagnostics: Partial<Record<"code" | "message" | "details" | "hint", string>> = {};
    for (const field of ["code", "message", "details", "hint"] as const) {
      if (typeof errorBody[field] === "string") {
        diagnostics[field] = errorBody[field];
      }
    }
    console.error("Supabase REST API error", diagnostics);

    const knownError = [
      "booking_slot_taken",
      "rate_limited",
      "invalid_booking_slot",
      "privacy_consent_required",
    ].find((code) => body.includes(code));
    throw new ServiceError(`database_request_failed:${response.status}:${knownError ?? "database_error"}`, 502);
  }
  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}

export async function updateDeliveryStatus(
  appointmentId: string,
  field: "notification_status" | "reminder_status",
  status: "sending" | "sent" | "failed" | "not_configured",
) {
  const params = new URLSearchParams({ id: `eq.${appointmentId}` });
  await supabaseRequest(`appointments?${params.toString()}`, {
    method: "PATCH",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify({ [field]: status }),
  });
}

type TemplateParameter = string;

export async function sendWhatsAppTemplate(
  to: string,
  templateName: string | undefined,
  parameters: TemplateParameter[],
): Promise<void> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const version = process.env.WHATSAPP_API_VERSION;
  if (!token || !phoneNumberId || !version || !templateName) {
    throw new ServiceError("whatsapp_not_configured");
  }

  const response = await fetch(`https://graph.facebook.com/${version}/${phoneNumberId}/messages`, {
    method: "POST",
    cache: "no-store",
    signal: AbortSignal.timeout(12000),
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to: to.replace(/\D/g, ""),
      type: "template",
      template: {
        name: templateName,
        language: { code: process.env.WHATSAPP_TEMPLATE_LANGUAGE_CODE || "en" },
        components: [{
          type: "body",
          parameters: parameters.map((text) => ({ type: "text", text: text.slice(0, 180) })),
        }],
      },
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new ServiceError(`whatsapp_delivery_failed:${response.status}:${detail.slice(0, 300)}`, 502);
  }
}

export function appointmentClinicRecipient() {
  return process.env.WHATSAPP_CLINIC_RECIPIENT_NUMBER || clinic.whatsapp;
}

export function indiaDateTimeParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: bookingSettings.timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return {
    date: `${values.year}-${values.month}-${values.day}`,
    minutes: Number(values.hour) * 60 + Number(values.minute),
  };
}

export function configuredSlotMinutes() {
  const parsed = Number(process.env.BOOKING_SLOT_DURATION_MINUTES || bookingSettings.defaultSlotMinutes);
  if (!Number.isInteger(parsed) || parsed < bookingSettings.minimumSlotMinutes || parsed > bookingSettings.maximumSlotMinutes || parsed % bookingSettings.slotStepMinutes !== 0) {
    throw new ServiceError("booking_slot_configuration_invalid");
  }
  return parsed;
}

export function getSlotsForDate(date: string, duration: number, now = new Date()) {
  const localNow = indiaDateTimeParts(now);
  return bookingSettings.sessions.flatMap(({ start, end }) => {
    const slots: string[] = [];
    for (let minute = start; minute + duration <= end; minute += duration) {
      if (date !== localNow.date || minute > localNow.minutes) {
        slots.push(`${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`);
      }
    }
    return slots;
  });
}

export function isValidClinicSlot(time: string, duration: number) {
  return isValidClinicSlotForSessions(time, duration, bookingSettings.sessions);
}
