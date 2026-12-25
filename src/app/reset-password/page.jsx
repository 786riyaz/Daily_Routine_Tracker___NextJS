'use client';
import PasswordInput from '@/components/PasswordInput';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getSupabase, isConfigured } from '@/lib/supabase';
// Opened from the password reset email. Supabase signs the user in from the link.
export default function ResetPasswordPage() {
  const [status, setStatus] = useState('checking'); // checking | ready | invalid | done
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!isConfigured) return;
    // an expired or already used link comes back with #error=...
    const params = new URLSearchParams(window.location.hash.slice(1));
    if (params.get('error')) {
      setMessage(params.get('error_description') || '');
      setStatus('invalid');
      return;
    }
    // getSession waits until the tokens in the link have been processed
    getSupabase()
      .auth.getSession()
      .then(({ data }) => setStatus(data.session ? 'ready' : 'invalid'));
  }, []);
  async function save(e) {
    e.preventDefault();
    if (password.length < 6) return setMessage('Use at least 6 characters.');
    if (password !== confirm) return setMessage('The passwords do not match.');
    setBusy(true);
    setMessage('');
    const { error } = await getSupabase().auth.updateUser({ password });
    setBusy(false);
    if (error) setMessage(error.message);
    else setStatus('done');
  }
  return (
    <div className="card auth-card">
      <h2>Set a new password</h2>
      {status === 'checking' && <p className="muted">Checking your link...</p>}
      {status === 'invalid' && (
        <>
          <p className="muted">
            This reset link is invalid or has expired. Go to sign in and choose “Forgot password?”
            to get a new one.
          </p>
          {message && <p className="muted">{message}</p>}
          <Link href="/tracker">Go to sign in</Link>
        </>
      )}
      {status === 'ready' && (
        <form onSubmit={save} className="auth-form">
          <PasswordInput
            className="input"
            autoComplete="new-password"
            placeholder="New password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <PasswordInput
            className="input"
            autoComplete="new-password"
            placeholder="Confirm new password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />
          <button className="btn-small" disabled={busy}>
            {busy ? 'Saving...' : 'Update password'}
          </button>
          {message && (
            <p className="muted" role="alert">
              {message}
            </p>
          )}
        </form>
      )}
      {status === 'done' && (
        <>
          <p className="muted">Your password has been updated.</p>
          <Link href="/tracker">Continue to the tracker</Link>
        </>
      )}
    </div>
  );
}
