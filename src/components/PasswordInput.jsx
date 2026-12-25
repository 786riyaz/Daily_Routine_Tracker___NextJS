'use client';
import { useState } from 'react';

export default function PasswordInput(props) {
  const [show, setShow] = useState(false);
  const label = show ? 'Hide password' : 'Show password';
  return (
    <span className="password-field">
      <input {...props} type={show ? 'text' : 'password'} autoCapitalize="none" spellCheck={false} />
      <button type="button" onClick={() => setShow(!show)} aria-label={label} title={label} aria-pressed={show}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z" />
          {show && <path d="M4 4l16 16" />}
        </svg>
      </button>
    </span>
  );
}
