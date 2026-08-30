"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IngestedEventSchema = exports.EventSchema = exports.Severity = exports.SecurityEventType = void 0;
const zod_1 = require("zod");
exports.SecurityEventType = zod_1.z.enum([
    'login.failed', 'login.success', 'login.anomalous', 'auth.mfa_bypass_attempt',
    'network.scan_detected', 'network.unusual_traffic', 'network.connection_outlier',
    'file.access_sensitive', 'file.modification_critical', 'file.deletion_mass',
    'system.service_stop', 'system.config_change', 'system.privilege_escalation',
    'vulnerability.detected', 'vulnerability.patch_available',
    'certificate.expiring', 'certificate.expired', 'certificate.untrusted',
    'threat.indicator_match', 'threat.malware_signature', 'threat.ioc_detected',
    'compliance.baseline_drift', 'compliance.policy_violation',
    'asset.offline', 'asset.new_asset', 'asset.critical_change',
    'data.exfiltration_suspected', 'data.unauthorized_access', 'custom',
]);
exports.Severity = zod_1.z.enum(['critical', 'high', 'medium', 'low', 'info']);
exports.EventSchema = zod_1.z.object({
    id: zod_1.z.string().uuid().optional(),
    type: exports.SecurityEventType,
    timestamp: zod_1.z.string().datetime(),
    source: zod_1.z.string().min(1).max(256),
    assetId: zod_1.z.string().min(1).max(128),
    payload: zod_1.z.record(zod_1.z.unknown()).default({}),
    severity: exports.Severity.optional(),
    tags: zod_1.z.array(zod_1.z.string()).default([]),
    metadata: zod_1.z.record(zod_1.z.unknown()).default({}),
    raw: zod_1.z.string().max(100000).optional(),
});
exports.IngestedEventSchema = exports.EventSchema.extend({
    id: zod_1.z.string().uuid(),
    receivedAt: zod_1.z.string().datetime(),
    pipeline: zod_1.z.object({
        validated: zod_1.z.boolean().default(false),
        normalized: zod_1.z.boolean().default(false),
        enriched: zod_1.z.boolean().default(false),
        rulesMatched: zod_1.z.array(zod_1.z.string()).default([]),
        riskScore: zod_1.z.number().min(0).max(100).default(0),
        aiAnalyzed: zod_1.z.boolean().default(false),
    }),
});
