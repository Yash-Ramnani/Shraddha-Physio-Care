# Shraddha Physio Care

Gujarati-first clinic website for Shraddha Physio Care in Kheralu, Gujarat. It uses Next.js App Router, TypeScript, React, embedded application styles, Motion for reduced-motion-aware reveals, local bilingual content, and Supabase-backed appointment requests. Use Node.js 22.18 or newer for the complete test command.

## Run locally

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

The public clinic pages work without external credentials. Appointment availability and submission need a configured Supabase project and the migration below. Until then, the booking page reports that booking is unavailable and directs visitors to the clinic; it does not display a false success.

## Commands

- `npm run dev` — local development
- `npm run typecheck` — TypeScript validation
- `npm run lint` — ESLint with Next.js Core Web Vitals rules
- `npm test` — focused booking date, clinic-slot, overlap, and route validation tests
- `npm run build` — production build
- `npm start` — serve the production build

## Supabase appointment setup

1. Create a Supabase project.
2. Set `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in `.env.local` and in Vercel Project Settings. Keep the service-role key server-only; never add a `NEXT_PUBLIC_` prefix.
3. Apply every SQL file in `supabase/migrations/` in filename order, including `202612180001_appointments.sql`, `202612220001_booking_slot_safety.sql`, and `202612220002_reminder_window_and_retry.sql`, in the Supabase SQL Editor or through your normal migration workflow.
4. Ensure the migrations run with the Supabase database owner so their `SECURITY DEFINER` functions are owned by a trusted role. They create an appointments table with RLS enabled, no public patient-read policies, database-enforced reserved slots, rate-limit and notification claim RPCs. The follow-up migrations record slot duration, prevent overlapping reservations even after a duration change, exclude clinic-closed dates from availability, and implement the two-hour reminder claim/retry window.
5. Set `BOOKING_SLOT_DURATION_MINUTES` (optional; default 30 minutes; allowed 15–120 in 15-minute increments). The clinic schedule is 10:00–14:00 and 16:00–18:00 India time. Sundays are not assumed closed. Add clinic closures to `public.clinic_closed_dates` when needed.
6. Submit a test request after deployment and verify its `PENDING` row in the Supabase dashboard. The clinic must confirm it separately; pending is not confirmed.

Pending requests reserve a slot for 24 hours. If not confirmed in that period, a scheduled availability check or booking request changes the expired request to `CANCELLED`, freeing the slot. There is no patient-facing record lookup or admin dashboard.

## WhatsApp Cloud API

WhatsApp is optional; appointment requests can be saved without it.

1. Create a Meta developer app and add the WhatsApp product.
2. Configure a WhatsApp Business phone number and obtain the sender `WHATSAPP_PHONE_NUMBER_ID`, a long-lived `WHATSAPP_ACCESS_TOKEN`, and the account ID if needed for Meta setup.
3. Verify that the clinic can receive messages at `8511680034`. The clinic recipient is not presumed to be the configured API sender.
4. Create and obtain approval for a **utility** booking template with eight body parameters, in this order: clinic name, patient name, patient phone, selected condition, date, time, booking reference, status. Configure a separate approved reminder template with four parameters: patient name, date, time, booking reference.
5. Configure `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_API_VERSION`, `WHATSAPP_CLINIC_RECIPIENT_NUMBER`, `WHATSAPP_BOOKING_TEMPLATE_NAME`, `WHATSAPP_REMINDER_TEMPLATE_NAME`, and `WHATSAPP_TEMPLATE_LANGUAGE_CODE`.
6. Test with Meta's approved test recipient before using the clinic number.

Tokens are only read by server routes. A successful database booking remains `PENDING` if the Meta message fails. Delivery status is stored on the appointment; patients are shown that the notification was not delivered. The notification claim RPC prevents duplicate sends. The service sends templates only and never claims delivery when credentials are missing.

## Appointment reminders

The `/api/cron/reminders` endpoint is not registered as a Vercel Cron, so it works on Vercel Hobby. Configure an external hourly job with cron-job.org:

1. Create a cron-job.org account, verify the account, and create a new job.
2. Set the URL to `https://YOUR_PRODUCTION_DOMAIN/api/cron/reminders`, method to `GET` (authenticated `POST` is also supported), and schedule it to run once each hour. The endpoint uses `Asia/Kolkata` for appointment times; the scheduler's timezone only determines when each poll runs.
3. In the job's request headers, add `Authorization: Bearer YOUR_CRON_SECRET`. Set the same high-entropy `CRON_SECRET` as a server-side Vercel environment variable, then redeploy. Never put the secret in the URL, website code, or a public repository.
4. Save the job and use cron-job.org's manual run option to verify authentication and the response. The response contains aggregate counts only; it never returns patient information.

The database atomically claims opted-in, `CONFIRMED` appointments whose start time is strictly in the future and within the next two hours. Hourly runs therefore cover same-day appointments and those confirmed shortly before their visit; a final time check prevents sending after an appointment has started. Duplicate scheduler calls cannot claim an appointment already being processed or sent. Definite failed and not-configured attempts can be reclaimed after 55 minutes; abandoned `sending` claims are recovered after 15 minutes. The database records claim time and attempt count. A network timeout after Meta accepts a message can have an ambiguous delivery outcome; review Meta's delivery logs before manually retrying such a case.

