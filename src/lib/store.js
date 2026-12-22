'use client';
// Data layer: one row per (user_id, key) in public.user_data.
// apiFetch() answers the same paths and shapes as the old /api routes.
import { getSupabase } from './supabase';
import { DEFAULT_DAILY_NAMES, DEFAULT_WEEKLY_ITEMS } from './activityConfig';

const KEYS = {
  activities: 'activities',
  meta: 'activity_meta',
  history: 'activity_history',
  todos: 'personal-tracker-todos',
};

export function getDeviceId() {
  try {
    let id = localStorage.getItem('tracker_device_id');
    if (!id) {
      id = `web-${Math.random().toString(36).slice(2, 10)}`;
      localStorage.setItem('tracker_device_id', id);
    }
    return id;
  } catch {
    return 'web';
  }
}

async function userId() {
  const { data, error } = await getSupabase().auth.getSession();
  if (error) throw error;
  if (!data.session) throw new Error('You are signed out. Sign in again.');
  return data.session.user.id;
}

async function read(key) {
  const uid = await userId();
  const { data, error } = await getSupabase()
    .from('user_data')
    .select('value')
    .eq('user_id', uid)
    .eq('key', key)
    .maybeSingle();
  if (error) throw error;
  return data ? data.value : null;
}

// A single upsert statement: either every row is saved or none is.
async function write(entries) {
  const uid = await userId();
  const now = new Date().toISOString();
  const rows = entries.map(([key, value]) => ({
    user_id: uid,
    key,
    value,
    device: getDeviceId(),
    updated_at: now,
  }));
  const { error } = await getSupabase().from('user_data').upsert(rows, { onConflict: 'user_id,key' });
  if (error) throw error;
}

// Writes run one at a time, so quick clicks can't overwrite each other.
let queue = Promise.resolve();
function enqueue(task) {
  const run = queue.then(task);
  queue = run.catch(() => {});
  return run;
}

function cleanActivities(acts) {
  const daily = [...new Set((acts?.daily || []).filter(Boolean))];
  const seen = new Set();
  const weekly = [];
  (acts?.weekly || []).forEach((w) => {
    if (!w?.name || seen.has(w.name)) return;
    seen.add(w.name);
    weekly.push({ ...w, days: w.days || [] });
  });
  return { daily, weekly };
}

function cleanMeta(meta) {
  return Object.fromEntries(
    Object.entries(meta || {}).map(([name, v]) => [
      name,
      { category: v?.category || 'Other / Custom', time: v?.time || '' },
    ]),
  );
}

function cleanHistory(history) {
  return Object.fromEntries(
    Object.entries(history || {}).map(([date, e]) => [
      date,
      { ...e, daily: { ...(e?.daily || {}) }, weekly: { ...(e?.weekly || {}) } },
    ]),
  );
}

const asList = (v) => (Array.isArray(v) ? v : []);

async function getActivities() {
  const acts = cleanActivities(await read(KEYS.activities));
  if (acts.daily.length || acts.weekly.length) return acts;
  const defaults = cleanActivities({ daily: DEFAULT_DAILY_NAMES, weekly: DEFAULT_WEEKLY_ITEMS });
  await enqueue(() => write([[KEYS.activities, defaults]]));
  return defaults;
}

async function getTodos() {
  return asList(await read(KEYS.todos))
    .map((t) => ({ ...t, completed: !!t.completed }))
    .sort((a, b) => a.id - b.id);
}

function updateTodos(change) {
  return enqueue(async () => write([[KEYS.todos, change(asList(await read(KEYS.todos)))]]));
}

async function handle(path, method, body) {
  if (path === '/api/activities') {
    if (method === 'GET') return getActivities();
    await enqueue(() => write([[KEYS.activities, cleanActivities(body)]]));
  } else if (path === '/api/activities/meta') {
    if (method === 'GET') return cleanMeta(await read(KEYS.meta));
    await enqueue(() => write([[KEYS.meta, cleanMeta(body)]]));
  } else if (path === '/api/history') {
    if (method === 'GET') return cleanHistory(await read(KEYS.history));
    const { date, type, name, value } = body;
    await enqueue(async () => {
      const history = (await read(KEYS.history)) || {};
      const day = { daily: {}, weekly: {}, ...history[date] };
      day[type] = { ...day[type], [name]: !!value };
      await write([[KEYS.history, { ...history, [date]: day }]]);
    });
  } else if (path === '/api/todos') {
    if (method === 'GET') return getTodos();
    await updateTodos((list) => [...list, body]);
  } else if (path.startsWith('/api/todos/')) {
    const id = Number(path.split('/').pop());
    await updateTodos((list) =>
      method === 'DELETE'
        ? list.filter((t) => Number(t.id) !== id)
        : list.map((t) => (Number(t.id) === id ? { ...t, ...body } : t)),
    );
  } else if (path === '/api/backup') {
    if (method === 'GET') {
      return {
        activities: cleanActivities(await read(KEYS.activities)),
        customMeta: cleanMeta(await read(KEYS.meta)),
        history: cleanHistory(await read(KEYS.history)),
        exportedAt: new Date().toISOString(),
      };
    }
    if (!body?.activities || !body?.history) throw new Error('Invalid backup file');
    await enqueue(() =>
      write([
        [KEYS.activities, cleanActivities(body.activities)],
        [KEYS.meta, cleanMeta(body.customMeta)],
        [KEYS.history, cleanHistory(body.history)],
      ]),
    );
  } else {
    throw new Error(`Unknown path ${path}`);
  }
  return { ok: true };
}

export async function apiFetch(path, options = {}) {
  const method = options.method || 'GET';
  try {
    const result = await handle(path, method, options.body ? JSON.parse(options.body) : undefined);
    return { ok: true, json: async () => result };
  } catch (e) {
    const action = method === 'GET' ? 'load' : 'save';
    alert(`Could not ${action} your data: ${e.message}\nCheck your connection and reload the page.`);
    throw e;
  }
}
