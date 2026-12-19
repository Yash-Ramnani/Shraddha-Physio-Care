create extension if not exists pgcrypto;

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  booking_reference text not null unique,
  patient_name text not null check (char_length(patient_name) between 2 and 80),
  patient_phone text not null check (patient_phone ~ '^[0-9]{10}$'),
  patient_age integer check (patient_age is null or patient_age between 1 and 120),
  patient_gender text check (patient_gender is null or patient_gender in ('female', 'male', 'other', 'prefer_not_to_say')),
  condition text not null,
  appointment_date date not null,
  appointment_time time not null,
  status text not null default 'PENDING' check (status in ('PENDING', 'CONFIRMED', 'REJECTED', 'CANCELLED', 'COMPLETED')),
  whatsapp_consent boolean not null default false,
  privacy_notice_accepted boolean not null default false,
  privacy_notice_accepted_at timestamptz,
  notification_status text not null default 'pending' check (notification_status in ('pending', 'sending', 'sent', 'failed', 'not_configured')),
  reminder_status text not null default 'pending' check (reminder_status in ('pending', 'sending', 'sent', 'failed', 'not_configured')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists appointments_date_status_idx
  on public.appointments (appointment_date, status);
create index if not exists appointments_reminder_due_idx
  on public.appointments (appointment_date, appointment_time)
  where status = 'CONFIRMED' and whatsapp_consent = true and reminder_status = 'pending';
create unique index if not exists appointments_reserved_slot_uidx
  on public.appointments (appointment_date, appointment_time)
  where status in ('PENDING', 'CONFIRMED');

create table if not exists public.clinic_closed_dates (
  closed_date date primary key,
  note text
);

create table if not exists public.booking_rate_limits (
  fingerprint_hash text primary key,
  window_started_at timestamptz not null,
  request_count integer not null check (request_count > 0)
);

grant all on public.appointments to service_role;
grant all on public.clinic_closed_dates to service_role;
grant all on public.booking_rate_limits to service_role;

alter table public.appointments enable row level security;
alter table public.clinic_closed_dates enable row level security;
alter table public.booking_rate_limits enable row level security;

revoke all on public.appointments from anon, authenticated;
revoke all on public.clinic_closed_dates from anon, authenticated;
revoke all on public.booking_rate_limits from anon, authenticated;

create or replace function public.set_appointment_updated_at()
returns trigger
language plpgsql
set search_path = public, pg_temp
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists appointments_updated_at on public.appointments;
create trigger appointments_updated_at
before update on public.appointments
for each row execute function public.set_appointment_updated_at();

create or replace function public.expire_pending_appointments()
returns integer
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  expired_count integer;
begin
  update public.appointments
     set status = 'CANCELLED'
   where status = 'PENDING'
     and created_at < now() - interval '24 hours';
  get diagnostics expired_count = row_count;
  return expired_count;
end;
$$;

create or replace function public.get_booked_appointment_slots(p_appointment_date date)
returns table (appointment_time time)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  perform public.expire_pending_appointments();
  return query
    select a.appointment_time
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
begin
  local_now := now() at time zone 'Asia/Kolkata';

  if p_slot_minutes is null or p_slot_minutes < 15 or p_slot_minutes > 120 or p_slot_minutes % 15 <> 0 then
    raise exception 'invalid_booking_slot';
  end if;

  minute_of_day := extract(hour from p_appointment_time)::integer * 60
                 + extract(minute from p_appointment_time)::integer;
  opened_at := case when minute_of_day >= 960 then 960 else 600 end;

  if p_appointment_date < local_now::date
     or (p_appointment_date = local_now::date
         and p_appointment_time <= local_now::time)
     or not (
       (minute_of_day >= 600 and minute_of_day + p_slot_minutes <= 840)
       or (minute_of_day >= 960 and minute_of_day + p_slot_minutes <= 1080)
     )
     or (minute_of_day - opened_at) % p_slot_minutes <> 0
     or exists (select 1 from public.clinic_closed_dates c where c.closed_date = p_appointment_date) then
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
  perform pg_advisory_xact_lock(hashtext(p_appointment_date::text || '|' || p_appointment_time::text));

  if exists (
    select 1 from public.appointments a
     where a.appointment_date = p_appointment_date
       and a.appointment_time = p_appointment_time
       and a.status in ('PENDING', 'CONFIRMED')
  ) then
    raise exception 'booking_slot_taken';
  end if;

  insert into public.appointments (
    booking_reference, patient_name, patient_phone, patient_age, patient_gender,
    condition, appointment_date, appointment_time, whatsapp_consent,
    privacy_notice_accepted, privacy_notice_accepted_at, status
  )
  values (
    'SPC-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8)),
    p_patient_name, p_patient_phone, p_patient_age, p_patient_gender,
    p_condition, p_appointment_date, p_appointment_time, p_whatsapp_consent,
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

create or replace function public.claim_appointment_notification(p_appointment_id uuid)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  update public.appointments
     set notification_status = 'sending'
   where id = p_appointment_id
     and notification_status = 'pending';
  return found;
end;
$$;

create or replace function public.claim_due_appointment_reminders()
returns table (
  id uuid,
  booking_reference text,
  patient_name text,
  patient_phone text,
  appointment_date date,
  appointment_time time
)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  return query
    update public.appointments a
       set reminder_status = 'sending'
     where a.status = 'CONFIRMED'
       and a.whatsapp_consent = true
       and a.reminder_status = 'pending'
       and ((a.appointment_date + a.appointment_time) at time zone 'Asia/Kolkata')
           between now() + interval '23 hours' and now() + interval '25 hours'
    returning a.id, a.booking_reference, a.patient_name, a.patient_phone,
              a.appointment_date, a.appointment_time;
end;
$$;

revoke all on function public.set_appointment_updated_at() from public, anon, authenticated;
revoke all on function public.expire_pending_appointments() from public, anon, authenticated;
revoke all on function public.get_booked_appointment_slots(date) from public, anon, authenticated;
revoke all on function public.create_appointment_request(text, text, integer, text, text, date, time, integer, boolean, boolean, text) from public, anon, authenticated;
revoke all on function public.claim_appointment_notification(uuid) from public, anon, authenticated;
revoke all on function public.claim_due_appointment_reminders() from public, anon, authenticated;

grant execute on function public.expire_pending_appointments() to service_role;
grant execute on function public.get_booked_appointment_slots(date) to service_role;
grant execute on function public.create_appointment_request(text, text, integer, text, text, date, time, integer, boolean, boolean, text) to service_role;
grant execute on function public.claim_appointment_notification(uuid) to service_role;
grant execute on function public.claim_due_appointment_reminders() to service_role;
