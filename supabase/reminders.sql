-- Optional: notifications while the app is closed.
-- Run in the Supabase SQL editor after deploying with the variables listed in .env.example.
-- Replace YOUR_CRON_SECRET with the same value as CRON_SECRET (and the URL if your domain differs).

create extension if not exists pg_cron;
create extension if not exists pg_net;

grant select, insert, update on public.user_data to service_role;

select cron.schedule(
  'habit-tracker-reminders',
  '* * * * *',
  $$
  select net.http_get(
    url := 'https://habit-tracker-riyaz.vercel.app/api/reminders',
    headers := jsonb_build_object('Authorization', 'Bearer YOUR_CRON_SECRET')
  );
  $$
);

-- To stop: select cron.unschedule('habit-tracker-reminders');
