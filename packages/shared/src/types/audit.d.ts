import { z } from 'zod';
export declare const AuditAction: z.ZodEnum<["event.received", "event.validated", "event.normalized", "event.enriched", "rule.matched", "rule.created", "rule.updated", "rule.deleted", "risk.calculated", "ai.analysis_generated", "ai.analysis_failed", "workflow.started", "workflow.step_completed", "approval.requested", "approval.granted", "approval.rejected", "action.executed", "action.failed", "incident.created", "incident.updated", "incident.status_changed", "incident.assigned", "system.started", "system.error"]>;
export type AuditAction = z.infer<typeof AuditAction>;
export declare const AuditLogEntrySchema: z.ZodObject<{
    id: z.ZodString;
    action: z.ZodEnum<["event.received", "event.validated", "event.normalized", "event.enriched", "rule.matched", "rule.created", "rule.updated", "rule.deleted", "risk.calculated", "ai.analysis_generated", "ai.analysis_failed", "workflow.started", "workflow.step_completed", "approval.requested", "approval.granted", "approval.rejected", "action.executed", "action.failed", "incident.created", "incident.updated", "incident.status_changed", "incident.assigned", "system.started", "system.error"]>;
    timestamp: z.ZodString;
    entityId: z.ZodOptional<z.ZodString>;
    entityType: z.ZodEnum<["event", "rule", "risk", "ai", "workflow", "approval", "action", "incident", "asset", "system"]>;
    details: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    actor: z.ZodDefault<z.ZodString>;
    success: z.ZodDefault<z.ZodBoolean>;
    errorMessage: z.ZodOptional<z.ZodString>;
    metadata: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, "strip", z.ZodTypeAny, {
    id: string;
    timestamp: string;
    metadata: Record<string, unknown>;
    action: "event.received" | "event.validated" | "event.normalized" | "event.enriched" | "rule.matched" | "rule.created" | "rule.updated" | "rule.deleted" | "risk.calculated" | "ai.analysis_generated" | "ai.analysis_failed" | "workflow.started" | "workflow.step_completed" | "approval.requested" | "approval.granted" | "approval.rejected" | "action.executed" | "action.failed" | "incident.created" | "incident.updated" | "incident.status_changed" | "incident.assigned" | "system.started" | "system.error";
    details: Record<string, unknown>;
    entityType: "action" | "system" | "approval" | "event" | "rule" | "risk" | "ai" | "workflow" | "incident" | "asset";
    actor: string;
    success: boolean;
    entityId?: string | undefined;
    errorMessage?: string | undefined;
}, {
    id: string;
    timestamp: string;
    action: "event.received" | "event.validated" | "event.normalized" | "event.enriched" | "rule.matched" | "rule.created" | "rule.updated" | "rule.deleted" | "risk.calculated" | "ai.analysis_generated" | "ai.analysis_failed" | "workflow.started" | "workflow.step_completed" | "approval.requested" | "approval.granted" | "approval.rejected" | "action.executed" | "action.failed" | "incident.created" | "incident.updated" | "incident.status_changed" | "incident.assigned" | "system.started" | "system.error";
    entityType: "action" | "system" | "approval" | "event" | "rule" | "risk" | "ai" | "workflow" | "incident" | "asset";
    metadata?: Record<string, unknown> | undefined;
    details?: Record<string, unknown> | undefined;
    entityId?: string | undefined;
    actor?: string | undefined;
    success?: boolean | undefined;
    errorMessage?: string | undefined;
}>;
export type AuditLogEntry = z.infer<typeof AuditLogEntrySchema>;