### Manual reminder test

Run this only against staging or when no real production appointment is due in the next two hours, because a valid call can send real WhatsApp messages:

```powershell
$headers = @{ Authorization = "Bearer YOUR_CRON_SECRET" }
Invoke-RestMethod -Method Get -Uri "https://YOUR_PRODUCTION_DOMAIN/api/cron/reminders" -Headers $headers
```

With Supabase available, an authorized call returns HTTP 200 with aggregate `claimed`, `sent`, `failed`, and `notConfigured` counts. A missing or incorrect bearer token returns 401. If `CRON_SECRET` is not set or Supabase is unavailable, the endpoint returns 503. Test `POST` with the same header if that is the method selected in cron-job.org.

### Troubleshooting reminders

- **401 Unauthorized:** Check the exact `Bearer ` prefix, header name, and that cron-job.org and Vercel use the same secret. Do not pass the secret as a query parameter.
- **503 Service unavailable:** Check that `CRON_SECRET`, `NEXT_PUBLIC_SUPABASE_URL`, and `SUPABASE_SERVICE_ROLE_KEY` are set in the deployed environment, then verify all migrations have run.
- **`failed` count increases:** Check Meta's WhatsApp template approval, template language, phone-number ID, recipient opt-in, and Meta delivery logs. A failed attempt is eligible for a later hourly retry while its appointment is still in the future reminder window.
- **A reminder remains `sending`:** The claim may have been interrupted. Wait for the 15-minute claim lease to expire; check Meta's delivery logs before any manual database retry because a timed-out request may already have been accepted.
- **No reminders claimed:** Confirm the appointment is `CONFIRMED`, WhatsApp consent is recorded, its start is in the next two hours in India time, and the external job has run.

## Local analytics and Search Console

Analytics is optional and is **not active until a real Measurement ID is configured**. To connect GA4:

1. Create a GA4 property and copy its Measurement ID (`G-...`).
2. Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` in the deployment environment and redeploy. The ID is a public identifier, not a secret; do not hardcode it in source.
3. Test both consent choices: analytics scripts load only after acceptance, and declining keeps them off. The footer's privacy settings control reopens the choice.
4. Only privacy-filtered page categories are recorded. Appointment and API paths are excluded; condition, treatment and article detail paths are generalized. No form values, names, phone numbers, appointment details or content-specific health interests are sent as analytics events.
5. After accepting, verify page views in GA4 Realtime. No analytics connection has been configured or tested for this site yet.

To connect Google Search Console:

1. Add the final production domain as a Search Console property. A Domain property verified through DNS is preferred; complete that DNS verification with the domain owner.
2. For a URL-prefix property using Google's HTML meta-tag method, set the token value in `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and redeploy. This public verification token is not a secret. Alternatively, use Search Console's DNS or file verification method and leave the variable blank.
3. Complete verification in Search Console, then submit `https://YOUR_PRODUCTION_DOMAIN/sitemap.xml`. Confirm `/robots.txt` points to that same sitemap.

Search Console ownership, sitemap submission and GA4 tracking remain external launch tasks.

## Content and translations

- Clinic details, English/Gujarati translations, treatment information, conditions, draft blog articles, and patient journey labels are in `app/site-data.ts`.
- Route templates and page layout are in `app/content-page.tsx`; shared responsive navigation and language preference are in `app/site-ui.tsx`.
- Existing homepage content remains in `app/page.tsx`.
- The interactive homepage is in `app/home-page.tsx`; `app/page.tsx` provides route metadata.
- The website defaults to Gujarati. The language switcher stores the preference in local storage and links carry `?lang=en` or `?lang=gu`.
- Article entries have a `reviewed` flag and no publication date by default. Keep articles unpublished until the clinic reviews both language versions; then set `reviewed: true`, supply the approved publication date, and add any new slugs to the generated routes/sitemap through `app/site-data.ts`.
- Treatment entries include editable media, video, benefits, expectations and related-condition fields. Add a YouTube URL or a local `/videos/...` file only after the clinic supplies the material. The original, large `images/*.MOV` files are not copied or auto-loaded.
- Gallery photos and the logo are the actual clinic assets. Optimized web copies are in `public/images/`; original files remain in `images/`.
- Set `clinic.mapsUrl` and `clinic.googleBusinessProfileUrl` in `app/site-data.ts` only after the clinic supplies its official URLs. Until then the directions control is visibly disabled; the site does not generate a guessed Maps or profile URL.
- Add only clinic-approved official social URLs to `clinic.socialLinks`; the footer does not show placeholder accounts.
- Patient stories remain blank until authentic content and informed publication consent are provided.

## Clinic-owner content checklist

Provide and approve these items before publishing corresponding content:

