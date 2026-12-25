'use client';
import TaskSheet from '@/components/todo/TaskSheet';
import PickerInput from '@/components/PickerInput';
import { useState, useEffect, useRef } from 'react';
import { apiFetch } from '@/lib/store';
import { useRemoteVersion } from '@/lib/useRemoteVersion';
import { useIsMobile } from '@/lib/useIsMobile';
import { useFillHeight } from '@/lib/useFillHeight';
import { CATEGORIES, ICONS, SMART, inView, today } from '@/lib/todoConfig';
import MobileTodo from '@/components/todo/MobileTodo';
import '../styles/todo.css';

export default function TodoPage() {
  const version = useRemoteVersion();
  const isMobile = useIsMobile();
  const [todos, setTodos] = useState([]);
  const [view, setView] = useState('Tasks');
  const [search, setSearch] = useState('');
  const [task, setTask] = useState('');
  const [category, setCategory] = useState('Learning');
  const [due, setDue] = useState('');
  const [dueTime, setDueTime] = useState('');
  const [dragId, setDragId] = useState(null);
  const [editing, setEditing] = useState(null);
  const [overKey, setOverKey] = useState(null);
  const [showDone, setShowDone] = useState(true);
  const [loading, setLoading] = useState(true);
  const layoutRef = useFillHeight();
  const addedId = useRef(null);

  // the list scrolls on its own, so bring a newly added task into view
  useEffect(() => {
    if (addedId.current === null) return;
    document
      .querySelector(`.td-item[data-id="${addedId.current}"]`)
      ?.scrollIntoView({ block: 'nearest' });
    addedId.current = null;
  }, [todos]);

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

  async function create(fields) {
    const todo = {
      id: Date.now(),
      completed: false,
      createdAt: new Date().toISOString(),
      note: '',
      ...fields,
      task: fields.task.trim(),
      due: fields.due || (fields.dueTime ? today() : ''),
    };
    addedId.current = todo.id;
    setTodos((prev) => [...prev, todo]);
    setSearch('');
    await apiFetch('/api/todos', { method: 'POST', body: JSON.stringify(todo) });
  }

  // the desktop "add a task" bar
  function add() {
    if (!task.trim()) return;
    create({
      task,
      category,
      important: view === 'Important',
      due: due || (view === 'Planned' ? today() : ''),
      dueTime,
    });
    setTask('');
    setDue('');
    setDueTime('');
  }

  async function change(id, patch) {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
    await apiFetch(`/api/todos/${id}`, { method: 'PATCH', body: JSON.stringify(patch) });
  }

  async function reorder(from, to) {
    if (from === null || from === to) return;
    setTodos((prev) => {
      const next = [...prev];
      const a = next.findIndex((t) => t.id === from);
      const b = next.findIndex((t) => t.id === to);
      if (a < 0 || b < 0) return prev;
      next.splice(b, 0, ...next.splice(a, 1));
      return next;
    });
    await apiFetch('/api/todos/reorder', { method: 'POST', body: JSON.stringify({ from, to }) });
  }

  function moveTo(id, list) {
    const t = todos.find((x) => x.id === id);
    if (!t) return;
    if (CATEGORIES.includes(list)) {
      if (t.category !== list) change(id, { category: list });
    } else if (list === 'Important') change(id, { important: true });
    else if (list === 'Planned' && !t.due) change(id, { due: today() });
  }

  async function remove(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
    await apiFetch(`/api/todos/${id}`, { method: 'DELETE' });
  }

  if (loading) return <div className="loading-state">Loading...</div>;

  if (isMobile) {
    return (
      <MobileTodo
        todos={todos}
        view={SMART.includes(view) ? view : 'Tasks'}
        select={select}
        search={search}
        setSearch={setSearch}
        showDone={showDone}
        setShowDone={setShowDone}
        create={create}
        change={change}
        remove={remove}
        reorder={reorder}
        moveTo={moveTo}
      />
    );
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
        {...dropTarget(name, () => moveTo(dragId, name))}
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
      data-id={t.id}
      className={`td-item ${t.completed ? 'done' : ''} ${overKey === t.id ? 'over' : ''}`}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('text/plain', String(t.id));
        setDragId(t.id);
      }}
      onDragEnd={endDrag}
      {...dropTarget(t.id, () => reorder(dragId, t.id))}
    >
      <span className="grip" aria-hidden="true" title="Drag to reorder">
          <svg viewBox="0 0 12 18" width="12" height="18" fill="currentColor">{[3, 9, 15].map((y) => [3, 9].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" />))}</svg>
        </span>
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
      <div className="td-dates">
        <PickerInput
          type="date"
          className="td-due"
          aria-label="Due date"
          value={t.due || ''}
          onChange={(e) =>
            change(t.id, { due: e.target.value, dueTime: e.target.value ? t.dueTime : '' })
          }
        />
        <PickerInput
          type="time"
          className="td-due td-time"
          aria-label="Due time (optional)"
          value={t.dueTime || ''}
          onChange={(e) =>
            change(t.id, { dueTime: e.target.value, due: t.due || (e.target.value ? today() : '') })
          }
        />
      </div>
      <div className="td-actions">
        <button className="td-btn" aria-label="Edit task" title="Edit" onClick={() => setEditing(t)}>
          ✎
        </button>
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
      </div>
    </li>
  );

  return (
    <div className="td-layout" ref={layoutRef}>
      {editing && (
        <TaskSheet
          title="Edit task"
          initial={editing}
          saveLabel="Save"
          onSave={({ task, category, important, due, dueTime }) =>
            change(editing.id, { task, category, important, due, dueTime })
          }
          onClose={() => setEditing(null)}
        />
      )}
      <aside className="td-panel td-side">
        <input
          className="td-input"
          placeholder="Search"
          aria-label="Search tasks"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {SMART.map(navItem)}
        <hr />
        {CATEGORIES.map(navItem)}
      </aside>

      <section className="td-panel td-main">
        <h2>{query ? '🔍 Search results' : `${ICONS[view]} ${view}`}</h2>
        <div className="td-scroll">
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
        </div>

        <div className="td-add">
          <span className="td-add-plus" aria-hidden="true">
            +
          </span>
          <input
            className="td-input td-add-text"
            placeholder="Add a task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && add()}
          />
          <PickerInput
            type="date"
            className="td-input td-add-date"
            aria-label="Due date (optional)"
            value={due}
            onChange={(e) => setDue(e.target.value)}
          />
          <PickerInput
            type="time"
            className="td-input td-add-time"
            aria-label="Due time (optional)"
            value={dueTime}
            onChange={(e) => setDueTime(e.target.value)}
          />
          <select
            className="td-input td-add-category"
            aria-label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <button className="td-add-btn" onClick={add}>
            Add
          </button>
        </div>
      </section>
    </div>
  );
}
