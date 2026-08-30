import { z } from 'zod';
export declare const RuleConditionOperator: z.ZodEnum<["equals", "not_equals", "contains", "not_contains", "gt", "gte", "lt", "lte", "regex", "in", "not_in", "exists", "not_exists"]>;
export type RuleConditionOperator = z.infer<typeof RuleConditionOperator>;
export declare const RuleConditionSchema: z.ZodObject<{
    field: z.ZodString;
    operator: z.ZodEnum<["equals", "not_equals", "contains", "not_contains", "gt", "gte", "lt", "lte", "regex", "in", "not_in", "exists", "not_exists"]>;
    value: z.ZodUnknown;
    description: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    field: string;
    operator: "equals" | "not_equals" | "contains" | "not_contains" | "gt" | "gte" | "lt" | "lte" | "regex" | "in" | "not_in" | "exists" | "not_exists";
    value?: unknown;
    description?: string | undefined;
}, {
    field: string;
    operator: "equals" | "not_equals" | "contains" | "not_contains" | "gt" | "gte" | "lt" | "lte" | "regex" | "in" | "not_in" | "exists" | "not_exists";
    value?: unknown;
    description?: string | undefined;
}>;
export type RuleCondition = z.infer<typeof RuleConditionSchema>;
export declare const RuleActionType: z.ZodEnum<["create_incident", "send_notification", "flag_event", "escalate_severity", "request_approval", "generate_report", "simulated_quarantine", "simulated_containment", "log_audit"]>;
export type RuleActionType = z.infer<typeof RuleActionType>;
export declare const RuleActionSchema: z.ZodObject<{
    type: z.ZodEnum<["create_incident", "send_notification", "flag_event", "escalate_severity", "request_approval", "generate_report", "simulated_quarantine", "simulated_containment", "log_audit"]>;
    config: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    requiresApproval: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    type: "create_incident" | "send_notification" | "flag_event" | "escalate_severity" | "request_approval" | "generate_report" | "simulated_quarantine" | "simulated_containment" | "log_audit";
    config: Record<string, unknown>;
    requiresApproval: boolean;
}, {
    type: "create_incident" | "send_notification" | "flag_event" | "escalate_severity" | "request_approval" | "generate_report" | "simulated_quarantine" | "simulated_containment" | "log_audit";
    config?: Record<string, unknown> | undefined;
    requiresApproval?: boolean | undefined;
}>;
export type RuleAction = z.infer<typeof RuleActionSchema>;
export declare const RuleSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    name: z.ZodString;
    description: z.ZodDefault<z.ZodString>;
    enabled: z.ZodDefault<z.ZodBoolean>;
    conditions: z.ZodArray<z.ZodObject<{
        field: z.ZodString;
        operator: z.ZodEnum<["equals", "not_equals", "contains", "not_contains", "gt", "gte", "lt", "lte", "regex", "in", "not_in", "exists", "not_exists"]>;
        value: z.ZodUnknown;
        description: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        field: string;
        operator: "equals" | "not_equals" | "contains" | "not_contains" | "gt" | "gte" | "lt" | "lte" | "regex" | "in" | "not_in" | "exists" | "not_exists";
        value?: unknown;
        description?: string | undefined;
    }, {
        field: string;
        operator: "equals" | "not_equals" | "contains" | "not_contains" | "gt" | "gte" | "lt" | "lte" | "regex" | "in" | "not_in" | "exists" | "not_exists";
        value?: unknown;
        description?: string | undefined;
    }>, "many">;
    conditionLogic: z.ZodDefault<z.ZodEnum<["and", "or"]>>;
    severity: z.ZodEnum<["critical", "high", "medium", "low", "info"]>;
    actions: z.ZodArray<z.ZodObject<{
        type: z.ZodEnum<["create_incident", "send_notification", "flag_event", "escalate_severity", "request_approval", "generate_report", "simulated_quarantine", "simulated_containment", "log_audit"]>;
        config: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        requiresApproval: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        type: "create_incident" | "send_notification" | "flag_event" | "escalate_severity" | "request_approval" | "generate_report" | "simulated_quarantine" | "simulated_containment" | "log_audit";
        config: Record<string, unknown>;
        requiresApproval: boolean;
    }, {
        type: "create_incident" | "send_notification" | "flag_event" | "escalate_severity" | "request_approval" | "generate_report" | "simulated_quarantine" | "simulated_containment" | "log_audit";
        config?: Record<string, unknown> | undefined;
        requiresApproval?: boolean | undefined;
    }>, "many">;
    tags: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    cooldownMinutes: z.ZodDefault<z.ZodNumber>;
    maxMatchesPerHour: z.ZodDefault<z.ZodNumber>;
    createdAt: z.ZodOptional<z.ZodString>;
    updatedAt: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    severity: "critical" | "high" | "medium" | "low" | "info";
    tags: string[];
    description: string;
    name: string;
    enabled: boolean;
    conditions: {
        field: string;
        operator: "equals" | "not_equals" | "contains" | "not_contains" | "gt" | "gte" | "lt" | "lte" | "regex" | "in" | "not_in" | "exists" | "not_exists";
        value?: unknown;
        description?: string | undefined;
    }[];
    conditionLogic: "and" | "or";
    actions: {
        type: "create_incident" | "send_notification" | "flag_event" | "escalate_severity" | "request_approval" | "generate_report" | "simulated_quarantine" | "simulated_containment" | "log_audit";
        config: Record<string, unknown>;
        requiresApproval: boolean;
    }[];
    cooldownMinutes: number;
    maxMatchesPerHour: number;
    id?: string | undefined;
    createdAt?: string | undefined;
    updatedAt?: string | undefined;
}, {
    severity: "critical" | "high" | "medium" | "low" | "info";
    name: string;
    conditions: {
        field: string;
        operator: "equals" | "not_equals" | "contains" | "not_contains" | "gt" | "gte" | "lt" | "lte" | "regex" | "in" | "not_in" | "exists" | "not_exists";
        value?: unknown;
        description?: string | undefined;
    }[];
    actions: {
        type: "create_incident" | "send_notification" | "flag_event" | "escalate_severity" | "request_approval" | "generate_report" | "simulated_quarantine" | "simulated_containment" | "log_audit";
        config?: Record<string, unknown> | undefined;
        requiresApproval?: boolean | undefined;
    }[];
    id?: string | undefined;
    tags?: string[] | undefined;
    description?: string | undefined;
    enabled?: boolean | undefined;
    conditionLogic?: "and" | "or" | undefined;
    cooldownMinutes?: number | undefined;
    maxMatchesPerHour?: number | undefined;
    createdAt?: string | undefined;
    updatedAt?: string | undefined;
}>;
export type Rule = z.infer<typeof RuleSchema>;
export declare const RuleMatchSchema: z.ZodObject<{
    ruleId: z.ZodString;
    ruleName: z.ZodString;
    eventId: z.ZodString;
    severity: z.ZodEnum<["critical", "high", "medium", "low", "info"]>;
    matchedAt: z.ZodString;
    matchedConditions: z.ZodArray<z.ZodString, "many">;
    actions: z.ZodArray<z.ZodObject<{
        type: z.ZodEnum<["create_incident", "send_notification", "flag_event", "escalate_severity", "request_approval", "generate_report", "simulated_quarantine", "simulated_containment", "log_audit"]>;
        config: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        requiresApproval: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        type: "create_incident" | "send_notification" | "flag_event" | "escalate_severity" | "request_approval" | "generate_report" | "simulated_quarantine" | "simulated_containment" | "log_audit";
        config: Record<string, unknown>;
        requiresApproval: boolean;
    }, {
        type: "create_incident" | "send_notification" | "flag_event" | "escalate_severity" | "request_approval" | "generate_report" | "simulated_quarantine" | "simulated_containment" | "log_audit";
        config?: Record<string, unknown> | undefined;
        requiresApproval?: boolean | undefined;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    severity: "critical" | "high" | "medium" | "low" | "info";
    actions: {
        type: "create_incident" | "send_notification" | "flag_event" | "escalate_severity" | "request_approval" | "generate_report" | "simulated_quarantine" | "simulated_containment" | "log_audit";
        config: Record<string, unknown>;
        requiresApproval: boolean;
    }[];
    ruleId: string;
    ruleName: string;
    eventId: string;
    matchedAt: string;
    matchedConditions: string[];
}, {
    severity: "critical" | "high" | "medium" | "low" | "info";
    actions: {
        type: "create_incident" | "send_notification" | "flag_event" | "escalate_severity" | "request_approval" | "generate_report" | "simulated_quarantine" | "simulated_containment" | "log_audit";
        config?: Record<string, unknown> | undefined;
        requiresApproval?: boolean | undefined;
    }[];
    ruleId: string;
    ruleName: string;
    eventId: string;
    matchedAt: string;
    matchedConditions: string[];
}>;
export type RuleMatch = z.infer<typeof RuleMatchSchema>;
