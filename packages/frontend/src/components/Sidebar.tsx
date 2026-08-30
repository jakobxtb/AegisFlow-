'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const nav = [
  { href: '/dashboard', label: 'Dashboard', icon: '◆' },
  { href: '/events', label: 'Events', icon: '◈' },
  { href: '/incidents', label: 'Incidents', icon: '◉' },
  { href: '/rules', label: 'Rules', icon: '◎' },
  { href: '/workflows', label: 'Workflows', icon: '◇' },
  { href: '/approvals', label: 'Approvals', icon: '⬡' },
  { href: '/audit', label: 'Audit Log', icon: '⬢' },
  { href: '/assets', label: 'Assets', icon: '▣' },
  { href: '/settings', label: 'Settings', icon: '⚙' },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-64 h-screen bg-surface-900 border-r border-surface-700 flex flex-col shrink-0">
      <div className="p-6 border-b border-surface-700">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold text-sm">A</div>
          <div><h1 className="text-lg font-bold text-white tracking-tight">AegisFlow</h1><p className="text-[11px] text-surface-400 -mt-0.5">Security Operations</p></div>
        </div>
      </div>
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {nav.map((item) => {
          const active = pathname === item.href || (item.href === '/dashboard' && pathname === '/');
          return (
            <Link key={item.href} href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                active ? 'bg-brand-600/20 text-brand-400 font-medium' : 'text-surface-400 hover:text-surface-200 hover:bg-surface-800'
              }`}>
              <span className="text-base w-5 text-center">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-surface-700 text-[11px] text-surface-500">AegisFlow v1.0.0</div>
    </aside>
  );
}
