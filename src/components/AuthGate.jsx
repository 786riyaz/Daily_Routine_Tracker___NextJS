'use client';
import { useEffect, useState } from 'react';
import { getSupabase, isConfigured } from '@/lib/supabase';

export default function AuthGate({ children }) {
  const [session, setSession] = useState(undefined);

  useEffect(() => {
    if (!isConfigured) return;
    const { data } = getSupabase().auth.onAuthStateChange((_event, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  if (!isConfigured)
    return (
      <div className="card">
        <h2>Supabase is not set up</h2>
        <p className="muted">
          Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to .env.local, then run npm run build again.
        </p>
      </div>
    );
  if (session === undefined) return <div className="loading-state">Loading...</div>;
  if (!session) return <LoginForm />;
  // key: switching accounts reloads all page data
  return <div key={session.user.id}>{children}</div>;
}

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(mode) {
    if (!email.trim() || !password) return setMessage('Enter your email and password.');
    setBusy(true);
    setMessage('');
    const creds = { email: email.trim(), password };
    const auth = getSupabase().auth;
    const { data, error } =
      mode === 'signup' ? await auth.signUp(creds) : await auth.signInWithPassword(creds);
    setBusy(false);
    if (error) setMessage(error.message);
    else if (mode === 'signup' && !data.session) setMessage('Check your email to confirm your account.');
  }

  const onEnter = (e) => e.key === 'Enter' && !busy && submit('signin');

  return (
    <div className="card" style={{ maxWidth: 420, margin: '24px auto' }}>
      <h2>Sign in</h2>
      <div className="form-row" style={{ flexDirection: 'column', gap: 10 }}>
        <input className="input" type="email" autoComplete="email" placeholder="Email"
          value={email} onChange={(e) => setEmail(e.target.value)} onKeyDown={onEnter} />
        <input className="input" type="password" autoComplete="current-password" placeholder="Password"
          value={password} onChange={(e) => setPassword(e.target.value)} onKeyDown={onEnter} />
      </div>
      <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
        <button className="btn-small" disabled={busy} onClick={() => submit('signin')}>Sign in</button>
        <button className="btn-small ghost" disabled={busy} onClick={() => submit('signup')}>Create account</button>
      </div>
      {message && <p className="muted" role="alert">{message}</p>}
    </div>
  );
}
