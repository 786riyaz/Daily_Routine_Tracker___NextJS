'use client';
import { useEffect, useState } from 'react';
import { dueLabel, isOverdue } from '@/lib/due';
import { useIsMobile } from '@/lib/useIsMobile';
import { CATEGORIES, COLORS, ICONS, SMART, inView, today } from '@/lib/todoConfig';
import TaskSheet from './TaskSheet';
import { useHoldDrag } from './useHoldDrag';

const FIELDS = ['task', 'category', 'due', 'dueTime', 'important'];

export default function MobileTodo(props) {
  const { todos, view, select, search, setSearch, showDone, setShowDone } = props;
  const { create, change, remove, reorder, moveTo } = props;
  const [sheet, setSheet] = useState(null); // 'new', a task being edited, or null
  const [mouseDrag, setMouseDrag] = useState(null);
  const hasMouse = useIsMobile('(pointer: fine)'); // narrow desktop window
  const [, setTick] = useState(0);

  // refresh the overdue marks as time passes
  useEffect(() => {
    const timer = setInterval(() => setTick((n) => n + 1), 30000);
    return () => clearInterval(timer);
  }, []);

  function drop(id, over) {
    if (over.task === id) return;
    moveTo(id, over.group);
    if (over.task !== null) reorder(id, over.task);
  }
  const { root, drag } = useHoldDrag(drop);
  const dragging = drag.id ?? mouseDrag;

  const query = search.trim().toLowerCase();
  const shown = todos.filter((t) =>
    query ? t.task.toLowerCase().includes(query) : inView(t, view),
  );
  const visible = shown.filter((t) => showDone || !t.completed);
  const doneTotal = todos.filter((t) => t.completed).length;
  const shownDone = shown.filter((t) => t.completed).length;
  const overdueTotal = todos.filter(isOverdue).length;

  // tasks saved with a category this page does not know still get a group
  const names = [...new Set([...CATEGORIES, ...todos.map((t) => t.category)])];
  const groups = names.filter((c) => visible.some((t) => t.category === c));
  // while dragging, offer the empty categories too (after the others, so nothing jumps)
  if (dragging !== null) groups.push(...CATEGORIES.filter((c) => !groups.includes(c)));

  const mouseDrop = (over) =>
    hasMouse && {
      onDragOver: (e) => mouseDrag !== null && e.preventDefault(),
      onDrop: (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (mouseDrag !== null) drop(mouseDrag, over);
        setMouseDrag(null);
      },
    };

  const card = (t) => {
    const overdue = isOverdue(t);
    const state = overdue ? 'late' : t.due === today() ? 'today' : '';
    return (
      <li
        key={t.id}
        data-task={t.id}
        className={[
          'tdm-task',
          t.completed && 'done',
          overdue && 'late',
          dragging === t.id && 'dragging',
          drag.over?.task === t.id && drag.id !== t.id && 'over',
        ]
          .filter(Boolean)
          .join(' ')}
        draggable={hasMouse}
        onDragStart={(e) => {
          e.dataTransfer.setData('text/plain', String(t.id));
          setMouseDrag(t.id);
        }}
        onDragEnd={() => setMouseDrag(null)}
        {...mouseDrop({ task: t.id, group: t.category })}
      >
        <span className="grip" aria-hidden="true" title="Drag to reorder">
          <svg viewBox="0 0 12 18" width="12" height="18" fill="currentColor">{[3, 9, 15].map((y) => [3, 9].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" />))}</svg>
        </span>
        <button
          className="tdm-check"
          aria-label={t.completed ? 'Mark as not completed' : 'Mark as completed'}
          onClick={() => change(t.id, { completed: !t.completed })}
        >
          {t.completed ? '✓' : ''}
        </button>
        <div className="tdm-body">
          <div className="tdm-title">{t.task}</div>
          <div className="tdm-meta">
            {t.due && (
              <span className={`tdm-due ${t.completed ? '' : state}`}>
                {overdue ? '🔴 Overdue · ' : '📅 '}
                {dueLabel(t)}
              </span>
            )}
            <button
              className={`tdm-star ${t.important ? 'on' : ''}`}
              aria-label={t.important ? 'Remove importance' : 'Mark as important'}
              onClick={() => change(t.id, { important: !t.important })}
            >
              {t.important ? '★' : '☆'}
            </button>
          </div>
        </div>
        <div className="tdm-actions">
          <button className="tdm-edit" aria-label="Edit task" onClick={() => setSheet(t)}>
            ✎
          </button>
          <button className="tdm-delete" aria-label="Delete task" onClick={() => remove(t.id)}>
            ✕
          </button>
        </div>
      </li>
    );
  };

  const group = (name) => {
    const all = todos.filter((t) => t.category === name);
    const done = all.filter((t) => t.completed).length;
    const late = all.filter(isOverdue).length;
    const list = visible.filter((t) => t.category === name);
    return (
      <section
        key={name}
        data-group={name}
        className={`tdm-group ${drag.over?.group === name ? 'over' : ''}`}
        style={{ '--cat': COLORS[name] || 'var(--accent)' }}
        {...mouseDrop({ task: null, group: name })}
      >
        <header>
          <h3>
            <span className="tdm-dot" />
            {ICONS[name]} {name}
          </h3>
          {late > 0 && <span className="tdm-late-count">🔴 {late}</span>}
          <span className="tdm-ratio">
            {done}/{all.length}
          </span>
          <span className="tdm-count">{all.length - done}</span>
        </header>
        <div className="tdm-progress">
          <div style={{ width: `${all.length ? (done / all.length) * 100 : 0}%` }} />
        </div>
        <ul>
          {list.filter((t) => !t.completed).map(card)}
          {list.filter((t) => t.completed).map(card)}
        </ul>
      </section>
    );
  };

  const blank = {
    task: '',
    category: 'Learning',
    due: view === 'Planned' ? today() : '',
    dueTime: '',
    important: view === 'Important',
  };
  const editing = sheet && sheet !== 'new' ? sheet : null;
  const initial = editing
    ? Object.fromEntries(FIELDS.map((f) => [f, editing[f] ?? (f === 'important' ? false : '')]))
    : blank;

  // save only what was edited, so changes from another device are not overwritten
  function save(form) {
    if (!editing) return create(form);
    const patch = Object.fromEntries(
      FIELDS.filter((f) => form[f] !== initial[f]).map((f) => [f, form[f]]),
    );
    if (Object.keys(patch).length) change(editing.id, patch);
  }

  return (
    <div className="tdm" ref={root}>
      <div className="tdm-summary">
        <div>
          <h2>📝 My ToDo List</h2>
          <p>
            {doneTotal} of {todos.length} complete
            {overdueTotal > 0 && ` · 🔴 ${overdueTotal} overdue`}
          </p>
        </div>
        <div className="tdm-stats">
          <span aria-label={`${todos.length} tasks`}>{todos.length}</span>
          <span className="ok" aria-label={`${doneTotal} completed`}>
            ✓{doneTotal}
          </span>
          {overdueTotal > 0 && (
            <span className="late" aria-label={`${overdueTotal} overdue`}>
              🔴{overdueTotal}
            </span>
          )}
        </div>
      </div>

      <div className="tdm-search">
        <span aria-hidden="true">🔍</span>
        <input
          type="search"
          enterKeyHint="search"
          placeholder="Search tasks"
          aria-label="Search tasks"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
        />
        {search && (
          <button aria-label="Clear search" onClick={() => setSearch('')}>
            ✕
          </button>
        )}
      </div>

      <div className="tdm-filters">
        {SMART.map((name) => (
          <button
            key={name}
            className={!query && view === name ? 'active' : ''}
            aria-pressed={!query && view === name}
            onClick={() => select(name)}
          >
            {ICONS[name]} {name === 'Tasks' ? 'All' : name}
          </button>
        ))}
      </div>

      <button className="tdm-add" onClick={() => setSheet('new')}>
        <span aria-hidden="true">＋</span> Add New Task
      </button>

      {query ? (
        <p className="tdm-hint" role="status">
          {shown.length} {shown.length === 1 ? 'result' : 'results'} for “{search.trim()}”
        </p>
      ) : (
        <p className="tdm-hint">Hold a task, then drag to reorder or move it</p>
      )}

      {groups.map(group)}

      {shown.length === 0 && (
        <p className="tdm-hint">{query ? 'No matching tasks' : 'No tasks yet'}</p>
      )}
      {shownDone > 0 && (
        <button
          className="tdm-toggle"
          aria-pressed={!showDone}
          onClick={() => setShowDone(!showDone)}
        >
          {showDone ? 'Hide' : 'Show'} completed ({shownDone})
        </button>
      )}

      {sheet && (
        <TaskSheet
          title={editing ? 'Edit task' : 'New task'}
          saveLabel={editing ? 'Save' : 'Add task'}
          initial={initial}
          onSave={save}
          onClose={() => setSheet(null)}
        />
      )}
    </div>
  );
}
