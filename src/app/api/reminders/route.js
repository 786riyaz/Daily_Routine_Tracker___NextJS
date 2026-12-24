// Sends due task reminders as Web Push. Called every minute (see supabase/reminders.sql).
import { createClient } from '@supabase/supabase-js';
import webpush from 'web-push';
import { updateRow } from '@/lib/cloud';
import { normalizeTask } from '@/lib/due';
import { PUSH_KEY, SENT_KEY, dueReminders, notificationFor, reminderId } from '@/lib/reminders';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const TODOS_KEY = 'personal-tracker-todos';
const KEEP_SENT_MS = 7 * 24 * 60 * 60 * 1000;
export async function GET(request) {
  const url = process.env.VITE_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;
  const secret = process.env.CRON_SECRET;
  if (!url || !serviceKey || !publicKey || !privateKey || !secret)
    return Response.json({ error: 'Push reminders are not configured' }, { status: 503 });
  if (request.headers.get('authorization') !== `Bearer ${secret}`)
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  webpush.setVapidDetails(
    process.env.VAPID_SUBJECT || 'https://habit-tracker-riyaz.vercel.app',
    publicKey,
    privateKey,
  );
  const supabase = createClient(url, serviceKey, { auth: { persistSession: false } });
  const read = async (userId, key) => {
    const { data, error } = await supabase
      .from('user_data')
      .select('value')
      .eq('user_id', userId)
      .eq('key', key)
      .maybeSingle();
    if (error) throw error;
    return data?.value;
  };
  const { data: rows, error } = await supabase
    .from('user_data')
    .select('user_id, value')
    .eq('key', PUSH_KEY);
  if (error) return Response.json({ error: error.message }, { status: 500 });
  const now = new Date();
  let sent = 0;
  let failed = 0;
  for (const { user_id: userId, value: devices } of rows) {
    try {
      if (!devices?.length) continue;
      const todos = ((await read(userId, TODOS_KEY)) || []).map(normalizeTask);
      const already = (await read(userId, SENT_KEY)) || {};
      const delivered = {};
      const expired = new Set();
      for (const device of devices) {
        for (const todo of dueReminders(todos, now, device.timeZone)) {
          const mark = `${device.subscription.endpoint}|${reminderId(todo)}`;
          if (already[mark] || expired.has(device.subscription.endpoint)) continue;
          try {
            await webpush.sendNotification(
              device.subscription,
              JSON.stringify(notificationFor(todo)),
              { TTL: 3600, urgency: 'high' },
            );
            delivered[mark] = now.getTime();
            sent++;
          } catch (e) {
            if (e.statusCode === 404 || e.statusCode === 410)
              expired.add(device.subscription.endpoint);
            else failed++;
          }
        }
      }
      const target = { userId, device: 'push-server' };
      if (Object.keys(delivered).length)
        await updateRow(supabase, { ...target, key: SENT_KEY }, (old) =>
          Object.fromEntries(
            Object.entries({ ...old, ...delivered }).filter(
              ([, at]) => now.getTime() - at < KEEP_SENT_MS,
            ),
          ),
        );
      if (expired.size)
        await updateRow(supabase, { ...target, key: PUSH_KEY }, (old) =>
          (old || []).filter((d) => !expired.has(d.subscription.endpoint)),
        );
    } catch (e) {
      console.error('Reminder run failed for a user:', e.message);
      failed++;
    }
  }
  return Response.json({ sent, failed });
}
