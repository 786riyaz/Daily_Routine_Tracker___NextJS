'use client';
import PasswordInput from '@/components/PasswordInput';
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { getSupabase, isConfigured } from '@/lib/supabase';
export default function AuthGate({ children }) {
  const [session, setSession] = useState(undefined);
  const pathname = usePathname();
  const router = useRouter();
  useEffect(() => {
    if (!isConfigured) return;
    const { data } = getSupabase().auth.onAuthStateChange((event, s) => {
      setSession(s);
      // if the email link lands on another page, still ask for the new password
      if (event === 'PASSWORD_RECOVERY') router.replace('/reset-password');
    });
    return () => data.subscription.unsubscribe();
  }, [router]);
  if (!isConfigured)
    return (
      <div className="card">
        <h2>Supabase is not set up</h2>
        <p className="muted">
          Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to .env.local, then run npm run
          build again.
        </p>
      </div>
    );
  // this page handles signed-out visitors itself (expired links)
  if (pathname === '/reset-password') return children;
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
  const [forgot, setForgot] = useState(false);
  function showForgot(value) {
    setForgot(value);
    setMessage('');
  }
  async function sendReset(e) {
    e.preventDefault();
    if (!email.trim()) return setMessage('Enter your email.');
    setBusy(true);
    setMessage('');
    const { error } = await getSupabase().auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setBusy(false);
    setMessage(
      error
        ? error.message
        : 'If an account exists for this email, a reset link is on its way. Check your inbox and spam folder.',
    );
  }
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
    else if (mode === 'signup' && !data.session)
      setMessage('Check your email to confirm your account.');
  }
  const onEnter = (e) => e.key === 'Enter' && !busy && submit('signin');
  if (forgot)
    return (
      <div className="card auth-card">
        <h2>Forgot password</h2>
        <p className="muted">Enter your account email and we will send you a reset link.</p>
        <form onSubmit={sendReset} className="auth-form">
          <input
            className="input"
            type="email"
            autoComplete="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button className="btn-small" disabled={busy}>
            {busy ? 'Sending...' : 'Send reset link'}
          </button>
        </form>
        <button type="button" className="link-btn" onClick={() => showForgot(false)}>
          Back to sign in
        </button>
        {message && (
          <p className="muted" role="alert">
            {message}
          </p>
        )}
      </div>
    );
  return (
    <div className="card auth-card">
      <h2>Sign in</h2>
      <div className="form-row" style={{ flexDirection: 'column', gap: 10 }}>
        <input
          className="input"
          type="email"
          autoComplete="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={onEnter}
        />
        <PasswordInput
          className="input"
          autoComplete="current-password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={onEnter}
        />
      </div>
      <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
        <button className="btn-small" disabled={busy} onClick={() => submit('signin')}>
          Sign in
        </button>
        <button className="btn-small ghost" disabled={busy} onClick={() => submit('signup')}>
          Create account
        </button>
      </div>
      <button type="button" className="link-btn" onClick={() => showForgot(true)}>
        Forgot password?
      </button>
      {message && (
        <p className="muted" role="alert">
          {message}
        </p>
      )}
    </div>
  );
}
