'use client';
import { useEffect, useRef, useState } from 'react';

const HOLD_MS = 350;
const SLOP = 10; // finger movement that means "scrolling", not "holding"
const EDGE = 80; // auto-scroll zone at the top and bottom of the screen

// Touch: hold a task, then drag it. Elements marked data-task / data-group are drop targets.
export function useHoldDrag(onDrop) {
  const [drag, setDrag] = useState({ id: null, over: null });
  const drop = useRef(onDrop);
  drop.current = onDrop;
  const state = useRef({ id: null, active: false, over: null, x: 0, y: 0, timer: 0, scroll: 0 });
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    const s = state.current;
    if (!el) return;

    const reset = () => {
      clearTimeout(s.timer);
      clearInterval(s.scroll);
      s.id = null;
      s.active = false;
      s.over = null;
      setDrag({ id: null, over: null });
    };

    const track = () => {
      const hit = document.elementFromPoint(s.x, s.y);
      const task = hit?.closest('[data-task]');
      const group = hit?.closest('[data-group]');
      const over = group
        ? { task: task ? Number(task.dataset.task) : null, group: group.dataset.group }
        : null;
      s.over = over;
      setDrag({ id: s.id, over });
    };

    const start = (e) => {
      const card = e.target.closest('[data-task]');
      // a hold may start on a button too; a plain tap on it still works
      if (!card || e.touches.length > 1) return;
      const { clientX, clientY } = e.touches[0];
      Object.assign(s, { id: Number(card.dataset.task), x: clientX, y: clientY });
      const lift = () => {
        s.active = true;
        navigator.vibrate?.(30);
        setDrag({ id: s.id, over: null });
        s.scroll = setInterval(() => {
          const step = s.y < EDGE ? -12 : s.y > window.innerHeight - EDGE ? 12 : 0;
          if (step) {
            window.scrollBy(0, step);
            track();
          }
        }, 16);
      };
      // the grip drags at once; anywhere else needs a hold
      if (e.target.closest('.grip')) lift();
      else s.timer = setTimeout(lift, HOLD_MS);
    };

    const move = (e) => {
      if (s.id === null) return;
      const { clientX, clientY } = e.touches[0];
      if (!s.active) {
        if (Math.hypot(clientX - s.x, clientY - s.y) > SLOP) reset();
        return;
      }
      e.preventDefault(); // keep the page still while dragging
      s.x = clientX;
      s.y = clientY;
      track();
    };

    const end = (e) => {
      if (s.active) {
        e.preventDefault(); // no click after a drag
        if (s.over) drop.current(s.id, s.over);
      }
      reset();
    };

    const noMenu = (e) => s.id !== null && e.preventDefault();

    el.addEventListener('touchstart', start, { passive: true });
    el.addEventListener('touchmove', move, { passive: false });
    el.addEventListener('touchend', end);
    el.addEventListener('touchcancel', reset);
    el.addEventListener('contextmenu', noMenu);
    return () => {
      reset();
      el.removeEventListener('touchstart', start);
      el.removeEventListener('touchmove', move);
      el.removeEventListener('touchend', end);
      el.removeEventListener('touchcancel', reset);
      el.removeEventListener('contextmenu', noMenu);
    };
  }, []);

  return { root, drag };
}
