'use client';
import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function EventsPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/events?limit=100').then(r => r.json()).then(d => { setEvents(d.events || []); setLoading(false); }).catch(() => setLoading(false));
    const interval = setInterval(() => {
      fetch('/api/events?limit=100').then(r => r.json()).then(d => setEvents(d.events || [])).catch(() => {});
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Security Events</h1><p className="text-surface-400 mt-1">Ingested and processed security events</p></div>
      <Card>
        {loading ? <p className="text-surface-400">Loading events...</p> : events.length === 0 ? (
          <p className="text-surface-500">No events ingested yet. POST to /api/events to add events.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="table">
              <thead><tr><th>Type</th><th>Source</th><th>Asset</th><th>Severity</th><th>Risk</th><th>Time</th></tr></thead>
              <tbody>{events.map((ev: any, i: number) => (
                <tr key={i}>
                  <td className="font-medium text-white">{ev.type}</td>
                  <td className="text-surface-300">{ev.source}</td>
                  <td className="text-surface-300">{ev.assetId || '—'}</td>
                  <td><Badge label={ev.severity || 'info'} /></td>
                  <td><span className={ev.riskScore >= 70 ? 'text-red-400 font-bold' : ev.riskScore >= 40 ? 'text-yellow-400' : 'text-surface-300'}>{ev.riskScore ?? '—'}</span></td>
                  <td className="text-surface-400 text-xs">{ev.timestamp ? new Date(ev.timestamp).toLocaleString() : '—'}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
