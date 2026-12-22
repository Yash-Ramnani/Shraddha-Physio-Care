export type ClinicSession = { start: number; end: number };

export function isValidAppointmentDate(date: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) return false;

  const [, yearText, monthText, dayText] = match;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  if (year < 1 || month < 1 || month > 12 || day < 1 || day > 31) return false;

  const parsed = new Date(0);
  parsed.setUTCFullYear(year, month - 1, day);
  parsed.setUTCHours(0, 0, 0, 0);
  return parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day;
}

function minutesSinceMidnight(time: string) {
  if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) return null;
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export function isValidClinicSlot(
  time: string,
  duration: number,
  sessions: readonly ClinicSession[],
) {
  const start = minutesSinceMidnight(time);
  if (start === null) return false;
  return sessions.some(({ start: from, end: to }) =>
    start >= from &&
    start + duration <= to &&
    (start - from) % duration === 0,
  );
}

export function slotsOverlap(
  firstTime: string,
  firstDuration: number,
  secondTime: string,
  secondDuration: number,
) {
  const firstStart = minutesSinceMidnight(firstTime);
  const secondStart = minutesSinceMidnight(secondTime);
  if (firstStart === null || secondStart === null) return false;
  return firstStart < secondStart + secondDuration &&
    secondStart < firstStart + firstDuration;
}

export function isAppointmentUpcoming(
  date: string,
  time: string,
  now = new Date(),
) {
  const appointmentAt = new Date(`${date}T${time}+05:30`).getTime();
  return Number.isFinite(appointmentAt) && appointmentAt > now.getTime();
}
