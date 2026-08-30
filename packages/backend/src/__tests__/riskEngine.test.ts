import { describe, it, expect, beforeEach } from 'vitest';
import { RiskEngine } from '../engines/riskEngine';
import { IngestedEvent, RuleMatch } from '@aegisflow/shared';
import { v4 as uuidv4 } from 'uuid';
function makeEvent(overrides: Partial<IngestedEvent> = {}): IngestedEvent {
  return { id: uuidv4(), type: 'login.failed', timestamp: new Date().toISOString(), source: 'auth-service', assetId: 'srv-app-01', payload: {}, tags: [], metadata: { assetCriticality: 'critical' }, receivedAt: new Date().toISOString(), pipeline: { validated: true, normalized: true, enriched: true, rulesMatched: [], riskScore: 0, aiAnalyzed: false }, ...overrides };
}
describe('RiskEngine', () => {
  let engine: RiskEngine;
  beforeEach(() => { engine = new RiskEngine(); });
  it('should calculate risk between 0-100', () => { const a = engine.assess(makeEvent(), []); expect(a.riskScore).toBeGreaterThanOrEqual(0); expect(a.riskScore).toBeLessThanOrEqual(100); });
  it('should return higher risk for critical severity', () => {
    const c = engine.assess(makeEvent({ severity: 'critical' }), []);
    const l = engine.assess(makeEvent({ severity: 'low' }), []);
    expect(c.riskScore).toBeGreaterThan(l.riskScore);
  });
  it('should include factors', () => { const a = engine.assess(makeEvent(), []); expect(a.factors.length).toBeGreaterThan(0); });
  it('should generate explanation', () => { const a = engine.assess(makeEvent({ severity: 'critical' }), []); expect(a.explanation.length).toBeGreaterThan(0); });
  it('should calculate confidence 0-1', () => { const a = engine.assess(makeEvent(), []); expect(a.confidence).toBeGreaterThanOrEqual(0); expect(a.confidence).toBeLessThanOrEqual(1); });
});
