import { describe, it, expect, beforeEach } from 'vitest';
import { WorkflowEngine } from '../workflow/workflowEngine';
import { IngestedEvent, RuleMatch, RuleAction } from '@aegisflow/shared';
import { v4 as uuidv4 } from 'uuid';
function makeEvent(): IngestedEvent { return { id: uuidv4(), type: 'login.failed', timestamp: new Date().toISOString(), source: 'auth', assetId: 'srv', payload: {}, tags: [], metadata: {}, receivedAt: new Date().toISOString(), pipeline: { validated: true, normalized: true, enriched: true, rulesMatched: [], riskScore: 0, aiAnalyzed: false } }; }
function makeMatch(): RuleMatch { return { ruleId: 'r1', ruleName: 'Test', eventId: uuidv4(), severity: 'high', matchedAt: new Date().toISOString(), matchedConditions: [], actions: [] }; }
describe('WorkflowEngine', () => {
  let engine: WorkflowEngine;
  beforeEach(() => { engine = new WorkflowEngine(); });
  it('should start workflow', async () => {
    const wf = await engine.startWorkflow(makeEvent(), makeMatch(), { type: 'create_incident', config: {}, requiresApproval: false });
    expect(wf.id).toBeDefined();
  });
  it('should create approval requests', async () => {
    await engine.startWorkflow(makeEvent(), makeMatch(), { type: 'simulated_containment', config: {}, requiresApproval: true });
    expect(engine.getPendingApprovals().length).toBe(1);
  });
  it('should approve request', async () => {
    await engine.startWorkflow(makeEvent(), makeMatch(), { type: 'simulated_containment', config: {}, requiresApproval: true });
    const ap = engine.getPendingApprovals()[0];
    const result = await engine.approveRequest(ap.id, 'admin', 'ok');
    expect(result?.decision).toBe('approved');
  });
  it('should reject request', async () => {
    await engine.startWorkflow(makeEvent(), makeMatch(), { type: 'simulated_containment', config: {}, requiresApproval: true });
    const ap = engine.getPendingApprovals()[0];
    const result = await engine.rejectRequest(ap.id, 'admin', 'no');
    expect(result?.decision).toBe('rejected');
  });
  it('should create AI escalation workflows', async () => {
    const wf = await engine.startAiEscalationWorkflow(makeEvent(), { eventId: uuidv4(), summary: 'test', classification: 'malicious', confidence: 0.9, severity: 'high', indicators: [], recommendedActions: [], reasoning: '', analyzedAt: new Date().toISOString(), provider: 'mock', modelVersion: 'v1' });
    expect(wf.metadata.aiClassification).toBe('malicious');
  });
});
