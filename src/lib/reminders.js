// Shared by the browser and the /api/reminders route.
export const PUSH_KEY = 'push-subscriptions';
export const SENT_KEY = 'push-sent';
export const CATCH_UP_MS = 60 * 60 * 1000; // a missed reminder is still shown for 1 hour
const REMIND_AT = '09:00'; // used when a task has a date but no time (same as lib/due.js)
export const reminderId = (t) => `${t.id}|${t.due}|${t.dueTime || ''}`;
// "YYYY-MM-DDTHH:mm" wall-clock time of `date` in a time zone (default: this device)
export function wallClock(date, timeZone) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(date)
      .map((x) => [x.type, x.value]),
  );
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}
// Open tasks whose reminder time has arrived within the catch-up window
export function dueReminders(todos, now, timeZone) {
  const current = Date.parse(`${wallClock(now, timeZone)}Z`);
  return todos.filter((t) => {
    if (t.completed || !t.due) return false;
    const late = current - Date.parse(`${t.due}T${t.dueTime || REMIND_AT}Z`);
    return late >= 0 && late < CATCH_UP_MS;
  });
}
export function notificationFor(t) {
  return {
    title: '⏰ Task reminder',
    options: {
      body: `${t.task} (${t.category})`,
      tag: reminderId(t), // the same reminder from the page and from push replaces, not repeats
      icon: '/icons/icon-192.png',
      badge: '/icons/icon-192.png',
      data: { url: '/todo' },
    },
  };
}
