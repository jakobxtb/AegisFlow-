"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RuleMatchSchema = exports.RuleSchema = exports.RuleActionSchema = exports.RuleActionType = exports.RuleConditionSchema = exports.RuleConditionOperator = void 0;
const zod_1 = require("zod");
const event_1 = require("./event");
exports.RuleConditionOperator = zod_1.z.enum(['equals', 'not_equals', 'contains', 'not_contains', 'gt', 'gte', 'lt', 'lte', 'regex', 'in', 'not_in', 'exists', 'not_exists']);
exports.RuleConditionSchema = zod_1.z.object({ field: zod_1.z.string().min(1), operator: exports.RuleConditionOperator, value: zod_1.z.unknown(), description: zod_1.z.string().optional() });
exports.RuleActionType = zod_1.z.enum(['create_incident', 'send_notification', 'flag_event', 'escalate_severity', 'request_approval', 'generate_report', 'simulated_quarantine', 'simulated_containment', 'log_audit']);
exports.RuleActionSchema = zod_1.z.object({ type: exports.RuleActionType, config: zod_1.z.record(zod_1.z.unknown()).default({}), requiresApproval: zod_1.z.boolean().default(true) });
exports.RuleSchema = zod_1.z.object({
    id: zod_1.z.string().uuid().optional(), name: zod_1.z.string().min(1).max(256), description: zod_1.z.string().max(1000).default(''),
    enabled: zod_1.z.boolean().default(true), conditions: zod_1.z.array(exports.RuleConditionSchema).min(1),
    conditionLogic: zod_1.z.enum(['and', 'or']).default('and'), severity: event_1.Severity,
    actions: zod_1.z.array(exports.RuleActionSchema).min(1), tags: zod_1.z.array(zod_1.z.string()).default([]),
    cooldownMinutes: zod_1.z.number().min(0).default(0), maxMatchesPerHour: zod_1.z.number().min(0).default(100),
    createdAt: zod_1.z.string().datetime().optional(), updatedAt: zod_1.z.string().datetime().optional(),
});
exports.RuleMatchSchema = zod_1.z.object({
    ruleId: zod_1.z.string(), ruleName: zod_1.z.string(), eventId: zod_1.z.string(), severity: event_1.Severity,
    matchedAt: zod_1.z.string().datetime(), matchedConditions: zod_1.z.array(zod_1.z.string()), actions: zod_1.z.array(exports.RuleActionSchema),
});