- [ ] A current physiotherapist portrait and permission to publish it.
- [ ] Clinic-approved treatment photographs or videos, with permission for each identifiable person shown.
- [ ] Knowledge Centre articles reviewed and approved in both Gujarati and English.
- [ ] Genuine patient testimonials, with each patient's informed permission for the exact words and any accompanying media.
- [ ] The clinic's official Google Maps directions URL.
- [ ] The clinic's official Google Business Profile URL and official social media URLs, if the clinic wants them linked.
- [ ] Meta-approved WhatsApp booking and reminder utility templates, including the exact language, parameter order and recipient confirmation.

Until supplied and reviewed, keep portrait/media/story placeholders intentional and do not publish draft articles.

## Privacy and security

The booking form collects a name, phone number, optional age/gender, selected reason, date/time and consent. The API validates the data and clinic hours on the server. It uses a service-role key only server-side, database RPCs to atomically reserve a slot, and a hashed request fingerprint for a database rate limit. Public users cannot read appointments. Do not send sensitive medical details in the booking form.

This project does not claim legal or regulatory compliance. The privacy notice is an initial explanation and should be reviewed by the clinic before launch.

## Deploy to Vercel

1. Import the repository in Vercel and select Node.js 22.x or newer.
2. Add the environment variables from `.env.example` in the relevant environments.
3. Apply all Supabase migrations in filename order before testing bookings.
4. Configure approved WhatsApp templates and add the corresponding values if notifications are required.
5. Deploy. Verify `/sitemap.xml`, `/robots.txt`, the clinic pages, an unavailable booking slot, and a test appointment before announcing online booking.
6. Configure cron-job.org as described above; Vercel Hobby Cron is intentionally not used. Verify its authenticated manual run in staging before enabling the production job.

## Official launch checklist

### A. Website and domain

- [ ] Set `NEXT_PUBLIC_SITE_URL` to the final production origin in Vercel and redeploy.
- [ ] Connect the clinic's custom domain, verify DNS, and confirm HTTPS works without certificate or redirect errors.
- [ ] Deploy on Vercel Hobby. Vercel Cron is intentionally not used.
- [ ] Check every public route, canonical URL, language switch, image and mobile navigation on the production domain.
- [ ] Confirm `/sitemap.xml` and `/robots.txt` are available and use the final domain.

### B. Local SEO

- [ ] Have the clinic confirm the public name, address, telephone number and opening hours shown on the site and Google Business Profile.
- [ ] Obtain the official Google Maps directions URL and Google Business Profile URL, then enter them in `app/site-data.ts`. The directions control remains disabled until its real URL is supplied.
- [ ] The clinic owner must create/claim and verify the Google Business Profile; this website does not verify or optimize that external profile.
- [ ] Verify the production site in Google Search Console and submit `/sitemap.xml`.
- [ ] Check the live page titles, descriptions, Gujarati/English alternates and structured data after deployment.

### C. Analytics and monitoring

- [ ] Leave analytics unset if not needed. If GA4 is approved, configure `NEXT_PUBLIC_GA_MEASUREMENT_ID` and redeploy.
- [ ] Test both consent choices and confirm GA4 loads only after opt-in; verify only generalized page views and no form or patient data.
- [ ] Review the privacy notice and analytics consent approach with the clinic before activation.
- [ ] Configure `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` only if using Search Console's HTML meta-tag verification method.

### D. Clinic content and brand

- [ ] Provide an approved physiotherapist portrait and publication permission.
- [ ] Provide clinic-approved treatment photographs/videos and permissions for identifiable people.
- [ ] Review and approve each Gujarati and English Knowledge Centre article before setting `reviewed: true`.
- [ ] Provide genuine patient testimonials and informed consent for the exact content.
- [ ] Supply official Google Maps, Business Profile and social media URLs; no placeholder accounts are linked.
- [ ] Confirm clinic qualifications, name, phone, address, hours, privacy notice and pending-appointment wording.

### E. Booking and reminders

- [ ] Configure production Supabase variables and apply every migration in filename order.
- [ ] Verify RLS and database grants prevent public access to patient records; test a pending appointment and ensure submission is never shown as confirmation.
- [ ] Configure Meta WhatsApp Cloud API credentials and approved templates; test booking notifications and reminders using approved test recipients.
- [ ] Set a high-entropy server-side `CRON_SECRET`, configure cron-job.org to call `/api/cron/reminders` hourly with its bearer header, and test in staging before enabling production sends.
- [ ] Monitor booking delivery status, reminder failures and cron-job.org run logs after launch.

### Code verification

- [ ] Run `npm run build`, `npm run typecheck`, `npm run lint`, `npm test`, `npm audit` and `git diff --check`.
- [ ] Check the launch domain at 320px, 360px, 375px, 390px, 414px, 768px, 1024px, 1280px and 1440px for overflow and broken layouts.
- [ ] Test keyboard/focus navigation, reduced motion, Gujarati wrapping, booking validation and reminder authentication.

## Current phase boundaries

No admin dashboard, CRM, payment flow, made-up testimonials, diagnosis or recovery guarantee is included. Real database booking and outbound WhatsApp delivery require the clinic's own Supabase and Meta credentials and cannot be verified without them.
