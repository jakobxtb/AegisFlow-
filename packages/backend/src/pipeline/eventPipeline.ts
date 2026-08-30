import { v4 as uuidv4 } from 'uuid';
import { IngestedEvent, IngestedEventSchema } from '@aegisflow/shared';
import { validateSafe } from '@aegisflow/shared';
import { RuleEngine } from '../engines/ruleEngine';
import { RiskEngine } from '../engines/riskEngine';
import { AIProvider } from '../ai/aiProvider';
import { WorkflowEngine } from '../workflow/workflowEngine';
import { AuditLogger } from '../audit/auditLogger';
import { AssetStore } from '../database/assetStore';
import { EventEmitter } from 'events';
export interface PipelineResult { eventId: string; valid: boolean; normalized: boolean; enriched: boolean; rulesMatched: string[]; riskScore: number; aiAnalyzed: boolean; workflowStarted: boolean; errors: string[]; }
export class EventPipeline extends EventEmitter {
  private ruleEngine: RuleEngine; private riskEngine: RiskEngine; private aiProvider: AIProvider;
  private workflowEngine: WorkflowEngine; private auditLogger: AuditLogger; private assetStore: AssetStore;
  constructor(ruleEngine: RuleEngine, riskEngine: RiskEngine, aiProvider: AIProvider, workflowEngine: WorkflowEngine, auditLogger: AuditLogger, assetStore: AssetStore) {
    super(); this.ruleEngine = ruleEngine; this.riskEngine = riskEngine; this.aiProvider = aiProvider; this.workflowEngine = workflowEngine; this.auditLogger = auditLogger; this.assetStore = assetStore;
  }
  async processEvent(rawEvent: Record<string, unknown>): Promise<PipelineResult> {
    const errors: string[] = []; let eventId = 'unknown';
    try {
      const input = { ...rawEvent, payload: (rawEvent.payload || {}) as Record<string, unknown>, id: (rawEvent.id as string) || uuidv4(), receivedAt: new Date().toISOString(), pipeline: { validated: false, normalized: false, enriched: false, rulesMatched: [] as string[], riskScore: 0, aiAnalyzed: false } };
      const validation = validateSafe(IngestedEventSchema, input as any);
      if (!validation.success) { const errorId = uuidv4(); await this.auditLogger.log({ action: 'event.received', entityId: errorId, entityType: 'event', details: { errors: validation.errors }, success: false, errorMessage: validation.errors?.join('; ') }); return { eventId: errorId, valid: false, normalized: false, enriched: false, rulesMatched: [], riskScore: 0, aiAnalyzed: false, workflowStarted: false, errors: validation.errors || [] }; }
      const event = validation.data!; eventId = event.id; event.pipeline.validated = true;
      await this.auditLogger.log({ action: 'event.received', eventId: event.id, entityType: 'event', entityId: event.id, details: { type: event.type, source: event.source, assetId: event.assetId } });
      const normalized = this.normalize(event as IngestedEvent); normalized.pipeline.normalized = true;
      const enriched = this.enrich(normalized); enriched.pipeline.enriched = true;
      await this.auditLogger.log({ action: 'event.enriched', eventId: event.id, entityType: 'event', entityId: event.id, details: { assetCriticality: enriched.metadata.assetCriticality } });
      const ruleMatches = this.ruleEngine.evaluate(enriched); enriched.pipeline.rulesMatched = ruleMatches.map(m => m.ruleId);
      for (const match of ruleMatches) {
        await this.auditLogger.log({ action: 'rule.matched', eventId: event.id, entityType: 'event', entityId: event.id, details: { ruleId: match.ruleId, ruleName: match.ruleName, severity: match.severity } });
        for (const action of match.actions) {
          if (action.requiresApproval) { const workflow = await this.workflowEngine.startWorkflow(enriched, match, action); await this.auditLogger.log({ action: 'workflow.started', entityId: workflow.id, entityType: 'workflow', details: { workflowId: workflow.id, eventId: event.id, actionType: action.type } }); }
        }
      }
      const riskAssessment = this.riskEngine.assess(enriched, ruleMatches); enriched.pipeline.riskScore = riskAssessment.riskScore;
      await this.auditLogger.log({ action: 'risk.calculated', eventId: event.id, entityType: 'risk', entityId: event.id, details: { riskScore: riskAssessment.riskScore, severity: riskAssessment.severity } });
      let aiAnalyzed = false;
      if (this.aiProvider.isAvailable) {
        try {
          const analysis = await this.aiProvider.analyzeEvent(enriched); enriched.pipeline.aiAnalyzed = true; aiAnalyzed = true;
          await this.auditLogger.log({ action: 'ai.analysis_generated', eventId: event.id, entityType: 'ai', entityId: event.id, details: { classification: analysis.classification, confidence: analysis.confidence } });
          if (analysis.classification === 'malicious' || analysis.classification === 'suspicious') { const workflow = await this.workflowEngine.startAiEscalationWorkflow(enriched, analysis); await this.auditLogger.log({ action: 'workflow.started', entityId: workflow.id, entityType: 'workflow', details: { workflowId: workflow.id, triggeredBy: 'ai_analysis' } }); }
        } catch (err) { await this.auditLogger.log({ action: 'ai.analysis_failed', eventId: event.id, entityType: 'ai', entityId: event.id, success: false, errorMessage: err instanceof Error ? err.message : 'Unknown error' }); errors.push(`AI failed: ${err instanceof Error ? err.message : 'Unknown'}`); }
      }
      this.emit('event:processed', { event: enriched, riskAssessment, ruleMatches, aiAnalyzed });
      return { eventId, valid: true, normalized: true, enriched: true, rulesMatched: enriched.pipeline.rulesMatched, riskScore: enriched.pipeline.riskScore, aiAnalyzed, workflowStarted: ruleMatches.some(m => m.actions.some(a => a.requiresApproval)), errors };
    } catch (err) { errors.push(err instanceof Error ? err.message : 'Unknown pipeline error'); return { eventId, valid: false, normalized: false, enriched: false, rulesMatched: [], riskScore: 0, aiAnalyzed: false, workflowStarted: false, errors }; }
  }
  private normalize(event: IngestedEvent): IngestedEvent {
    if (event.timestamp && !event.timestamp.includes('T')) event.timestamp = new Date(event.timestamp).toISOString();
    event.type = event.type.toLowerCase() as any; event.source = event.source.trim().toLowerCase(); event.assetId = event.assetId.trim().toLowerCase();
    return event;
  }
  private enrich(event: IngestedEvent): IngestedEvent {
    const asset = this.assetStore.getAsset(event.assetId);
    if (asset) { event.metadata.assetCriticality = asset.criticality; event.metadata.assetType = asset.type; event.metadata.assetEnvironment = asset.environment; }
    else { event.metadata.assetCriticality = 'unknown'; this.assetStore.upsertAsset({ id: event.assetId, name: event.assetId, type: 'other', criticality: 'unknown', status: 'unknown', environment: 'unknown', owner: '', tags: [], metadata: {}, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }); }
    event.metadata.enrichedAt = new Date().toISOString(); event.metadata.eventAge = Date.now() - new Date(event.timestamp).getTime();
    return event;
  }
}
