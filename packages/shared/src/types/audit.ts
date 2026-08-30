import { z } from 'zod';
export const AuditAction = z.enum([
  'event.received','event.validated','event.normalized','event.enriched',
  'rule.matched','rule.created','rule.updated','rule.deleted',
  'risk.calculated','ai.analysis_generated','ai.analysis_failed',
  'workflow.started','workflow.step_completed',
  'approval.requested','approval.granted','approval.rejected',
  'action.executed','action.failed',
  'incident.created','incident.updated','incident.status_changed','incident.assigned',
  'system.started','system.error',
]);
export type AuditAction = z.infer<typeof AuditAction>;
export const AuditLogEntrySchema = z.object({
  id: z.string().uuid(), action: AuditAction, timestamp: z.string().datetime(),
  entityId: z.string().optional(),
  entityType: z.enum(['event','rule','risk','ai','workflow','approval','action','incident','asset','system']),
  details: z.record(z.unknown()).default({}), actor: z.string().default('system'),
  success: z.boolean().default(true), errorMessage: z.string().optional(),
  metadata: z.record(z.unknown()).default({}),
});
export type AuditLogEntry = z.infer<typeof AuditLogEntrySchema>;
