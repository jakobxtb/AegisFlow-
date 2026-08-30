'use client';
import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function AssetsPage() {
  const [assets, setAssets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/assets').then(r => r.json()).then(d => { setAssets(d.assets || []); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Assets</h1><p className="text-surface-400 mt-1">Managed security assets and their criticality</p></div>
      <Card>
        {loading ? <p className="text-surface-400">Loading assets...</p> : assets.length === 0 ? (
          <p className="text-surface-500">No assets registered. Events with assetId will register assets automatically.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="table">
              <thead><tr><th>ID</th><th>Name</th><th>Type</th><th>Criticality</th><th>Tags</th></tr></thead>
              <tbody>{assets.map((a: any, i: number) => (
                <tr key={i}>
                  <td className="font-mono text-sm text-white">{a.id}</td>
                  <td className="text-surface-300">{a.name || '—'}</td>
                  <td className="text-surface-300">{a.type || '—'}</td>
                  <td><Badge label={a.criticality || 'medium'} /></td>
                  <td className="text-surface-400 text-xs">{a.tags?.join(', ') || '—'}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
