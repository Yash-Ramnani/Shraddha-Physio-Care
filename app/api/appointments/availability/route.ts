import { configuredSlotMinutes, getSlotsForDate, indiaDateTimeParts, ServiceError, supabaseRequest } from "../../_lib";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const date = new URL(request.url).searchParams.get("date") || "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return Response.json({ error: "invalid_date" }, { status: 400 });
  }

  try {
    const duration = configuredSlotMinutes();
    const localDate = indiaDateTimeParts().date;
    if (date < localDate) return Response.json({ slots: [] });

    await supabaseRequest("rpc/expire_pending_appointments", { method: "POST", body: "{}" });
    const booked = await supabaseRequest<{ appointment_time: string }[]>(
      `rpc/get_booked_appointment_slots`,
      { method: "POST", body: JSON.stringify({ p_appointment_date: date }) },
    );
    const unavailable = new Set(booked.map((item) => item.appointment_time.slice(0, 5)));
    const slots = getSlotsForDate(date, duration).filter((time) => !unavailable.has(time));
    return Response.json({ slots, durationMinutes: duration }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const status = error instanceof ServiceError ? error.status : 502;
    if (!(error instanceof ServiceError)) console.error("Appointment availability request failed.");
    else console.error(`Appointment availability unavailable: ${error.message}`);
    return Response.json({ error: "availability_unavailable" }, { status });
  }
}
