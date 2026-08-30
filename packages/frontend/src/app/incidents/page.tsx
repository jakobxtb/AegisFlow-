'use client';
import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function IncidentsPage() {
  const [incidents, setIncidents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/incidents').then(r => r.json()).then(d => { setIncidents(d.incidents || []); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Incidents</h1><p className="text-surface-400 mt-1">Security incidents requiring attention</p></div>
      <Card>
        {loading ? <p className="text-surface-400">Loading incidents...</p> : incidents.length === 0 ? (
          <p className="text-surface-500">No incidents created yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="table">
              <thead><tr><th>Title</th><th>Severity</th><th>Status</th><th>Risk</th><th>Created</th></tr></thead>
              <tbody>{incidents.map((inc: any, i: number) => (
                <tr key={i}>
                  <td className="font-medium text-white">{inc.title}</td>
                  <td><Badge label={inc.severity} /></td>
                  <td><Badge label={inc.status} /></td>
                  <td className="text-surface-300">{inc.riskScore ?? '—'}</td>
                  <td className="text-surface-400 text-xs">{inc.createdAt ? new Date(inc.createdAt).toLocaleString() : '—'}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
