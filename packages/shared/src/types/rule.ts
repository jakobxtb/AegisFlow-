import { z } from 'zod';
import { Severity } from './event';
export const RuleConditionOperator = z.enum(['equals','not_equals','contains','not_contains','gt','gte','lt','lte','regex','in','not_in','exists','not_exists']);
export type RuleConditionOperator = z.infer<typeof RuleConditionOperator>;
export const RuleConditionSchema = z.object({ field: z.string().min(1), operator: RuleConditionOperator, value: z.unknown(), description: z.string().optional() });
export type RuleCondition = z.infer<typeof RuleConditionSchema>;
export const RuleActionType = z.enum(['create_incident','send_notification','flag_event','escalate_severity','request_approval','generate_report','simulated_quarantine','simulated_containment','log_audit']);
export type RuleActionType = z.infer<typeof RuleActionType>;
export const RuleActionSchema = z.object({ type: RuleActionType, config: z.record(z.unknown()).default({}), requiresApproval: z.boolean().default(true) });
export type RuleAction = z.infer<typeof RuleActionSchema>;
export const RuleSchema = z.object({
  id: z.string().uuid().optional(), name: z.string().min(1).max(256), description: z.string().max(1000).default(''),
  enabled: z.boolean().default(true), conditions: z.array(RuleConditionSchema).min(1),
  conditionLogic: z.enum(['and','or']).default('and'), severity: Severity,
  actions: z.array(RuleActionSchema).min(1), tags: z.array(z.string()).default([]),
  cooldownMinutes: z.number().min(0).default(0), maxMatchesPerHour: z.number().min(0).default(100),
  createdAt: z.string().datetime().optional(), updatedAt: z.string().datetime().optional(),
});
export type Rule = z.infer<typeof RuleSchema>;
export const RuleMatchSchema = z.object({
  ruleId: z.string(), ruleName: z.string(), eventId: z.string(), severity: Severity,
  matchedAt: z.string().datetime(), matchedConditions: z.array(z.string()), actions: z.array(RuleActionSchema),
});
export type RuleMatch = z.infer<typeof RuleMatchSchema>;
