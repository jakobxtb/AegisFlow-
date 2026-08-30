'use client';
import { useEffect, useState } from 'react';
import { StatCard } from '@/components/ui/Card';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

interface DashboardData { events: any[]; incidents: any[]; rules: any[]; workflows: any[]; audit: any[]; health: any; }

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const [evRes, incRes, rulesRes, wfRes, auditRes, healthRes] = await Promise.all([
          fetch('/api/events?limit=50').then(r => r.json()),
          fetch('/api/incidents').then(r => r.json()),
          fetch('/api/rules').then(r => r.json()),
          fetch('/api/workflows').then(r => r.json()),
          fetch('/api/audit?limit=50').then(r => r.json()),
          fetch('/health').then(r => r.json()),
        ]);
        setData({
          events: evRes.events || [],
          incidents: incRes.incidents || [],
          rules: rulesRes.rules || [],
          workflows: wfRes.workflows || [],
          audit: auditRes.entries || [],
          health: healthRes,
        });
      } catch (e: any) { setError(e.message); }
    }
    load();
    const interval = setInterval(load, 10000);
    return () => clearInterval(interval);
  }, []);

  if (error) return <div className="text-red-400">Error: {error}</div>;
  if (!data) return <div className="text-surface-400">Loading dashboard...</div>;

  const criticalEvents = data.events.filter((e: any) => e.severity === 'critical' || e.severity === 'high').length;
  const openIncidents = data.incidents.filter((i: any) => ['open', 'investigating'].includes(i.status)).length;
  const pendingApprovals = data.workflows.filter((w: any) => w.status === 'pending_approval').length;
  const highRiskEvents = data.events.filter((e: any) => e.riskScore && e.riskScore >= 70).length;

  return (
    <div className="space-y-8">
      <div><h1 className="text-2xl font-bold text-white">Dashboard</h1><p className="text-surface-400 mt-1">Security Operations Overview</p></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Events" value={data.events.length} icon="◈" color="text-brand-400" />
        <StatCard label="Critical / High" value={criticalEvents} icon="⚠" color={criticalEvents > 0 ? 'text-red-400' : 'text-emerald-400'} />
        <StatCard label="Open Incidents" value={openIncidents} icon="◉" color={openIncidents > 0 ? 'text-orange-400' : 'text-emerald-400'} />
        <StatCard label="Pending Approvals" value={pendingApprovals} icon="⬡" color={pendingApprovals > 0 ? 'text-yellow-400' : 'text-emerald-400'} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Recent Events" subtitle="Latest security events">
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {data.events.slice(0, 10).map((ev: any, i: number) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-surface-800 last:border-0">
                <div><span className="text-white text-sm font-medium">{ev.type}</span><span className="text-surface-500 text-xs ml-2">{ev.source}</span></div>
                <Badge label={ev.severity || 'info'} />
              </div>
            ))}
            {data.events.length === 0 && <p className="text-surface-500 text-sm">No events yet</p>}
          </div>
        </Card>
        <Card title="Open Incidents" subtitle="Active security incidents">
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {data.incidents.filter((i: any) => ['open', 'investigating'].includes(i.status)).slice(0, 10).map((inc: any, i: number) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-surface-800 last:border-0">
                <div><span className="text-white text-sm font-medium">{inc.title}</span><span className="text-surface-500 text-xs ml-2">{inc.id?.slice(0, 8)}</span></div>
                <Badge label={inc.severity} />
              </div>
            ))}
            {openIncidents === 0 && <p className="text-surface-500 text-sm">No open incidents</p>}
          </div>
        </Card>
        <Card title="Rule Matches" subtitle="Active detection rules">
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {data.rules.slice(0, 10).map((rule: any, i: number) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-surface-800 last:border-0">
                <div><span className="text-white text-sm font-medium">{rule.name}</span><p className="text-surface-500 text-xs">{rule.description}</p></div>
                <Badge label={rule.severity} />
              </div>
            ))}
            {data.rules.length === 0 && <p className="text-surface-500 text-sm">No rules configured</p>}
          </div>
        </Card>
        <Card title="Audit Log" subtitle="Recent activity">
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {data.audit.slice(0, 10).map((log: any, i: number) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-surface-800 last:border-0">
                <div><span className="text-white text-sm font-medium">{log.action}</span><p className="text-surface-500 text-xs">{log.details ? JSON.stringify(log.details).slice(0, 60) : ''}</p></div>
                <span className="text-surface-500 text-xs">{log.timestamp ? new Date(log.timestamp).toLocaleTimeString() : ''}</span>
              </div>
            ))}
            {data.audit.length === 0 && <p className="text-surface-500 text-sm">No audit entries</p>}
          </div>
        </Card>
      </div>
    </div>
  );
}
