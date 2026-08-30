import { v4 as uuidv4 } from 'uuid';
import { AuditLogEntry, AuditAction } from '@aegisflow/shared';
import { nowISO } from '@aegisflow/shared';
import { redactSensitive } from '@aegisflow/shared';
interface AuditLogInput { action: AuditAction; entityId?: string; entityType: AuditLogEntry['entityType']; details?: Record<string, unknown>; actor?: string; success?: boolean; errorMessage?: string; metadata?: Record<string, unknown>; eventId?: string; }
export class AuditLogger {
  private entries: AuditLogEntry[] = []; private maxEntries: number;
  constructor(maxEntries = 10000) { this.maxEntries = maxEntries; }
  async log(input: AuditLogInput): Promise<AuditLogEntry> {
    const entry: AuditLogEntry = { id: uuidv4(), action: input.action, timestamp: nowISO(), entityId: input.entityId, entityType: input.entityType, details: redactSensitive(input.details || {}), actor: input.actor || 'system', success: input.success !== undefined ? input.success : true, errorMessage: input.errorMessage, metadata: redactSensitive(input.metadata || {}) };
    this.entries.push(entry);
    if (this.entries.length > this.maxEntries) this.entries = this.entries.slice(-this.maxEntries);
    return entry;
  }
  getEntries(options: { action?: AuditAction; entityType?: AuditLogEntry['entityType']; entityId?: string; limit?: number; offset?: number; since?: string } = {}): { entries: AuditLogEntry[]; total: number } {
    let filtered = [...this.entries];
    if (options.action) filtered = filtered.filter(e => e.action === options.action);
    if (options.entityType) filtered = filtered.filter(e => e.entityType === options.entityType);
    if (options.entityId) filtered = filtered.filter(e => e.entityId === options.entityId);
    if (options.since) { const sinceDate = new Date(options.since).getTime(); filtered = filtered.filter(e => new Date(e.timestamp).getTime() >= sinceDate); }
    filtered.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    const total = filtered.length; const limit = options.limit || 50; const offset = options.offset || 0;
    return { entries: filtered.slice(offset, offset + limit), total };
  }
  getStats(): { total: number; byAction: Record<string, number>; recentCount: number } {
    const oneHourAgo = Date.now() - 60 * 60 * 1000; const byAction: Record<string, number> = {}; let recentCount = 0;
    for (const entry of this.entries) { byAction[entry.action] = (byAction[entry.action] || 0) + 1; if (new Date(entry.timestamp).getTime() > oneHourAgo) recentCount++; }
    return { total: this.entries.length, byAction, recentCount };
  }
}
