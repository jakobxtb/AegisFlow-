import { describe, it, expect, beforeEach } from 'vitest';
import { IncidentStore } from '../incidents/incidentStore';

describe('IncidentStore', () => {
  let store: IncidentStore;
  beforeEach(() => { store = new IncidentStore(); });

  it('should create incidents', () => {
    const inc = store.create({ title: 'Test', severity: 'high', description: 'test desc', riskScore: 50, aiSummary: 'mock summary', tags: [] });
    expect(inc.id).toBeDefined();
    expect(inc.status).toBe('open');
  });

  it('should list incidents', () => {
    store.create({ title: 'A', severity: 'high', description: 'a desc', riskScore: 50, aiSummary: 'sum', tags: [] });
    store.create({ title: 'B', severity: 'low', description: 'b desc', riskScore: 10, aiSummary: 'sum', tags: [] });
    expect(store.getAll().incidents.length).toBe(2);
  });

  it('should update status', () => {
    const inc = store.create({ title: 'T', severity: 'high', description: 't desc', riskScore: 60, aiSummary: 'sum', tags: [] });
    const updated = store.updateStatus(inc.id, 'investigating', 'admin', 'starting');
    expect(updated?.status).toBe('investigating');
    expect(updated?.timeline.length).toBe(2);
  });

  it('should return stats', () => {
    store.create({ title: 'C', severity: 'critical', description: 'c', riskScore: 90, aiSummary: 's', tags: [] });
    store.create({ title: 'H', severity: 'high', description: 'h', riskScore: 70, aiSummary: 's', tags: [] });
    expect(store.getStats().total).toBe(2);
  });
});
