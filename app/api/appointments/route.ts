import { createHash } from "node:crypto";
import { conditions, clinic } from "../../site-data";
import { isValidAppointmentDate } from "../../booking-rules";
import {
  appointmentClinicRecipient,
  configuredSlotMinutes,
  getSupabaseConfig,
  indiaDateTimeParts,
  isValidClinicSlot,
  sendWhatsAppTemplate,
  ServiceError,
  supabaseRequest,
  updateDeliveryStatus,
} from "../_lib";

export const runtime = "nodejs";

type BookingInput = {
  name?: unknown;
  phone?: unknown;
  age?: unknown;
  gender?: unknown;
  condition?: unknown;
  date?: unknown;
  time?: unknown;
  whatsappConsent?: unknown;
  privacyConsent?: unknown;
};

function invalidResponse() {
  return Response.json(
    { error: "invalid_booking_details" },
    { status: 400, headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  let input: BookingInput;
  try {
    const body = await request.text();
    if (new TextEncoder().encode(body).byteLength > 8000) {
      return Response.json({ error: "request_too_large" }, { status: 413 });
    }
    input = JSON.parse(body) as BookingInput;
  } catch {
    return invalidResponse();
  }

  const name = typeof input.name === "string" ? input.name.trim().replace(/\s+/g, " ") : "";
  const rawPhone = typeof input.phone === "string" ? input.phone : "";
  const phone = rawPhone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
  const age = input.age === "" || input.age === null || input.age === undefined ? null : Number(input.age);
  const gender = input.gender === "" || input.gender === null || input.gender === undefined ? null : input.gender;
  const date = typeof input.date === "string" ? input.date : "";
  const time = typeof input.time === "string" ? input.time : "";
  const selectedCondition = typeof input.condition === "string" ? input.condition : "";

  if (
    !/^[\p{L}\p{M}][\p{L}\p{M}\s.'-]{1,79}$/u.test(name) ||
    !/^\d{10}$/.test(phone) ||
    (age !== null && (!Number.isInteger(age) || age < 1 || age > 120)) ||
    (gender !== null && !["female", "male", "other", "prefer_not_to_say"].includes(String(gender))) ||
    (!conditions.some((item) => item.slug === selectedCondition) && selectedCondition !== "other") ||
    !isValidAppointmentDate(date) ||
    typeof input.whatsappConsent !== "boolean" ||
    input.privacyConsent !== true
  ) return invalidResponse();

  let duration: number;
  try {
    duration = configuredSlotMinutes();
  } catch {
    return Response.json({ error: "booking_configuration_invalid" }, { status: 503 });
  }
  if (!isValidClinicSlot(time, duration)) return invalidResponse();
  const localNow = indiaDateTimeParts();
  if (date < localNow.date || (date === localNow.date && (() => {
    const [hour, minute] = time.split(":").map(Number);
    return hour * 60 + minute <= localNow.minutes;
  })())) return invalidResponse();

  let created: { id: string; booking_reference: string; status: string };
  try {
    const config = getSupabaseConfig();
    const fingerprint = createHash("sha256")
      .update(`${config.key}:${request.headers.get("x-vercel-forwarded-for") || request.headers.get("x-forwarded-for")?.split(",")[0] || "unknown"}`)
      .digest("hex");
    const result = await supabaseRequest<{ id: string; booking_reference: string; status: string; rate_limited?: boolean }>(
      "rpc/create_appointment_request",
      {
        method: "POST",
        body: JSON.stringify({
          p_patient_name: name,
          p_patient_phone: phone,
          p_patient_age: age,
          p_patient_gender: gender,
          p_condition: selectedCondition,
          p_appointment_date: date,
          p_appointment_time: time,
          p_slot_minutes: duration,
          p_whatsapp_consent: input.whatsappConsent,
          p_privacy_consent: true,
          p_request_fingerprint: fingerprint,
        }),
      },
    );
    if (result.rate_limited) return Response.json({ error: "rate_limited" }, { status: 429 });
    created = result;
  } catch (error) {
    if (!(error instanceof ServiceError)) console.error("Appointment submission failed.");
    else console.error(`Appointment service unavailable: ${error.message}`);
    if (error instanceof ServiceError && error.message.includes("booking_slot_taken")) {
      return Response.json({ error: "slot_unavailable" }, { status: 409 });
    }
    if (error instanceof ServiceError && error.message.includes("rate_limited")) {
      return Response.json({ error: "rate_limited" }, { status: 429 });
    }
    if (error instanceof ServiceError && error.message.startsWith("database_request_failed:400:")) {
      return Response.json({ error: "invalid_booking_details" }, { status: 400 });
    }
    return Response.json({ error: "booking_service_unavailable" }, { status: 503 });
  }

  let notificationStatus: "sent" | "failed" | "not_configured" = "not_configured";
  try {
    const claimed = await supabaseRequest<boolean>("rpc/claim_appointment_notification", {
      method: "POST",
      body: JSON.stringify({ p_appointment_id: created.id }),
    });
    if (claimed) {
      const conditionLabel = conditions.find((item) => item.slug === selectedCondition)?.title.en ?? "Other";
      await sendWhatsAppTemplate(
        appointmentClinicRecipient(),
        process.env.WHATSAPP_BOOKING_TEMPLATE_NAME,
        [
          clinic.name,
          name,
          `+91${phone}`,
          conditionLabel,
          date,
          time,
          created.booking_reference,
          "PENDING",
        ],
      );
      notificationStatus = "sent";
      await updateDeliveryStatus(created.id, "notification_status", "sent");
    } else {
      notificationStatus = "not_configured";
      await updateDeliveryStatus(created.id, "notification_status", "not_configured");
    }
  } catch (error) {
    notificationStatus = error instanceof ServiceError && error.message === "whatsapp_not_configured" ? "not_configured" : "failed";
    try {
      await updateDeliveryStatus(created.id, "notification_status", notificationStatus);
    } catch {
      console.error(`Failed to record WhatsApp notification status for appointment ${created.booking_reference}.`);
    }
    if (notificationStatus === "failed") console.error(`WhatsApp notification failed for appointment ${created.booking_reference}.`);
  }

  return Response.json(
    {
      bookingReference: created.booking_reference,
      status: created.status,
      notificationStatus,
    },
    { status: 201, headers: { "Cache-Control": "no-store" } },
  );
}
