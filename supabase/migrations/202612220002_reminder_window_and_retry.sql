alter table public.appointments
  add column if not exists reminder_claimed_at timestamptz,
  add column if not exists reminder_attempts integer not null default 0;

do $$
begin
  if not exists (
    select 1
      from pg_constraint
     where conrelid = 'public.appointments'::regclass
       and conname = 'appointments_reminder_attempts_check'
  ) then
    alter table public.appointments
      add constraint appointments_reminder_attempts_check
      check (reminder_attempts >= 0);
  end if;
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
       set reminder_status = 'sending',
           reminder_claimed_at = now(),
           reminder_attempts = a.reminder_attempts + 1
     where a.status = 'CONFIRMED'
       and a.whatsapp_consent = true
       and (
         a.reminder_status = 'pending'
         or (
           a.reminder_status in ('failed', 'not_configured')
           and (
             a.reminder_claimed_at is null
             or a.reminder_claimed_at <= now() - interval '55 minutes'
           )
         )
         or (
           a.reminder_status = 'sending'
           and (
             a.reminder_claimed_at is null
             or a.reminder_claimed_at <= now() - interval '15 minutes'
           )
         )
       )
       and ((a.appointment_date + a.appointment_time) at time zone 'Asia/Kolkata') > now()
       and ((a.appointment_date + a.appointment_time) at time zone 'Asia/Kolkata') <= now() + interval '2 hours'
    returning a.id, a.booking_reference, a.patient_name, a.patient_phone,
              a.appointment_date, a.appointment_time;
end;
$$;

revoke all on function public.claim_due_appointment_reminders() from public, anon, authenticated;
grant execute on function public.claim_due_appointment_reminders() to service_role;
