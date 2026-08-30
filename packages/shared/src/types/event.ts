import { z } from 'zod';
export const SecurityEventType = z.enum([
  'login.failed','login.success','login.anomalous','auth.mfa_bypass_attempt',
  'network.scan_detected','network.unusual_traffic','network.connection_outlier',
  'file.access_sensitive','file.modification_critical','file.deletion_mass',
  'system.service_stop','system.config_change','system.privilege_escalation',
  'vulnerability.detected','vulnerability.patch_available',
  'certificate.expiring','certificate.expired','certificate.untrusted',
  'threat.indicator_match','threat.malware_signature','threat.ioc_detected',
  'compliance.baseline_drift','compliance.policy_violation',
  'asset.offline','asset.new_asset','asset.critical_change',
  'data.exfiltration_suspected','data.unauthorized_access','custom',
]);
export type SecurityEventType = z.infer<typeof SecurityEventType>;
export const Severity = z.enum(['critical','high','medium','low','info']);
export type Severity = z.infer<typeof Severity>;
export const EventSchema = z.object({
  id: z.string().uuid().optional(),
  type: SecurityEventType,
  timestamp: z.string().datetime(),
  source: z.string().min(1).max(256),
  assetId: z.string().min(1).max(128),
  payload: z.record(z.unknown()).default({}),
  severity: Severity.optional(),
  tags: z.array(z.string()).default([]),
  metadata: z.record(z.unknown()).default({}),
  raw: z.string().max(100000).optional(),
});
export type SecurityEvent = z.infer<typeof EventSchema>;
export const IngestedEventSchema = EventSchema.extend({
  id: z.string().uuid(),
  receivedAt: z.string().datetime(),
  pipeline: z.object({
    validated: z.boolean().default(false),
    normalized: z.boolean().default(false),
    enriched: z.boolean().default(false),
    rulesMatched: z.array(z.string()).default([]),
    riskScore: z.number().min(0).max(100).default(0),
    aiAnalyzed: z.boolean().default(false),
  }),
});
export type IngestedEvent = z.infer<typeof IngestedEventSchema>;
