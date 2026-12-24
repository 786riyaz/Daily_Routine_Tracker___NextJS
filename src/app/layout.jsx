import './globals.css';
import './styles/todo.css';
import AppShell from '@/components/AppShell';
import PWARegister from '@/components/PWARegister';
export const metadata = {
  title: 'Activity Tracker',
  applicationName: 'Activity Tracker',
  appleWebApp: { capable: true, title: 'Tracker', statusBarStyle: 'black-translucent' },
  formatDetection: { telephone: false },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icons/icon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180' }],
  },
};
export const viewport = { themeColor: '#8b5cf6' };
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppShell>{children}</AppShell>
        <PWARegister />
      </body>
    </html>
  );
}
