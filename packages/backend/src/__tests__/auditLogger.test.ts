import { describe, it, expect, beforeEach } from 'vitest';
import { AuditLogger } from '../audit/auditLogger';
describe('AuditLogger', () => {
  let logger: AuditLogger;
  beforeEach(() => { logger = new AuditLogger(); });
  it('should log entries', async () => {
    const e = await logger.log({ action: 'event.received', entityType: 'event', entityId: 'x' });
    expect(e.id).toBeDefined();
    expect(e.action).toBe('event.received');
  });
  it('should redact sensitive fields', async () => {
    const e = await logger.log({ action: 'event.received', entityType: 'event', details: { password: 'secret', apiKey: 'abc', safe: 'ok' } });
    expect(e.details.password).toBe('[REDACTED]');
    expect(e.details.safe).toBe('ok');
  });
  it('should filter by action', async () => {
    await logger.log({ action: 'event.received', entityType: 'event' });
    await logger.log({ action: 'rule.matched', entityType: 'event' });
    expect(logger.getEntries({ action: 'event.received' }).entries.length).toBe(1);
  });
  it('should return stats', async () => {
    await logger.log({ action: 'event.received', entityType: 'event' });
    await logger.log({ action: 'system.error', entityType: 'system', success: false });
    const s = logger.getStats();
    expect(s.total).toBe(2);
  });
});
