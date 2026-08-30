import { v4 as uuidv4 } from 'uuid';
import { Workflow, WorkflowStep, ApprovalRequest, IngestedEvent, RuleMatch, AIAnalysis, RuleAction } from '@aegisflow/shared';
import { nowISO } from '@aegisflow/shared';
export class WorkflowEngine {
  private workflows: Map<string, Workflow> = new Map();
  private approvalRequests: Map<string, ApprovalRequest> = new Map();
  async startWorkflow(event: IngestedEvent, ruleMatch: RuleMatch, action: RuleAction): Promise<Workflow> {
    const workflowId = uuidv4(); const now = nowISO(); const steps: WorkflowStep[] = [];
    steps.push({ id: uuidv4(), name: `Execute: ${action.type}`, type: 'action', status: 'created', actionType: action.type, actionConfig: action.config, requiresApproval: action.requiresApproval, order: 1 });
    if (action.requiresApproval) {
      const approvalStep: WorkflowStep = { id: uuidv4(), name: `Approval: ${action.type}`, type: 'approval', status: 'pending_approval', actionType: action.type, actionConfig: action.config, requiresApproval: true, order: 2 };
      steps.push(approvalStep);
      const approvalRequest: ApprovalRequest = { id: uuidv4(), workflowId, stepId: approvalStep.id, title: `Approve: ${action.type} for event ${event.id.slice(0,8)}`, description: `Rule "${ruleMatch.ruleName}" triggered ${action.type} on event ${event.type}. Severity: ${ruleMatch.severity}.`, actionType: action.type, actionConfig: action.config, decision: 'pending', requestedBy: 'system', requestedAt: now };
      this.approvalRequests.set(approvalRequest.id, approvalRequest);
    }
    const workflow: Workflow = { id: workflowId, name: `Workflow: ${ruleMatch.ruleName} → ${action.type}`, description: `Auto-generated from rule "${ruleMatch.ruleName}"`, status: 'pending_approval', eventId: event.id, steps, createdBy: 'rule-engine', createdAt: now, updatedAt: now, metadata: { ruleId: ruleMatch.ruleId, ruleName: ruleMatch.ruleName, eventSeverity: ruleMatch.severity } };
    this.workflows.set(workflowId, workflow);
    return workflow;
  }
  async startAiEscalationWorkflow(event: IngestedEvent, analysis: AIAnalysis): Promise<Workflow> {
    const workflowId = uuidv4(); const now = nowISO();
    const steps: WorkflowStep[] = [
      { id: uuidv4(), name: 'AI Analysis Review', type: 'notification', status: 'completed', actionType: 'send_notification', actionConfig: { message: analysis.summary }, requiresApproval: false, order: 1, startedAt: now, completedAt: now },
      { id: uuidv4(), name: 'Approve AI-Recommended Action', type: 'approval', status: 'pending_approval', actionType: 'request_approval', actionConfig: { recommendations: analysis.recommendedActions }, requiresApproval: true, order: 2 },
    ];
    const approvalRequest: ApprovalRequest = { id: uuidv4(), workflowId, stepId: steps[1].id, title: `AI Escalation: ${analysis.classification} event ${event.id.slice(0,8)}`, description: `AI: "${analysis.classification}" with ${(analysis.confidence*100).toFixed(0)}% confidence. ${analysis.summary.slice(0,500)}`, actionType: 'ai_escalation', actionConfig: { analysis }, decision: 'pending', requestedBy: 'system', requestedAt: now };
    this.approvalRequests.set(approvalRequest.id, approvalRequest);
    const workflow: Workflow = { id: workflowId, name: `AI Escalation: ${event.type}`, description: `AI escalation for ${event.id}`, status: 'pending_approval', eventId: event.id, steps, createdBy: 'ai-analysis', createdAt: now, updatedAt: now, metadata: { aiClassification: analysis.classification, aiConfidence: analysis.confidence } };
    this.workflows.set(workflowId, workflow);
    return workflow;
  }
  async approveRequest(requestId: string, user: string, reason = 'Approved'): Promise<ApprovalRequest | undefined> {
    const request = this.approvalRequests.get(requestId); if (!request || request.decision !== 'pending') return undefined;
    const now = nowISO(); request.decision = 'approved'; request.decidedBy = user; request.decisionReason = reason; request.decidedAt = now;
    const workflow = this.workflows.get(request.workflowId);
    if (workflow) { const step = workflow.steps.find(s => s.id === request.stepId); if (step) { step.status = 'approved'; step.approvalDecision = 'approved'; step.approvalUser = user; step.approvalReason = reason; step.approvalAt = now; } workflow.updatedAt = now; }
    return request;
  }
  async rejectRequest(requestId: string, user: string, reason = 'Rejected'): Promise<ApprovalRequest | undefined> {
    const request = this.approvalRequests.get(requestId); if (!request || request.decision !== 'pending') return undefined;
    const now = nowISO(); request.decision = 'rejected'; request.decidedBy = user; request.decisionReason = reason; request.decidedAt = now;
    const workflow = this.workflows.get(request.workflowId);
    if (workflow) { const step = workflow.steps.find(s => s.id === request.stepId); if (step) { step.status = 'rejected'; step.approvalDecision = 'rejected'; step.approvalUser = user; step.approvalReason = reason; step.approvalAt = now; } workflow.status = 'rejected'; workflow.updatedAt = now; }
    return request;
  }
  getWorkflows(): Workflow[] { return Array.from(this.workflows.values()); }
  getWorkflow(id: string): Workflow | undefined { return this.workflows.get(id); }
  getApprovalRequests(): ApprovalRequest[] { return Array.from(this.approvalRequests.values()); }
  getPendingApprovals(): ApprovalRequest[] { return Array.from(this.approvalRequests.values()).filter(r => r.decision === 'pending'); }
  getApprovalRequest(id: string): ApprovalRequest | undefined { return this.approvalRequests.get(id); }
}
