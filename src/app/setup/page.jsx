'use client';
import PickerInput from '@/components/PickerInput';
import { apiFetch } from '@/lib/store';
import { useRemoteVersion } from '@/lib/useRemoteVersion';
import { useState, useEffect } from 'react';
import CategoryPill from '@/components/CategoryPill';
import '../styles/setup.css';
import { CATEGORY_ORDER, CATEGORY_META, getDailyMeta, getWeeklyMeta } from '@/lib/activityConfig';
const DAYS_OF_WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export default function SetupPage() {
  const version = useRemoteVersion();
  const [activities, setActivities] = useState({ daily: [], weekly: [] });
  const [customMeta, setCustomMeta] = useState({});
  const [loading, setLoading] = useState(true);
  // Daily add form
  const [dailyInput, setDailyInput] = useState('');
  const [dailyCat, setDailyCat] = useState('Other / Custom');
  const [dailyTime, setDailyTime] = useState('');
  // Weekly add form
  const [weeklyInput, setWeeklyInput] = useState('');
  const [weeklyCat, setWeeklyCat] = useState('Other / Custom');
  const [weeklyDays, setWeeklyDays] = useState([]);
  // Inline edit: { type, from, name, category, time }
  const [edit, setEdit] = useState(null);
  const [editError, setEditError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([
      apiFetch('/api/activities').then((r) => r.json()),
      apiFetch('/api/activities/meta').then((r) => r.json()),
    ]).then(([acts, meta]) => {
      setActivities(acts);
      setCustomMeta(meta);
      setLoading(false);
    });
  }, [version]);
  async function saveActivities(newActs) {
    setActivities(newActs);
    await apiFetch('/api/activities', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newActs),
    });
  }
  async function saveMeta(newMeta) {
    setCustomMeta(newMeta);
    await apiFetch('/api/activities/meta', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newMeta),
    });
  }
  function addDaily() {
    const name = dailyInput.trim();
    if (!name || activities.daily.includes(name)) return;
    const newActs = { ...activities, daily: [...activities.daily, name] };
    const newMeta = { ...customMeta, [name]: { category: dailyCat, time: dailyTime } };
    saveActivities(newActs);
    saveMeta(newMeta);
    setDailyInput('');
    setDailyCat('Other / Custom');
    setDailyTime('');
  }
  function addWeekly() {
    const name = weeklyInput.trim();
    if (!name || activities.weekly.find((w) => w.name === name)) return;
    const newActs = { ...activities, weekly: [...activities.weekly, { name, days: weeklyDays }] };
    const newMeta = { ...customMeta, [name]: { category: weeklyCat, time: '' } };
    saveActivities(newActs);
    saveMeta(newMeta);
    setWeeklyInput('');
    setWeeklyCat('Other / Custom');
    setWeeklyDays([]);
  }
  function removeActivity(type, name) {
    if (!confirm(`Remove "${name}"?`)) return;
    const newActs =
      type === 'daily'
        ? { ...activities, daily: activities.daily.filter((n) => n !== name) }
        : { ...activities, weekly: activities.weekly.filter((w) => w.name !== name) };
    saveActivities(newActs);
  }
  function openEdit(name, type) {
    const meta =
      type === 'daily' ? getDailyMeta(name, customMeta) : getWeeklyMeta(name, customMeta);
    setEditError('');
    setEdit({ type, from: name, name, category: meta.category, time: meta.time || '' });
  }

  async function saveEdit() {
    if (saving) return;
    const to = edit.name.trim();
    if (!to) return setEditError('Enter a name.');
    const taken = [...activities.daily, ...activities.weekly.map((w) => w.name)];
    if (to !== edit.from && taken.includes(to)) return setEditError(`"${to}" already exists.`);
    setSaving(true);
    try {
      // show the new name straight away; the save continues in the background
      const { from, category, time } = edit;
      setActivities((a) => ({
        daily: a.daily.map((n) => (n === from ? to : n)),
        weekly: a.weekly.map((w) => (w.name === from ? { ...w, name: to } : w)),
      }));
      setCustomMeta((m) => ({ ...m, [to]: { category, time } }));
      setEdit(null);
      const res = await apiFetch('/api/activities/rename', {
        method: 'POST',
        body: JSON.stringify({ ...edit, to }),
      });
      const saved = await res.json();
      setActivities(saved.activities);
      setCustomMeta(saved.meta);
      setEdit(null);
    } catch {
      // apiFetch already showed the reason; keep the editor open to retry
    } finally {
      setSaving(false);
    }
  }

  const isEditing = (type, name) => edit?.type === type && edit.from === name;

  const editor = () => (
    <div
      className="setup-edit"
      onKeyDown={(e) => {
        if (e.key === 'Escape') setEdit(null);
        if (e.key === 'Enter' && e.target.tagName === 'INPUT') saveEdit();
      }}
    >
      <input
        className="input"
        aria-label="Activity name"
        value={edit.name}
        autoFocus
        onChange={(e) => {
          setEditError('');
          setEdit({ ...edit, name: e.target.value });
        }}
      />
      <div className="setup-edit-meta">
        <select
          className="input"
          aria-label="Category"
          value={edit.category}
          onChange={(e) => setEdit({ ...edit, category: e.target.value })}
        >
          {CATEGORY_ORDER.map((c) => (
            <option key={c} value={c}>
              {CATEGORY_META[c]?.icon} {c}
            </option>
          ))}
        </select>
        {edit.type === 'daily' && (
          <PickerInput
            type="time"
            className="input"
            aria-label="Time"
            value={edit.time}
            onChange={(e) => setEdit({ ...edit, time: e.target.value })}
          />
        )}
      </div>
      {editError && <p className="setup-edit-error">{editError}</p>}
      <div className="setup-edit-actions">
        <button className="btn-small" onClick={saveEdit} disabled={saving}>
          {saving ? 'Saving…' : 'Save'}
        </button>
        <button className="btn-small ghost" onClick={() => setEdit(null)} disabled={saving}>
          Cancel
        </button>
      </div>
    </div>
  );

  function toggleDay(day) {
    setWeeklyDays((d) => (d.includes(day) ? d.filter((x) => x !== day) : [...d, day]));
  }
  const sortedDaily = [...activities.daily].sort((a, b) => {
    const ma = getDailyMeta(a, customMeta);
    const mb = getDailyMeta(b, customMeta);
    return (ma.sortKey || '99:99').localeCompare(mb.sortKey || '99:99');
  });
  if (loading) return <div className="loading-state">Loading...</div>;
  return (
    <div className="layout">
      <div className="card">
        <h2>Setup Activities</h2>
        {/* DAILY SECTION */}
        <h3>Daily Activities</h3>
        <div className="form-row">
          <input
            className="input"
            placeholder="Add new daily activity..."
            value={dailyInput}
            onChange={(e) => setDailyInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addDaily()}
          />
          <button className="btn-small" style={{ flexShrink: 0 }} onClick={addDaily}>
            Add
          </button>
        </div>
        <div
          className="form-row setup-meta-row"
          style={{ flexWrap: 'wrap', gap: 8, marginBottom: 16 }}
        >
          <select
            className="input"
            style={{ width: 'auto', flex: 1 }}
            value={dailyCat}
            onChange={(e) => setDailyCat(e.target.value)}
          >
            {CATEGORY_ORDER.map((c) => (
              <option key={c} value={c}>
                {CATEGORY_META[c]?.icon} {c}
              </option>
            ))}
          </select>
          <PickerInput
            type="time"
            className="input setup-time-input"
            style={{ width: 140, flex: '0 0 140px' }}
            value={dailyTime}
            onChange={(e) => setDailyTime(e.target.value)}
          />
        </div>
        <ul className="list">
          {sortedDaily.map((name) => {
            const meta = getDailyMeta(name, customMeta);
            return (
              <li key={name} style={{ padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                {isEditing('daily', name) ? (
                  editor()
                ) : (
                  <div className="item-row" style={{ border: 'none', padding: 0 }}>
                    <div
                      className="setup-item-inner"
                      style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}
                    >
                      <span
                        className="setup-item-meta"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 6,
                          flexWrap: 'wrap',
                          flex: 1,
                        }}
                      >
                        <span style={{ fontSize: '0.9rem', color: 'var(--text)' }}>{name}</span>
                        <CategoryPill category={meta.category} />
                        <span className="setup-time">
                          {meta.timeLabel && (
                            <span className="time-pill tiny">{meta.timeLabel}</span>
                          )}
                        </span>
                      </span>
                      <div
                        className="setup-item-actions"
                        style={{ display: 'flex', gap: 6, flexShrink: 0 }}
                      >
                        <button
                          className="icon-btn btn-small"
                          style={{ width: 30, height: 30, fontSize: '0.85rem' }}
                          onClick={() => openEdit(name, 'daily')}
                        >
                          ✎
                        </button>
                        <button
                          className="icon-btn danger btn-small"
                          style={{ width: 30, height: 30, fontSize: '0.85rem' }}
                          onClick={() => removeActivity('daily', name)}
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        {/* WEEKLY SECTION */}
        <h3 style={{ marginTop: 24 }}>Weekly Activities</h3>
        <div className="form-row">
          <input
            className="input"
            placeholder="Add new weekly activity..."
            value={weeklyInput}
            onChange={(e) => setWeeklyInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addWeekly()}
          />
          <button className="btn-small" style={{ flexShrink: 0 }} onClick={addWeekly}>
            Add
          </button>
        </div>
        <div
          className="form-row setup-meta-row"
          style={{ flexWrap: 'wrap', gap: 8, marginBottom: 8 }}
        >
          <select
            className="input"
            style={{ width: 'auto', flex: 1 }}
            value={weeklyCat}
            onChange={(e) => setWeeklyCat(e.target.value)}
          >
            {CATEGORY_ORDER.map((c) => (
              <option key={c} value={c}>
                {CATEGORY_META[c]?.icon} {c}
              </option>
            ))}
          </select>
        </div>
        <div className="days-grid" style={{ marginBottom: 16 }}>
          {DAYS_OF_WEEK.map((d) => (
            <button
              key={d}
              className={`day-btn ${weeklyDays.includes(d) ? 'active' : ''}`}
              onClick={() => toggleDay(d)}
            >
              {d}
            </button>
          ))}
        </div>
        <ul className="list">
          {activities.weekly.map((w) => {
            const meta = getWeeklyMeta(w.name, customMeta);
            return (
              <li
                key={w.name}
                style={{ padding: '8px 0', borderBottom: '1px solid var(--border)' }}
              >
                {isEditing('weekly', w.name) ? (
                  editor()
                ) : (
                  <div className="item-row" style={{ border: 'none', padding: 0 }}>
                    <div
                      className="setup-item-inner"
                      style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}
                    >
                      <span
                        className="setup-item-meta"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 6,
                          flex: 1,
                          flexWrap: 'wrap',
                        }}
                      >
                        <span style={{ fontSize: '0.9rem', color: 'var(--text)' }}>{w.name}</span>
                        <CategoryPill category={meta.category} />
                        {(w.days || []).map((d) => (
                          <span key={d} className="pill tiny">
                            {d}
                          </span>
                        ))}
                      </span>
                      <div
                        className="setup-item-actions"
                        style={{ display: 'flex', gap: 6, flexShrink: 0 }}
                      >
                        <button
                          className="icon-btn btn-small"
                          style={{ width: 30, height: 30, fontSize: '0.85rem' }}
                          onClick={() => openEdit(w.name, 'weekly')}
                        >
                          ✎
                        </button>
                        <button
                          className="icon-btn danger btn-small"
                          style={{ width: 30, height: 30, fontSize: '0.85rem' }}
                          onClick={() => removeActivity('weekly', w.name)}
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
