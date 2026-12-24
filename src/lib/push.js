// Web Push registration. Does nothing until NEXT_PUBLIC_VAPID_PUBLIC_KEY is set.
import { savePushDevice, removePushDevice } from './store';
const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
const toBytes = (base64) => {
  const raw = atob(base64.replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
};
const registration = async () =>
  'PushManager' in window ? navigator.serviceWorker?.getRegistration() : undefined;
export async function enablePush() {
  if (!publicKey || !(await registration())) return;
  const ready = await navigator.serviceWorker.ready;
  const subscription =
    (await ready.pushManager.getSubscription()) ||
    (await ready.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: toBytes(publicKey),
    }));
  await savePushDevice({
    subscription: subscription.toJSON(),
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  });
}
export async function disablePush() {
  const subscription = await (await registration())?.pushManager.getSubscription();
  if (!subscription) return;
  await removePushDevice(subscription.endpoint);
  await subscription.unsubscribe();
}
