'use client';
import { useEffect, useState } from 'react';
const DISMISS_KEY = 'tracker_pwa_dismissed';
export default function PWARegister() {
  const [deferred, setDeferred] = useState(null);
  const [showIos, setShowIos] = useState(false);
  useEffect(() => {
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;
    let dismissed = false;
    try {
      dismissed = localStorage.getItem(DISMISS_KEY) === '1';
    } catch {}
    if (standalone || dismissed) return;
    const ua = window.navigator.userAgent;
    const isIos = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
    const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
    if (isIos && isSafari) setShowIos(true);
    const onPrompt = (e) => {
      e.preventDefault();
      setDeferred(e);
    };
    const onInstalled = () => {
      setDeferred(null);
      setShowIos(false);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);
  function dismiss() {
    try {
      localStorage.setItem(DISMISS_KEY, '1');
    } catch {}
    setDeferred(null);
    setShowIos(false);
  }
  async function install() {
    if (!deferred) return;
    deferred.prompt();
    await deferred.userChoice.catch(() => {});
    setDeferred(null);
  }
  if (!deferred && !showIos) return null;
  return (
    <div
      role="dialog"
      aria-label="Install app"
      style={{
        position: 'fixed',
        left: 12,
        right: 12,
        bottom: 'calc(12px + env(safe-area-inset-bottom, 0px))',
        maxWidth: 420,
        margin: '0 auto',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '12px 14px',
        borderRadius: 16,
        color: '#f9fafb',
        background: 'rgba(15,23,42,0.96)',
        border: '1px solid rgba(139,92,246,0.6)',
        boxShadow: '0 12px 32px rgba(0,0,0,0.5)',
        fontSize: 14,
      }}
    >
      <img
        src="/icons/icon-192.png"
        alt=""
        width={40}
        height={40}
        style={{ borderRadius: 10, flexShrink: 0 }}
      />
      <div style={{ flex: 1, minWidth: 0, lineHeight: 1.35 }}>
        <strong style={{ display: 'block' }}>Install Personal Habit Tracker</strong>
        <span style={{ opacity: 0.8 }}>
          {deferred
            ? 'Add it to your home screen for quick access.'
            : 'Tap Share, then “Add to Home Screen”.'}
        </span>
      </div>
      {deferred && (
        <button
          onClick={install}
          style={{
            background: '#8b5cf6',
            color: '#fff',
            border: 0,
            borderRadius: 999,
            padding: '8px 16px',
            cursor: 'pointer',
            fontSize: 13,
          }}
        >
          Install
        </button>
      )}
      <button
        onClick={dismiss}
        aria-label="Dismiss"
        style={{
          background: 'transparent',
          color: '#9ca3af',
          border: 0,
          fontSize: 20,
          lineHeight: 1,
          cursor: 'pointer',
          padding: 4,
        }}
      >
        ×
      </button>
    </div>
  );
}
