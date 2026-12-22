import assert from "node:assert/strict";
import test from "node:test";
import {
  isValidAppointmentDate,
  isValidClinicSlot,
  isAppointmentUpcoming,
  slotsOverlap,
} from "../app/booking-rules.ts";
import { getContentRoute } from "../app/site-data.ts";
import { isCronAuthorized } from "../app/api/cron/auth.ts";

const clinicSessions = [
  { start: 10 * 60, end: 14 * 60 },
  { start: 16 * 60, end: 18 * 60 },
];

test("appointment dates must be real calendar dates", () => {
  assert.equal(isValidAppointmentDate("2028-02-29"), true);
  assert.equal(isValidAppointmentDate("2027-02-29"), false);
  assert.equal(isValidAppointmentDate("0000-01-01"), false);
  assert.equal(isValidAppointmentDate("2027-13-01"), false);
  assert.equal(isValidAppointmentDate("2027-1-01"), false);
});

test("clinic slots cannot overlap the afternoon break or clinic closing", () => {
  assert.equal(isValidClinicSlot("13:30", 30, clinicSessions), true);
  assert.equal(isValidClinicSlot("13:45", 30, clinicSessions), false);
  assert.equal(isValidClinicSlot("14:00", 30, clinicSessions), false);
  assert.equal(isValidClinicSlot("17:30", 30, clinicSessions), true);
  assert.equal(isValidClinicSlot("17:45", 30, clinicSessions), false);
});

test("slot conflicts include partial overlaps but allow adjacent appointments", () => {
  assert.equal(slotsOverlap("10:00", 30, "10:00", 30), true);
  assert.equal(slotsOverlap("10:00", 30, "10:15", 15), true);
  assert.equal(slotsOverlap("10:00", 30, "10:30", 30), false);
});

test("reminders are only considered before their India-time appointment start", () => {
  assert.equal(isAppointmentUpcoming("2026-12-22", "10:00:00", new Date("2026-12-22T04:00:00Z")), true);
  assert.equal(isAppointmentUpcoming("2026-12-22", "10:00:00", new Date("2026-12-22T04:30:00Z")), false);
  assert.equal(isAppointmentUpcoming("not-a-date", "10:00:00"), false);
});

test("cron requests require the configured bearer token", () => {
  const request = (authorization) => new Request("https://clinic.test/api/cron/reminders", {
    headers: authorization ? { authorization } : {},
  });
  assert.equal(isCronAuthorized(request("Bearer test-secret"), "test-secret"), true);
  assert.equal(isCronAuthorized(request("Bearer wrong-secret"), "test-secret"), false);
  assert.equal(isCronAuthorized(request("test-secret"), "test-secret"), false);
  assert.equal(isCronAuthorized(request(), "test-secret"), false);
});

test("content routes must match their expected section and exact path depth", () => {
  assert.equal(getContentRoute(["conditions", "back-pain"]), "condition");
  assert.equal(getContentRoute(["treatments", "back-pain"]), null);
  assert.equal(getContentRoute(["anything", "back-pain"]), null);
  assert.equal(getContentRoute(["conditions", "back-pain", "extra"]), null);
  assert.equal(getContentRoute(["about"]), "static");
});
