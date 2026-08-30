import { ReactNode } from 'react';

interface CardProps { title?: string; subtitle?: string; children: ReactNode; className?: string; }
export function Card({ title, subtitle, children, className = '' }: CardProps) {
  return (
    <div className={`card ${className}`}>
      {title && <div className="mb-4"><h3 className="text-lg font-semibold text-white">{title}</h3>{subtitle && <p className="text-sm text-surface-400 mt-0.5">{subtitle}</p>}</div>}
      {children}
    </div>
  );
}

interface StatCardProps { label: string; value: string | number; icon?: string; trend?: 'up' | 'down' | 'neutral'; color?: string; }
export function StatCard({ label, value, icon, color = 'text-white' }: StatCardProps) {
  return (
    <div className="card flex items-center gap-4">
      {icon && <div className="w-12 h-12 rounded-xl bg-surface-800 flex items-center justify-center text-2xl">{icon}</div>}
      <div><p className="text-sm text-surface-400">{label}</p><p className={`text-2xl font-bold ${color}`}>{value}</p></div>
    </div>
  );
}
