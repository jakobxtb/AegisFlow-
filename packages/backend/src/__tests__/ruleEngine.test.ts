import { describe, it, expect, beforeEach } from 'vitest';
import { RuleEngine } from '../engines/ruleEngine';
import { IngestedEvent } from '@aegisflow/shared';
import { v4 as uuidv4 } from 'uuid';

function makeEvent(overrides: Partial<IngestedEvent> = {}): IngestedEvent {
  return { id: uuidv4(), type: 'login.failed', timestamp: new Date().toISOString(), source: 'auth-service', assetId: 'srv-app-01', payload: {}, tags: [], metadata: {}, receivedAt: new Date().toISOString(), pipeline: { validated: true, normalized: true, enriched: true, rulesMatched: [], riskScore: 0, aiAnalyzed: false }, ...overrides };
}

describe('RuleEngine', () => {
  let engine: RuleEngine;
  beforeEach(() => { engine = new RuleEngine(); });

  it('should have default rules', () => { expect(engine.getRules().length).toBeGreaterThan(0); });

  it('should match failed login rule for high attempts', () => {
    const matches = engine.evaluate(makeEvent({ type: 'login.failed', payload: { attempts: 7 } }));
    expect(matches.some(m => m.ruleId === 'rule-failed-login')).toBe(true);
  });

  it('should not match failed login for low attempts', () => {
    const matches = engine.evaluate(makeEvent({ type: 'login.failed', payload: { attempts: 1 } }));
    expect(matches.some(m => m.ruleId === 'rule-failed-login')).toBe(false);
  });

  it('should match network scan rule', () => {
    const matches = engine.evaluate(makeEvent({ type: 'network.scan_detected', payload: {} }));
    expect(matches.some(m => m.ruleId === 'rule-network-scan')).toBe(true);
  });

  it('should match threat indicator rule', () => {
    const matches = engine.evaluate(makeEvent({ type: 'threat.ioc_detected', payload: {} }));
    expect(matches.some(m => m.ruleId === 'rule-threat-indicator')).toBe(true);
  });

  it('should match certificate rule', () => {
    const matches = engine.evaluate(makeEvent({ type: 'certificate.expiring', payload: {} }));
    expect(matches.some(m => m.ruleId === 'rule-cert-expiring')).toBe(true);
  });

  it('should create custom rules', () => {
    const rule = engine.createRule({ name: 'Test', description: '', enabled: true, conditions: [{ field: 'type', operator: 'equals', value: 'test.x' }], conditionLogic: 'and', severity: 'low', actions: [{ type: 'flag_event', config: {}, requiresApproval: false }], tags: [], cooldownMinutes: 0, maxMatchesPerHour: 100 });
    expect(rule.id).toBeDefined();
  });

  it('should delete rules', () => {
    const rule = engine.createRule({ name: 'Del', description: '', enabled: true, conditions: [{ field: 'type', operator: 'equals', value: 'del.me' }], conditionLogic: 'and', severity: 'low', actions: [{ type: 'flag_event', config: {}, requiresApproval: false }], tags: [], cooldownMinutes: 0, maxMatchesPerHour: 100 });
    expect(engine.deleteRule(rule.id!)).toBe(true);
  });
});
