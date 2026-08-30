"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditLogEntrySchema = exports.AuditAction = void 0;
const zod_1 = require("zod");
exports.AuditAction = zod_1.z.enum([
    'event.received', 'event.validated', 'event.normalized', 'event.enriched',
    'rule.matched', 'rule.created', 'rule.updated', 'rule.deleted',
    'risk.calculated', 'ai.analysis_generated', 'ai.analysis_failed',
    'workflow.started', 'workflow.step_completed',
    'approval.requested', 'approval.granted', 'approval.rejected',
    'action.executed', 'action.failed',
    'incident.created', 'incident.updated', 'incident.status_changed', 'incident.assigned',
    'system.started', 'system.error',
]);
exports.AuditLogEntrySchema = zod_1.z.object({
    id: zod_1.z.string().uuid(), action: exports.AuditAction, timestamp: zod_1.z.string().datetime(),
    entityId: zod_1.z.string().optional(),
    entityType: zod_1.z.enum(['event', 'rule', 'risk', 'ai', 'workflow', 'approval', 'action', 'incident', 'asset', 'system']),
    details: zod_1.z.record(zod_1.z.unknown()).default({}), actor: zod_1.z.string().default('system'),
    success: zod_1.z.boolean().default(true), errorMessage: zod_1.z.string().optional(),
    metadata: zod_1.z.record(zod_1.z.unknown()).default({}),
});
