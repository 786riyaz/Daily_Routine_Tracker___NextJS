'use client';
import { useEffect, useState } from 'react';
import { getSupabase } from './supabase';
import { getDeviceId } from './store';
// Goes up when another device changes this account's data.
export function useRemoteVersion() {
  const [version, setVersion] = useState(0);
  useEffect(() => {
    const supabase = getSupabase();
    const channel = supabase
      .channel(`user_data-${Math.random().toString(36).slice(2)}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'user_data' }, (p) => {
        if (p.new?.device !== getDeviceId()) setVersion((v) => v + 1);
      })
      .subscribe();
    // also refresh when the tab is opened again or the network returns
    const bump = () => setVersion((v) => v + 1);
    window.addEventListener('focus', bump);
    window.addEventListener('online', bump);
    return () => {
      window.removeEventListener('focus', bump);
      window.removeEventListener('online', bump);
      supabase.removeChannel(channel);
    };
  }, []);
  return version;
}
