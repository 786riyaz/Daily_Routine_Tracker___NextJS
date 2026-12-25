'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
export default function Navbar() {
  const pathname = usePathname();
  const icons = {
    '/tracker': 'M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    '/todo': 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
    '/dashboard': 'M5 20V11M12 20V4M19 20v-6',
    '/month-view': 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
    '/setup': 'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4',
  };
  const links = [
    { href: '/tracker', label: 'Tracker' },
    { href: '/todo', label: 'ToDo' },
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/month-view', label: 'Month View' },
    { href: '/setup', label: 'Setup' },
  ];
  return (
    <nav className="top-nav">
      {links.map((l) => (
        <Link key={l.href} href={l.href} className={pathname === l.href ? 'active' : ''}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[l.href]} /></svg>
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
