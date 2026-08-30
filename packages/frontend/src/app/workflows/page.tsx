'use client';
import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function WorkflowsPage() {
  const [workflows, setWorkflows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/workflows').then(r => r.json()).then(d => { setWorkflows(d.workflows || []); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Workflows</h1><p className="text-surface-400 mt-1">Automated security workflows and approval chains</p></div>
      <Card>
        {loading ? <p className="text-surface-400">Loading workflows...</p> : workflows.length === 0 ? (
          <p className="text-surface-500">No workflows active. Ingest events to trigger workflows.</p>
        ) : (
          <div className="space-y-3">
            {workflows.map((wf: any, i: number) => (
              <div key={i} className="p-4 bg-surface-800 rounded-lg border border-surface-700">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-white font-medium">{wf.title || wf.id}</span>
                    <p className="text-surface-400 text-sm mt-0.5">{wf.description || 'No description'}</p>
                  </div>
                  <Badge label={wf.status} />
                </div>
                {wf.actions && <p className="text-surface-500 text-xs mt-2">Actions: {wf.actions.join(', ')}</p>}
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
