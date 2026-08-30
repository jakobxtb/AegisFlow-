'use client';
import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function RulesPage() {
  const [rules, setRules] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/rules').then(r => r.json()).then(d => { setRules(d.rules || []); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Detection Rules</h1><p className="text-surface-400 mt-1">Security detection rule configuration</p></div>
      <Card>
        {loading ? <p className="text-surface-400">Loading rules...</p> : rules.length === 0 ? (
          <p className="text-surface-500">No rules configured.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="table">
              <thead><tr><th>Name</th><th>Description</th><th>Severity</th><th>Enabled</th></tr></thead>
              <tbody>{rules.map((rule: any, i: number) => (
                <tr key={i}>
                  <td className="font-medium text-white">{rule.name}</td>
                  <td className="text-surface-300 text-sm">{rule.description}</td>
                  <td><Badge label={rule.severity} /></td>
                  <td>{rule.enabled !== false ? <span className="text-emerald-400">Active</span> : <span className="text-surface-500">Disabled</span>}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
