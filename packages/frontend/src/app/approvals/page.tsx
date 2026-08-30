'use client';
import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function ApprovalsPage() {
  const [workflows, setWorkflows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/workflows').then(r => r.json()).then(d => {
      const pending = (d.workflows || []).filter((w: any) => w.status === 'pending_approval');
      setWorkflows(pending);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  async function handleApprove(id: string) {
    const reason = window.prompt('Approval reason:');
    if (!reason) return;
    await fetch(`/api/workflows/${id}/approve`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ approver: 'operator', reason }) });
    setWorkflows(prev => prev.filter(w => w.id !== id));
  }

  async function handleReject(id: string) {
    const reason = window.prompt('Rejection reason:');
    if (!reason) return;
    await fetch(`/api/workflows/${id}/reject`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ approver: 'operator', reason }) });
    setWorkflows(prev => prev.filter(w => w.id !== id));
  }

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Pending Approvals</h1><p className="text-surface-400 mt-1">Actions requiring human approval before execution</p></div>
      <Card>
        {loading ? <p className="text-surface-400">Loading approvals...</p> : workflows.length === 0 ? (
          <p className="text-surface-500">No pending approvals. All clear!</p>
        ) : (
          <div className="space-y-3">
            {workflows.map((wf: any, i: number) => (
              <div key={i} className="p-4 bg-surface-800 rounded-lg border border-surface-700 flex items-center justify-between">
                <div>
                  <span className="text-white font-medium">{wf.title || wf.id}</span>
                  <p className="text-surface-400 text-sm mt-0.5">{wf.description || 'No description'}</p>
                  {wf.proposedActions && <p className="text-surface-500 text-xs mt-1">Proposed: {JSON.stringify(wf.proposedActions)}</p>}
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleApprove(wf.id)} className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-sm rounded-lg transition">Approve</button>
                  <button onClick={() => handleReject(wf.id)} className="px-3 py-1.5 bg-red-600 hover:bg-red-500 text-white text-sm rounded-lg transition">Reject</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
