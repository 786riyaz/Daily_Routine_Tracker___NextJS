'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { loadTodos } from '@/lib/store';
import { useRemoteVersion } from '@/lib/useRemoteVersion';
import { dueReminders, notificationFor, reminderId } from '@/lib/reminders';
import { disablePush, enablePush } from '@/lib/push';
const ON_KEY = 'tracker_reminders';
const SHOWN_KEY = 'tracker_reminders_shown';
const storage = {
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {}
  },
};
async function show({ title, options }) {
  const registration = await navigator.serviceWorker?.getRegistration();
  if (registration?.active) return registration.showNotification(title, options);
  return new Notification(title, options); // npm run dev has no service worker
}
export default function Reminders() {
  const version = useRemoteVersion();
  const [on, setOn] = useState(false);
  const todos = useRef([]);
  useEffect(() => {
    setOn(storage.get(ON_KEY) === '1' && window.Notification?.permission === 'granted');
  }, []);
  const check = useCallback(() => {
    let shown = [];
    try {
      shown = JSON.parse(storage.get(SHOWN_KEY)) || [];
    } catch {}
    const fresh = dueReminders(todos.current, new Date()).filter(
      (t) => !shown.includes(reminderId(t)),
    );
    if (!fresh.length) return;
    storage.set(SHOWN_KEY, JSON.stringify([...shown, ...fresh.map(reminderId)].slice(-200)));
    fresh.forEach((t) => show(notificationFor(t)).catch(console.error));
  }, []);
  useEffect(() => {
    if (!on) return;
    let active = true;
    const refresh = async () => {
      try {
        const list = await loadTodos();
        if (!active) return;
        todos.current = list;
      } catch {
        // offline: keep checking the last list
      }
      check();
    };
    refresh();
    enablePush().catch((e) => console.error('Push registration failed:', e.message));
    const timer = setInterval(check, 20000);
    window.addEventListener('tracker:todos', refresh);
    document.addEventListener('visibilitychange', check);
    return () => {
      active = false;
      clearInterval(timer);
      window.removeEventListener('tracker:todos', refresh);
      document.removeEventListener('visibilitychange', check);
    };
  }, [on, version, check]);
  async function toggle() {
    if (on) {
      setOn(false);
      storage.set(ON_KEY, '0');
      await disablePush().catch(() => {});
      return;
    }
    if (!window.Notification) {
      alert(
        'This browser cannot show notifications here. On iPhone or iPad, add the app to your Home Screen (Share → Add to Home Screen) and open it from there.',
      );
      return;
    }
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      alert('Notifications are blocked. Allow them for this site in your browser settings.');
      return;
    }
    storage.set(ON_KEY, '1');
    setOn(true);
    show({
      title: 'Personal Habit Tracker: reminders are on',
      options: { body: 'You will be notified when a task is due.', icon: '/icons/icon-192.png' },
    }).catch(console.error);
  }
  return (
    <button className="btn-small ghost" onClick={toggle} aria-pressed={on}>
      {on ? '🔔' : '🔕'} <span className="wide-only">Reminders </span>
      {on ? 'on' : 'off'}
    </button>
  );
}
