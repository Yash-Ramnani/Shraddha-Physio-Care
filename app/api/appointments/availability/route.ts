import { configuredSlotMinutes, getSlotsForDate, indiaDateTimeParts, ServiceError, slotsOverlap, supabaseRequest } from "../../_lib";
import { isValidAppointmentDate } from "../../../booking-rules";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const date = new URL(request.url).searchParams.get("date") || "";
  if (!isValidAppointmentDate(date)) {
    return Response.json(
      { error: "invalid_date" },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const duration = configuredSlotMinutes();
    const localDate = indiaDateTimeParts().date;
    if (date < localDate) {
      return Response.json(
        { slots: [] },
        { headers: { "Cache-Control": "no-store" } },
      );
    }

    await supabaseRequest("rpc/expire_pending_appointments", { method: "POST", body: "{}" });
    const booked = await supabaseRequest<{ appointment_time: string; slot_minutes: number }[]>(
      `rpc/get_booked_appointment_slots`,
      { method: "POST", body: JSON.stringify({ p_appointment_date: date }) },
    );
    const slots = getSlotsForDate(date, duration).filter((time) =>
      !booked.some((item) =>
        slotsOverlap(time, duration, item.appointment_time.slice(0, 5), item.slot_minutes),
      ),
    );
    return Response.json({ slots, durationMinutes: duration }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const status = error instanceof ServiceError ? error.status : 502;
    if (!(error instanceof ServiceError)) console.error("Appointment availability request failed.");
    else console.error(`Appointment availability unavailable: ${error.message}`);
    return Response.json(
      { error: "availability_unavailable" },
      { status, headers: { "Cache-Control": "no-store" } },
    );
  }
}
