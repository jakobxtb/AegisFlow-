'use client';
import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function AuditPage() {
  const [entries, setEntries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/audit?limit=200').then(r => r.json()).then(d => { setEntries(d.entries || []); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Audit Log</h1><p className="text-surface-400 mt-1">Immutable record of all security operations</p></div>
      <Card>
        {loading ? <p className="text-surface-400">Loading audit log...</p> : entries.length === 0 ? (
          <p className="text-surface-500">No audit entries yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="table">
              <thead><tr><th>Timestamp</th><th>Action</th><th>Actor</th><th>Details</th></tr></thead>
              <tbody>{entries.map((log: any, i: number) => (
                <tr key={i}>
                  <td className="text-surface-400 text-xs whitespace-nowrap">{log.timestamp ? new Date(log.timestamp).toLocaleString() : '—'}</td>
                  <td><Badge label={log.action} /></td>
                  <td className="text-surface-300 text-sm">{log.actor || 'system'}</td>
                  <td className="text-surface-400 text-xs max-w-xs truncate">{log.details ? JSON.stringify(log.details) : '—'}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
