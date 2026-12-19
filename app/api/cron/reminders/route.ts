import { createHash, timingSafeEqual } from "node:crypto";
import { sendWhatsAppTemplate, ServiceError, supabaseRequest, updateDeliveryStatus } from "../../_lib";

export const runtime = "nodejs";

type Reminder = {
  id: string;
  booking_reference: string;
  patient_name: string;
  patient_phone: string;
  appointment_date: string;
  appointment_time: string;
};

function isAuthorized(request: Request) {
  const expected = process.env.CRON_SECRET;
  const received = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!expected || !received) return false;
  const expectedHash = createHash("sha256").update(expected).digest();
  const receivedHash = createHash("sha256").update(received).digest();
  return timingSafeEqual(expectedHash, receivedHash);
}

export async function GET(request: Request) {
  if (!isAuthorized(request)) return Response.json({ error: "unauthorized" }, { status: 401 });

  let reminders: Reminder[];
  try {
    reminders = await supabaseRequest<Reminder[]>("rpc/claim_due_appointment_reminders", {
      method: "POST",
      body: "{}",
    });
  } catch (error) {
    if (error instanceof ServiceError) console.error(`Reminder service unavailable: ${error.message}`);
    else console.error("Reminder service unavailable.");
    return Response.json({ error: "reminder_service_unavailable" }, { status: 503 });
  }

  let sent = 0;
  let failed = 0;
  let notConfigured = 0;
  for (const reminder of reminders) {
    try {
      await sendWhatsAppTemplate(
        reminder.patient_phone,
        process.env.WHATSAPP_REMINDER_TEMPLATE_NAME,
        [reminder.patient_name, reminder.appointment_date, reminder.appointment_time, reminder.booking_reference],
      );
      await updateDeliveryStatus(reminder.id, "reminder_status", "sent");
      sent += 1;
    } catch (error) {
      const state = error instanceof ServiceError && error.message === "whatsapp_not_configured" ? "not_configured" : "failed";
      try {
        await updateDeliveryStatus(reminder.id, "reminder_status", state);
      } catch {
        console.error(`Failed to record reminder status for appointment ${reminder.booking_reference}.`);
      }
      if (state === "not_configured") notConfigured += 1;
      else {
        failed += 1;
        console.error(`Appointment reminder failed for ${reminder.booking_reference}.`);
      }
    }
  }

  return Response.json({ claimed: reminders.length, sent, failed, notConfigured });
}
