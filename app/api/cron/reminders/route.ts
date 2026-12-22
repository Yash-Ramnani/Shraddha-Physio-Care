import { isAppointmentUpcoming } from "../../../booking-rules";
import { isCronAuthorized } from "../auth";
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

function response(body: Record<string, unknown>, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

async function runReminders(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    console.error("Reminder endpoint is unavailable: CRON_SECRET is not configured.");
    return response({ error: "reminder_service_unavailable" }, 503);
  }
  if (!isCronAuthorized(request, secret)) return response({ error: "unauthorized" }, 401);

  let reminders: Reminder[];
  try {
    reminders = await supabaseRequest<Reminder[]>("rpc/claim_due_appointment_reminders", {
      method: "POST",
      body: "{}",
    });
  } catch (error) {
    if (error instanceof ServiceError) console.error(`Reminder service unavailable: ${error.message}`);
    else console.error("Reminder service unavailable.");
    return response({ error: "reminder_service_unavailable" }, 503);
  }

  const results = await Promise.all(reminders.map(async (reminder) => {
    if (!isAppointmentUpcoming(reminder.appointment_date, reminder.appointment_time)) {
      try {
        await updateDeliveryStatus(reminder.id, "reminder_status", "failed");
      } catch {
        console.error(`Failed to record an expired reminder for appointment ${reminder.booking_reference}.`);
      }
      return "failed" as const;
    }

    try {
      await sendWhatsAppTemplate(
        reminder.patient_phone,
        process.env.WHATSAPP_REMINDER_TEMPLATE_NAME,
        [reminder.patient_name, reminder.appointment_date, reminder.appointment_time, reminder.booking_reference],
      );
      await updateDeliveryStatus(reminder.id, "reminder_status", "sent");
      return "sent" as const;
    } catch (error) {
      const state = error instanceof ServiceError && error.message === "whatsapp_not_configured" ? "not_configured" : "failed";
      try {
        await updateDeliveryStatus(reminder.id, "reminder_status", state);
      } catch {
        console.error(`Failed to record reminder status for appointment ${reminder.booking_reference}.`);
      }
      if (state === "failed") console.error(`Appointment reminder failed for ${reminder.booking_reference}.`);
      return state;
    }
  }));

  return response({
    claimed: reminders.length,
    sent: results.filter((state) => state === "sent").length,
    failed: results.filter((state) => state === "failed").length,
    notConfigured: results.filter((state) => state === "not_configured").length,
  });
}

export async function GET(request: Request) {
  return runReminders(request);
}

export async function POST(request: Request) {
  return runReminders(request);
}
