// Sends due task reminders as Web Push. Called every minute (see supabase/reminders.sql).
import { createClient } from '@supabase/supabase-js';
import webpush from 'web-push';
import { updateRow } from '@/lib/cloud';
import { normalizeTask } from '@/lib/due';
import { EXPO_KEY, PUSH_KEY, SENT_KEY, dueReminders, notificationFor, reminderId } from '@/lib/reminders';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const TODOS_KEY = 'personal-tracker-todos';
const KEEP_SENT_MS = 7 * 24 * 60 * 60 * 1000;
// The mobile app is reached through Expo's push service
async function sendExpo(to, { title, options }) {
  const res = await fetch('https://exp.host/--/api/v2/push/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ to, title, body: options.body, sound: 'default', priority: 'high', channelId: 'reminders', ttl: 3600 }),
  });
  const { data, errors } = await res.json();
  if (data?.status === 'ok') return;
  const error = new Error(data?.message || errors?.[0]?.message || 'Expo push failed');
  if (data?.details?.error === 'DeviceNotRegistered') error.statusCode = 410;
  throw error;
}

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
    .select('user_id')
    .in('key', [PUSH_KEY, EXPO_KEY]);
  if (error) return Response.json({ error: error.message }, { status: 500 });

  const now = new Date();
  let sent = 0;
  let failed = 0;
  for (const userId of new Set(rows.map((r) => r.user_id))) {
    try {
      const browsers = (await read(userId, PUSH_KEY)) || [];
      const phones = (await read(userId, EXPO_KEY)) || [];
      const devices = [
        ...browsers.map((d) => ({
          id: d.subscription.endpoint,
          timeZone: d.timeZone,
          send: (n) =>
            webpush.sendNotification(d.subscription, JSON.stringify(n), { TTL: 3600, urgency: 'high' }),
        })),
        ...phones.map((d) => ({
          id: d.token,
          timeZone: d.timeZone,
          send: (n) => sendExpo(d.token, n),
        })),
      ];
      if (!devices.length) continue;
      const todos = ((await read(userId, TODOS_KEY)) || []).map(normalizeTask);
      const already = (await read(userId, SENT_KEY)) || {};
      const delivered = {};
      const expired = new Set();
      for (const device of devices) {
        for (const todo of dueReminders(todos, now, device.timeZone)) {
          const mark = `${device.id}|${reminderId(todo)}`;
          if (already[mark] || expired.has(device.id)) continue;
          try {
            await device.send(notificationFor(todo));
            delivered[mark] = now.getTime();
            sent++;
          } catch (e) {
            if (e.statusCode === 404 || e.statusCode === 410) expired.add(device.id);
            else {
              console.error('Push failed:', e.message);
              failed++;
            }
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
      if (browsers.some((d) => expired.has(d.subscription.endpoint)))
        await updateRow(supabase, { ...target, key: PUSH_KEY }, (old) =>
          (old || []).filter((d) => !expired.has(d.subscription.endpoint)),
        );
      if (phones.some((d) => expired.has(d.token)))
        await updateRow(supabase, { ...target, key: EXPO_KEY }, (old) =>
          (old || []).filter((d) => !expired.has(d.token)),
        );
    } catch (e) {
      console.error('Reminder run failed for a user:', e.message);
      failed++;
    }
  }
  return Response.json({ sent, failed });
}
