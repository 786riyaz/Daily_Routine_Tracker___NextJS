'use client';
import { useState, useEffect } from 'react';
import { apiFetch } from '@/lib/store';
import { useRemoteVersion } from '@/lib/useRemoteVersion';
import '../styles/todo.css';
const CATEGORIES = ['Learning', 'Notes', 'Doubt', 'Work', 'Personal'];
const ICONS = {
  Tasks: '🏠',
  Important: '☆',
  Planned: '🗓️',
  Learning: '📚',
  Notes: '📄',
  Doubt: '❓',
  Work: '💼',
  Personal: '👤',
};
const SMART = ['Tasks', 'Important', 'Planned'];
const today = () => new Date().toLocaleDateString('en-CA');
function inView(t, view) {
  if (view === 'Tasks') return true;
  if (view === 'Important') return !!t.important;
  if (view === 'Planned') return !!t.due;
  return t.category === view;
}
export default function TodoPage() {
  const version = useRemoteVersion();
  const [todos, setTodos] = useState([]);
  const [view, setView] = useState('Tasks');
  const [search, setSearch] = useState('');
  const [task, setTask] = useState('');
  const [category, setCategory] = useState('Learning');
  const [due, setDue] = useState('');
  const [dueTime, setDueTime] = useState('');
  const [dragId, setDragId] = useState(null);
  const [overKey, setOverKey] = useState(null);
  const [showDone, setShowDone] = useState(true);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    apiFetch('/api/todos')
      .then((r) => r.json())
      .then((data) => {
        setTodos(data);
        setLoading(false);
      });
  }, [version]);
  function select(name) {
    setView(name);
    setSearch('');
    if (CATEGORIES.includes(name)) setCategory(name);
  }
  async function add() {
    if (!task.trim()) return;
    const todo = {
      id: Date.now(),
      task: task.trim(),
      category,
      completed: false,
      createdAt: new Date().toISOString(),
      important: view === 'Important',
      due: due || (dueTime || view === 'Planned' ? today() : ''),
      dueTime,
      note: '',
    };
    setTodos((prev) => [...prev, todo]);
    setTask('');
    setDue('');
    setDueTime('');
    setSearch('');
    await apiFetch('/api/todos', { method: 'POST', body: JSON.stringify(todo) });
  }
  async function change(id, patch) {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
    await apiFetch(`/api/todos/${id}`, { method: 'PATCH', body: JSON.stringify(patch) });
  }
  const endDrag = () => {
    setDragId(null);
    setOverKey(null);
  };
  // drop on a task = reorder, drop on a list = move there
  const dropTarget = (key, onDrop) => ({
    onDragOver: (e) => {
      if (dragId === null) return;
      e.preventDefault();
      setOverKey(key);
    },
    onDrop: (e) => {
      e.preventDefault();
      onDrop();
      endDrag();
    },
  });
  async function reorder(to) {
    const from = dragId;
    if (from === null || from === to) return;
    setTodos((prev) => {
      const next = [...prev];
      const a = next.findIndex((t) => t.id === from);
      const b = next.findIndex((t) => t.id === to);
      next.splice(b, 0, ...next.splice(a, 1));
      return next;
    });
    await apiFetch('/api/todos/reorder', { method: 'POST', body: JSON.stringify({ from, to }) });
  }
  function moveTo(list) {
    const t = todos.find((x) => x.id === dragId);
    if (!t) return;
    if (CATEGORIES.includes(list)) change(t.id, { category: list });
    else if (list === 'Important') change(t.id, { important: true });
    else if (list === 'Planned' && !t.due) change(t.id, { due: today() });
  }
  async function remove(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
    await apiFetch(`/api/todos/${id}`, { method: 'DELETE' });
  }
  if (loading) return <div className="loading-state">Loading...</div>;
  const query = search.trim().toLowerCase();
  const shown = todos.filter((t) =>
    query ? t.task.toLowerCase().includes(query) : inView(t, view),
  );
  const open = shown.filter((t) => !t.completed);
  const done = shown.filter((t) => t.completed);
  const navItem = (name) => {
    const count = todos.filter((t) => !t.completed && inView(t, name)).length;
    return (
      <button
        key={name}
        {...dropTarget(name, () => moveTo(name))}
        className={`td-nav ${!query && view === name ? 'active' : ''} ${overKey === name ? 'over' : ''}`}
        onClick={() => select(name)}
      >
        <span className="td-icon">{ICONS[name]}</span>
        <span className="td-label">{name}</span>
        {count > 0 && <span>{count}</span>}
      </button>
    );
  };
  const row = (t) => (
    <li
      key={t.id}
      className={`td-item ${t.completed ? 'done' : ''} ${overKey === t.id ? 'over' : ''}`}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('text/plain', String(t.id));
        setDragId(t.id);
      }}
      onDragEnd={endDrag}
      {...dropTarget(t.id, () => reorder(t.id))}
    >
      <button
        className="td-check"
        aria-label={t.completed ? 'Mark as not completed' : 'Mark as completed'}
        onClick={() => change(t.id, { completed: !t.completed })}
      >
        {t.completed ? '✓' : ''}
      </button>
      <div className="td-text">
        <div className="td-title">{t.task}</div>
        <div className="td-sub">{t.category}</div>
      </div>
      <input
        type="date"
        className="td-due"
        aria-label="Due date"
        value={t.due || ''}
        onChange={(e) =>
          change(t.id, { due: e.target.value, dueTime: e.target.value ? t.dueTime : '' })
        }
      />
      <input
        type="time"
        className="td-due td-time"
        aria-label="Due time (optional)"
        value={t.dueTime || ''}
        onChange={(e) =>
          change(t.id, { dueTime: e.target.value, due: t.due || (e.target.value ? today() : '') })
        }
      />
      <button className="td-btn td-extra" aria-label="Delete task" onClick={() => remove(t.id)}>
        ✕
      </button>
      <button
        className={`td-btn td-star ${t.important ? 'on' : ''}`}
        aria-label={t.important ? 'Remove importance' : 'Mark as important'}
        onClick={() => change(t.id, { important: !t.important })}
      >
        {t.important ? '★' : '☆'}
      </button>
    </li>
  );
  return (
    <div className="td-layout">
      <aside className="td-panel td-side">
        <input
          className="td-input"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {SMART.map(navItem)}
        <hr />
        {CATEGORIES.map(navItem)}
      </aside>
      <section className="td-panel td-main">
        <h2>{query ? '🔍 Search results' : `${ICONS[view]} ${view}`}</h2>
        <ul className="td-list">{open.map(row)}</ul>
        {shown.length === 0 && (
          <p className="muted">{query ? 'No matching tasks' : 'No tasks yet'}</p>
        )}
        {done.length > 0 && (
          <>
            <button
              className="td-toggle"
              aria-expanded={showDone}
              onClick={() => setShowDone(!showDone)}
            >
              {showDone ? '▾' : '▸'} Completed {done.length}
            </button>
            {showDone && <ul className="td-list">{done.map(row)}</ul>}
          </>
        )}
        <div className="td-add">
          <button className="td-btn" aria-label="Add task" onClick={add}>
            +
          </button>
          <input
            className="td-input"
            placeholder="Add a task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && add()}
          />
          <input
            type="date"
            className="td-input td-auto"
            aria-label="Due date (optional)"
            value={due}
            onChange={(e) => setDue(e.target.value)}
          />
          <input
            type="time"
            className="td-input td-auto"
            aria-label="Due time (optional)"
            value={dueTime}
            onChange={(e) => setDueTime(e.target.value)}
          />
          <select
            className="td-input td-auto"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
      </section>
    </div>
  );
}
