import { v4 as uuidv4 } from 'uuid';
import { Incident, CreateIncident, IncidentStatus } from '@aegisflow/shared';
import { nowISO } from '@aegisflow/shared';
export class IncidentStore {
  private incidents: Map<string, Incident> = new Map();
  create(input: CreateIncident): Incident {
    const now = nowISO();
    const incident: Incident = { id: uuidv4(), title: input.title, description: input.description, severity: input.severity, status: 'open', sourceEventId: input.sourceEventId, riskScore: input.riskScore, aiSummary: input.aiSummary, tags: input.tags, timeline: [{ timestamp: now, action: 'incident.created', user: 'system', details: 'Incident created' }], createdAt: now, updatedAt: now };
    this.incidents.set(incident.id, incident);
    return incident;
  }
  getAll(options: { status?: IncidentStatus; severity?: string; limit?: number; offset?: number } = {}): { incidents: Incident[]; total: number } {
    let filtered = Array.from(this.incidents.values());
    if (options.status) filtered = filtered.filter(i => i.status === options.status);
    if (options.severity) filtered = filtered.filter(i => i.severity === options.severity);
    filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return { incidents: filtered.slice(options.offset || 0, (options.offset || 0) + (options.limit || 50)), total: filtered.length };
  }
  getById(id: string): Incident | undefined { return this.incidents.get(id); }
  updateStatus(id: string, status: IncidentStatus, user = 'system', reason = ''): Incident | undefined {
    const incident = this.incidents.get(id); if (!incident) return undefined;
    const now = nowISO(); incident.status = status; incident.updatedAt = now;
    incident.timeline.push({ timestamp: now, action: `status.changed → ${status}`, user, details: reason || `Status changed to ${status}` });
    return incident;
  }
  assign(id: string, user: string): Incident | undefined {
    const incident = this.incidents.get(id); if (!incident) return undefined;
    const now = nowISO(); incident.assignedUser = user; incident.updatedAt = now;
    incident.timeline.push({ timestamp: now, action: 'incident.assigned', user, details: `Assigned to ${user}` });
    return incident;
  }
  getStats(): { total: number; byStatus: Record<string, number>; bySeverity: Record<string, number> } {
    const byStatus: Record<string, number> = {}; const bySeverity: Record<string, number> = {};
    for (const inc of this.incidents.values()) { byStatus[inc.status] = (byStatus[inc.status] || 0) + 1; bySeverity[inc.severity] = (bySeverity[inc.severity] || 0) + 1; }
    return { total: this.incidents.size, byStatus, bySeverity };
  }
}
