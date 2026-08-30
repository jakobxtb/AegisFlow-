import { z } from 'zod';
export const WorkflowStatus = z.enum(['created','pending_approval','approved','rejected','executing','completed','failed','cancelled']);
export type WorkflowStatus = z.infer<typeof WorkflowStatus>;
export const ApprovalDecision = z.enum(['pending','approved','rejected']);
export type ApprovalDecision = z.infer<typeof ApprovalDecision>;
export const WorkflowStepSchema = z.object({
  id: z.string().uuid(), name: z.string(), type: z.enum(['action','approval','notification','wait']),
  status: WorkflowStatus, actionType: z.string().optional(), actionConfig: z.record(z.unknown()).default({}),
  requiresApproval: z.boolean().default(false), approvalDecision: ApprovalDecision.optional(),
  approvalUser: z.string().optional(), approvalReason: z.string().optional(),
  approvalAt: z.string().datetime().optional(), startedAt: z.string().datetime().optional(),
  completedAt: z.string().datetime().optional(), error: z.string().optional(), order: z.number(),
});
export type WorkflowStep = z.infer<typeof WorkflowStepSchema>;
export const WorkflowSchema = z.object({
  id: z.string().uuid(), name: z.string().min(1).max(256), description: z.string().max(1000).default(''),
  status: WorkflowStatus, eventId: z.string().optional(), incidentId: z.string().optional(),
  steps: z.array(WorkflowStepSchema), createdBy: z.string().default('system'),
  createdAt: z.string().datetime(), updatedAt: z.string().datetime(),
  completedAt: z.string().datetime().optional(), metadata: z.record(z.unknown()).default({}),
});
export type Workflow = z.infer<typeof WorkflowSchema>;
export const ApprovalRequestSchema = z.object({
  id: z.string().uuid(), workflowId: z.string(), stepId: z.string(),
  title: z.string().min(1).max(500), description: z.string().max(2000),
  actionType: z.string(), actionConfig: z.record(z.unknown()),
  decision: ApprovalDecision, requestedBy: z.string().default('system'),
  decidedBy: z.string().optional(), decisionReason: z.string().optional(),
  requestedAt: z.string().datetime(), decidedAt: z.string().datetime().optional(),
  expiresAt: z.string().datetime().optional(),
});
export type ApprovalRequest = z.infer<typeof ApprovalRequestSchema>;
