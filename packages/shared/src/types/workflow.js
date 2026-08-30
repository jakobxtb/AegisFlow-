"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApprovalRequestSchema = exports.WorkflowSchema = exports.WorkflowStepSchema = exports.ApprovalDecision = exports.WorkflowStatus = void 0;
const zod_1 = require("zod");
exports.WorkflowStatus = zod_1.z.enum(['created', 'pending_approval', 'approved', 'rejected', 'executing', 'completed', 'failed', 'cancelled']);
exports.ApprovalDecision = zod_1.z.enum(['pending', 'approved', 'rejected']);
exports.WorkflowStepSchema = zod_1.z.object({
    id: zod_1.z.string().uuid(), name: zod_1.z.string(), type: zod_1.z.enum(['action', 'approval', 'notification', 'wait']),
    status: exports.WorkflowStatus, actionType: zod_1.z.string().optional(), actionConfig: zod_1.z.record(zod_1.z.unknown()).default({}),
    requiresApproval: zod_1.z.boolean().default(false), approvalDecision: exports.ApprovalDecision.optional(),
    approvalUser: zod_1.z.string().optional(), approvalReason: zod_1.z.string().optional(),
    approvalAt: zod_1.z.string().datetime().optional(), startedAt: zod_1.z.string().datetime().optional(),
    completedAt: zod_1.z.string().datetime().optional(), error: zod_1.z.string().optional(), order: zod_1.z.number(),
});
exports.WorkflowSchema = zod_1.z.object({
    id: zod_1.z.string().uuid(), name: zod_1.z.string().min(1).max(256), description: zod_1.z.string().max(1000).default(''),
    status: exports.WorkflowStatus, eventId: zod_1.z.string().optional(), incidentId: zod_1.z.string().optional(),
    steps: zod_1.z.array(exports.WorkflowStepSchema), createdBy: zod_1.z.string().default('system'),
    createdAt: zod_1.z.string().datetime(), updatedAt: zod_1.z.string().datetime(),
    completedAt: zod_1.z.string().datetime().optional(), metadata: zod_1.z.record(zod_1.z.unknown()).default({}),
});
exports.ApprovalRequestSchema = zod_1.z.object({
    id: zod_1.z.string().uuid(), workflowId: zod_1.z.string(), stepId: zod_1.z.string(),
    title: zod_1.z.string().min(1).max(500), description: zod_1.z.string().max(2000),
    actionType: zod_1.z.string(), actionConfig: zod_1.z.record(zod_1.z.unknown()),
    decision: exports.ApprovalDecision, requestedBy: zod_1.z.string().default('system'),
    decidedBy: zod_1.z.string().optional(), decisionReason: zod_1.z.string().optional(),
    requestedAt: zod_1.z.string().datetime(), decidedAt: zod_1.z.string().datetime().optional(),
    expiresAt: zod_1.z.string().datetime().optional(),
});
