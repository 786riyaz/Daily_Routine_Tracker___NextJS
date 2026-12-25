'use client';
import React, { useEffect, useRef, useState } from 'react';
const RELEASES = 'https://github.com/786riyaz';
const LINK_GROUPS = [
  {
    title: 'Web',
    links: [
      { label: 'Personal Habit Tracker Web', url: 'https://habit-tracker-riyaz.vercel.app/tracker' },
      {
        label: 'Personal Habit Tracker Web - Stand Alone',
        url: 'https://786riyaz.github.io/Personal_Habit_Tracker___ReactJS',
      },
    ],
  },
  {
    title: 'Windows',
    links: [
      {
        label: 'Personal Habit Tracker Windows',
        url: `${RELEASES}/Electron___Projects/releases/tag/Habit_Tracker_2_SupaBase`,
      },
      {
        label: 'Personal Habit Tracker Windows - Stand Alone',
        url: `${RELEASES}/Electron___Projects/releases/tag/Habit_Tracker_1`,
      },
    ],
  },
  {
    title: 'Android',
    links: [
      {
        label: 'Personal Habit Tracker APK',
        url: `${RELEASES}/React_Native___Projects/releases/tag/Habit_Tracker_1_SupaBase`,
      },
      {
        label: 'Personal Habit Tracker APK - Stand Alone',
        url: `${RELEASES}/React_Native___Projects/releases/tag/Habit_Tracker_1`,
      },
    ],
  },
];
export default function HeaderLinks() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);
  return (
    <div className="apps-menu" ref={ref}>
      <button
        type="button"
        className="btn-small ghost apps-toggle"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        📱 Get App<span className="wide-only"> ▾</span>
      </button>
      {open && (
        <div className="apps-panel">
          {LINK_GROUPS.map((group) => (
            <div key={group.title} className="apps-group">
              <div className="apps-group-title">{group.title}</div>
              {group.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                >
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
