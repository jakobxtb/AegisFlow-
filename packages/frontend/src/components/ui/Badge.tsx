const colorMap: Record<string, string> = {
  critical: 'badge-critical', high: 'badge-high', medium: 'badge-medium', low: 'badge-low',
  info: 'badge-info', open: 'badge-high', investigating: 'badge-medium', contained: 'badge-low',
  resolved: 'badge-success', closed: 'badge-info', pending_approval: 'badge-medium',
  approved: 'badge-success', rejected: 'badge-critical', completed: 'badge-success', failed: 'badge-critical',
};

export function Badge({ label, variant }: { label: string; variant?: string }) {
  const cls = colorMap[(variant || label).toLowerCase()] || 'badge-info';
  return <span className={`badge ${cls}`}>{label}</span>;
}
