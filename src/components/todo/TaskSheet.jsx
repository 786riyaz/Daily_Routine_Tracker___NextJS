'use client';
import PickerInput from '@/components/PickerInput';
import { useState } from 'react';
import { CATEGORIES, ICONS, today } from '@/lib/todoConfig';

// Bottom sheet used to add a task and to edit one
export default function TaskSheet({ title, initial, saveLabel, onSave, onClose }) {
  const [form, setForm] = useState(initial);
  const set = (patch) => setForm((f) => ({ ...f, ...patch }));

  function save() {
    if (!form.task.trim()) return;
    onSave({
      ...form,
      task: form.task.trim(),
      due: form.due || (form.dueTime ? today() : ''),
    });
    onClose();
  }

  return (
    <div className="tds-backdrop" onClick={onClose}>
      <div
        className="tds"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.key === 'Escape' && onClose()}
      >
        <h3>{title}</h3>
        <label>
          Task
          <input
            className="td-input"
            placeholder="What needs doing?"
            autoFocus
            value={form.task}
            onChange={(e) => set({ task: e.target.value })}
            onKeyDown={(e) => e.key === 'Enter' && save()}
          />
        </label>
        <label>
          Category
          <select
            className="td-input"
            value={form.category}
            onChange={(e) => set({ category: e.target.value })}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {ICONS[c]} {c}
              </option>
            ))}
          </select>
        </label>
        <div className="tds-row">
          <label>
            Due date
            <PickerInput
              type="date"
              className="td-input"
              value={form.due}
              onChange={(e) =>
                set({ due: e.target.value, dueTime: e.target.value ? form.dueTime : '' })
              }
            />
          </label>
          <label>
            Time
            <PickerInput
              type="time"
              className="td-input"
              value={form.dueTime}
              onChange={(e) => set({ dueTime: e.target.value })}
            />
          </label>
        </div>
        <label className="tds-check">
          <input
            type="checkbox"
            checked={form.important}
            onChange={(e) => set({ important: e.target.checked })}
          />
          Mark as important
        </label>
        <div className="tds-actions">
          <button className="tds-cancel" onClick={onClose}>
            Cancel
          </button>
          <button className="tds-save" onClick={save} disabled={!form.task.trim()}>
            {saveLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
