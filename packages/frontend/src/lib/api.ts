const API_BASE = process.env.NEXT_PUBLIC_API_URL || '';

async function fetchAPI<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    ...options,
  });
  if (!res.ok) throw new Error(`API error: ${res.status} ${res.statusText}`);
  return res.json();
}

export const api = {
  health: () => fetchAPI<{ status: string; version: string; uptime: number; timestamp: string }>('/health'),
  getEvents: (limit = 50) => fetchAPI<{ success: boolean; events: any[] }>(`/api/events?limit=${limit}`),
  getIncidents: (status?: string) => fetchAPI<{ success: boolean; incidents: any[] }>(`/api/incidents${status ? `?status=${status}` : ''}`),
  getRules: () => fetchAPI<{ success: boolean; rules: any[] }>('/api/rules'),
  getWorkflows: () => fetchAPI<{ success: boolean; workflows: any[] }>('/api/workflows'),
  getAudit: (limit = 50) => fetchAPI<{ success: boolean; entries: any[] }>(`/api/audit?limit=${limit}`),
  getAssets: () => fetchAPI<{ success: boolean; assets: any[] }>('/api/assets'),
  approveWorkflow: (id: string, approver: string, reason: string) =>
    fetchAPI(`/api/workflows/${id}/approve`, { method: 'POST', body: JSON.stringify({ approver, reason }) }),
  rejectWorkflow: (id: string, approver: string, reason: string) =>
    fetchAPI(`/api/workflows/${id}/reject`, { method: 'POST', body: JSON.stringify({ approver, reason }) }),
};
