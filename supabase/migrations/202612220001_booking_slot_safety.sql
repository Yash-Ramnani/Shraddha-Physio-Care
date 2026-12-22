alter table public.appointments
  add column if not exists slot_minutes integer not null default 30;

do $$
begin
  if not exists (
    select 1
      from pg_constraint
     where conrelid = 'public.appointments'::regclass
       and conname = 'appointments_slot_minutes_check'
  ) then
    alter table public.appointments
      add constraint appointments_slot_minutes_check
      check (slot_minutes between 15 and 120 and slot_minutes % 15 = 0);
  end if;
end;
$$;

drop function if exists public.get_booked_appointment_slots(date);

create function public.get_booked_appointment_slots(p_appointment_date date)
returns table (appointment_time time, slot_minutes integer)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  perform public.expire_pending_appointments();

  if exists (
    select 1
      from public.clinic_closed_dates c
     where c.closed_date = p_appointment_date
  ) then
    return;
  end if;

  return query
    select a.appointment_time, a.slot_minutes
      from public.appointments a
     where a.appointment_date = p_appointment_date
       and a.status in ('PENDING', 'CONFIRMED')
     order by a.appointment_time;
end;
$$;

create or replace function public.create_appointment_request(
  p_patient_name text,
  p_patient_phone text,
  p_patient_age integer,
  p_patient_gender text,
  p_condition text,
  p_appointment_date date,
  p_appointment_time time,
  p_slot_minutes integer,
  p_whatsapp_consent boolean,
  p_privacy_consent boolean,
  p_request_fingerprint text
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  local_now timestamp;
  minute_of_day integer;
  opened_at integer;
  rate_count integer;
  new_appointment public.appointments;
  requested_start timestamp;
  requested_end timestamp;
begin
  local_now := now() at time zone 'Asia/Kolkata';

  if p_slot_minutes is null or p_slot_minutes < 15 or p_slot_minutes > 120 or p_slot_minutes % 15 <> 0 then
    raise exception 'invalid_booking_slot';
  end if;

  minute_of_day := extract(hour from p_appointment_time)::integer * 60
                 + extract(minute from p_appointment_time)::integer;
  opened_at := case when minute_of_day >= 960 then 960 else 600 end;
  requested_start := p_appointment_date + p_appointment_time;
  requested_end := requested_start + make_interval(mins => p_slot_minutes);

  if p_appointment_date < local_now::date
     or (p_appointment_date = local_now::date
         and p_appointment_time <= local_now::time)
     or not (
       (minute_of_day >= 600 and minute_of_day + p_slot_minutes <= 840)
       or (minute_of_day >= 960 and minute_of_day + p_slot_minutes <= 1080)
     )
     or (minute_of_day - opened_at) % p_slot_minutes <> 0
     or exists (
       select 1
         from public.clinic_closed_dates c
        where c.closed_date = p_appointment_date
     ) then
    raise exception 'invalid_booking_slot';
  end if;

  if not p_privacy_consent then
    raise exception 'privacy_consent_required';
  end if;

  insert into public.booking_rate_limits (fingerprint_hash, window_started_at, request_count)
  values (p_request_fingerprint, now(), 1)
  on conflict (fingerprint_hash) do update
     set request_count = case
           when public.booking_rate_limits.window_started_at < now() - interval '10 minutes' then 1
           else public.booking_rate_limits.request_count + 1
         end,
         window_started_at = case
           when public.booking_rate_limits.window_started_at < now() - interval '10 minutes' then now()
           else public.booking_rate_limits.window_started_at
         end
  returning request_count into rate_count;

  if rate_count > 5 then
    return jsonb_build_object('rate_limited', true);
  end if;

  perform public.expire_pending_appointments();
  perform pg_advisory_xact_lock(hashtext(p_appointment_date::text));

  if exists (
    select 1
      from public.appointments a
     where a.appointment_date = p_appointment_date
       and a.status in ('PENDING', 'CONFIRMED')
       and p_appointment_date + a.appointment_time < requested_end
       and p_appointment_date + a.appointment_time
           + make_interval(mins => a.slot_minutes) > requested_start
  ) then
    raise exception 'booking_slot_taken';
  end if;

  insert into public.appointments (
    booking_reference, patient_name, patient_phone, patient_age, patient_gender,
    condition, appointment_date, appointment_time, slot_minutes, whatsapp_consent,
    privacy_notice_accepted, privacy_notice_accepted_at, status
  )
  values (
    'SPC-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8)),
    p_patient_name, p_patient_phone, p_patient_age, p_patient_gender,
    p_condition, p_appointment_date, p_appointment_time, p_slot_minutes, p_whatsapp_consent,
    p_privacy_consent, now(), 'PENDING'
  )
  returning * into new_appointment;

  return jsonb_build_object(
    'id', new_appointment.id,
    'booking_reference', new_appointment.booking_reference,
    'status', new_appointment.status,
    'rate_limited', false
  );
exception
  when unique_violation then
    raise exception 'booking_slot_taken';
end;
$$;

revoke all on function public.get_booked_appointment_slots(date) from public, anon, authenticated;
revoke all on function public.create_appointment_request(text, text, integer, text, text, date, time, integer, boolean, boolean, text) from public, anon, authenticated;
grant execute on function public.get_booked_appointment_slots(date) to service_role;
grant execute on function public.create_appointment_request(text, text, integer, text, text, date, time, integer, boolean, boolean, text) to service_role;
