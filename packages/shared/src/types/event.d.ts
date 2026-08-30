import { z } from 'zod';
export declare const SecurityEventType: z.ZodEnum<["login.failed", "login.success", "login.anomalous", "auth.mfa_bypass_attempt", "network.scan_detected", "network.unusual_traffic", "network.connection_outlier", "file.access_sensitive", "file.modification_critical", "file.deletion_mass", "system.service_stop", "system.config_change", "system.privilege_escalation", "vulnerability.detected", "vulnerability.patch_available", "certificate.expiring", "certificate.expired", "certificate.untrusted", "threat.indicator_match", "threat.malware_signature", "threat.ioc_detected", "compliance.baseline_drift", "compliance.policy_violation", "asset.offline", "asset.new_asset", "asset.critical_change", "data.exfiltration_suspected", "data.unauthorized_access", "custom"]>;
export type SecurityEventType = z.infer<typeof SecurityEventType>;
export declare const Severity: z.ZodEnum<["critical", "high", "medium", "low", "info"]>;
export type Severity = z.infer<typeof Severity>;
export declare const EventSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    type: z.ZodEnum<["login.failed", "login.success", "login.anomalous", "auth.mfa_bypass_attempt", "network.scan_detected", "network.unusual_traffic", "network.connection_outlier", "file.access_sensitive", "file.modification_critical", "file.deletion_mass", "system.service_stop", "system.config_change", "system.privilege_escalation", "vulnerability.detected", "vulnerability.patch_available", "certificate.expiring", "certificate.expired", "certificate.untrusted", "threat.indicator_match", "threat.malware_signature", "threat.ioc_detected", "compliance.baseline_drift", "compliance.policy_violation", "asset.offline", "asset.new_asset", "asset.critical_change", "data.exfiltration_suspected", "data.unauthorized_access", "custom"]>;
    timestamp: z.ZodString;
    source: z.ZodString;
    assetId: z.ZodString;
    payload: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    severity: z.ZodOptional<z.ZodEnum<["critical", "high", "medium", "low", "info"]>>;
    tags: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    metadata: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    raw: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    type: "login.failed" | "login.success" | "login.anomalous" | "auth.mfa_bypass_attempt" | "network.scan_detected" | "network.unusual_traffic" | "network.connection_outlier" | "file.access_sensitive" | "file.modification_critical" | "file.deletion_mass" | "system.service_stop" | "system.config_change" | "system.privilege_escalation" | "vulnerability.detected" | "vulnerability.patch_available" | "certificate.expiring" | "certificate.expired" | "certificate.untrusted" | "threat.indicator_match" | "threat.malware_signature" | "threat.ioc_detected" | "compliance.baseline_drift" | "compliance.policy_violation" | "asset.offline" | "asset.new_asset" | "asset.critical_change" | "data.exfiltration_suspected" | "data.unauthorized_access" | "custom";
    timestamp: string;
    source: string;
    assetId: string;
    payload: Record<string, unknown>;
    tags: string[];
    metadata: Record<string, unknown>;
    id?: string | undefined;
    severity?: "critical" | "high" | "medium" | "low" | "info" | undefined;
    raw?: string | undefined;
}, {
    type: "login.failed" | "login.success" | "login.anomalous" | "auth.mfa_bypass_attempt" | "network.scan_detected" | "network.unusual_traffic" | "network.connection_outlier" | "file.access_sensitive" | "file.modification_critical" | "file.deletion_mass" | "system.service_stop" | "system.config_change" | "system.privilege_escalation" | "vulnerability.detected" | "vulnerability.patch_available" | "certificate.expiring" | "certificate.expired" | "certificate.untrusted" | "threat.indicator_match" | "threat.malware_signature" | "threat.ioc_detected" | "compliance.baseline_drift" | "compliance.policy_violation" | "asset.offline" | "asset.new_asset" | "asset.critical_change" | "data.exfiltration_suspected" | "data.unauthorized_access" | "custom";
    timestamp: string;
    source: string;
    assetId: string;
    id?: string | undefined;
    payload?: Record<string, unknown> | undefined;
    severity?: "critical" | "high" | "medium" | "low" | "info" | undefined;
    tags?: string[] | undefined;
    metadata?: Record<string, unknown> | undefined;
    raw?: string | undefined;
}>;
export type SecurityEvent = z.infer<typeof EventSchema>;
export declare const IngestedEventSchema: z.ZodObject<{
    type: z.ZodEnum<["login.failed", "login.success", "login.anomalous", "auth.mfa_bypass_attempt", "network.scan_detected", "network.unusual_traffic", "network.connection_outlier", "file.access_sensitive", "file.modification_critical", "file.deletion_mass", "system.service_stop", "system.config_change", "system.privilege_escalation", "vulnerability.detected", "vulnerability.patch_available", "certificate.expiring", "certificate.expired", "certificate.untrusted", "threat.indicator_match", "threat.malware_signature", "threat.ioc_detected", "compliance.baseline_drift", "compliance.policy_violation", "asset.offline", "asset.new_asset", "asset.critical_change", "data.exfiltration_suspected", "data.unauthorized_access", "custom"]>;
    timestamp: z.ZodString;
    source: z.ZodString;
    assetId: z.ZodString;
    payload: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    severity: z.ZodOptional<z.ZodEnum<["critical", "high", "medium", "low", "info"]>>;
    tags: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    metadata: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    raw: z.ZodOptional<z.ZodString>;
} & {
    id: z.ZodString;
    receivedAt: z.ZodString;
    pipeline: z.ZodObject<{
        validated: z.ZodDefault<z.ZodBoolean>;
        normalized: z.ZodDefault<z.ZodBoolean>;
        enriched: z.ZodDefault<z.ZodBoolean>;
        rulesMatched: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
        riskScore: z.ZodDefault<z.ZodNumber>;
        aiAnalyzed: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        validated: boolean;
        normalized: boolean;
        enriched: boolean;
        rulesMatched: string[];
        riskScore: number;
        aiAnalyzed: boolean;
    }, {
        validated?: boolean | undefined;
        normalized?: boolean | undefined;
        enriched?: boolean | undefined;
        rulesMatched?: string[] | undefined;
        riskScore?: number | undefined;
        aiAnalyzed?: boolean | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    type: "login.failed" | "login.success" | "login.anomalous" | "auth.mfa_bypass_attempt" | "network.scan_detected" | "network.unusual_traffic" | "network.connection_outlier" | "file.access_sensitive" | "file.modification_critical" | "file.deletion_mass" | "system.service_stop" | "system.config_change" | "system.privilege_escalation" | "vulnerability.detected" | "vulnerability.patch_available" | "certificate.expiring" | "certificate.expired" | "certificate.untrusted" | "threat.indicator_match" | "threat.malware_signature" | "threat.ioc_detected" | "compliance.baseline_drift" | "compliance.policy_violation" | "asset.offline" | "asset.new_asset" | "asset.critical_change" | "data.exfiltration_suspected" | "data.unauthorized_access" | "custom";
    id: string;
    timestamp: string;
    source: string;
    assetId: string;
    payload: Record<string, unknown>;
    tags: string[];
    metadata: Record<string, unknown>;
    receivedAt: string;
    pipeline: {
        validated: boolean;
        normalized: boolean;
        enriched: boolean;
        rulesMatched: string[];
        riskScore: number;
        aiAnalyzed: boolean;
    };
    severity?: "critical" | "high" | "medium" | "low" | "info" | undefined;
    raw?: string | undefined;
}, {
    type: "login.failed" | "login.success" | "login.anomalous" | "auth.mfa_bypass_attempt" | "network.scan_detected" | "network.unusual_traffic" | "network.connection_outlier" | "file.access_sensitive" | "file.modification_critical" | "file.deletion_mass" | "system.service_stop" | "system.config_change" | "system.privilege_escalation" | "vulnerability.detected" | "vulnerability.patch_available" | "certificate.expiring" | "certificate.expired" | "certificate.untrusted" | "threat.indicator_match" | "threat.malware_signature" | "threat.ioc_detected" | "compliance.baseline_drift" | "compliance.policy_violation" | "asset.offline" | "asset.new_asset" | "asset.critical_change" | "data.exfiltration_suspected" | "data.unauthorized_access" | "custom";
    id: string;
    timestamp: string;
    source: string;
    assetId: string;
    receivedAt: string;
    pipeline: {
        validated?: boolean | undefined;
        normalized?: boolean | undefined;
        enriched?: boolean | undefined;
        rulesMatched?: string[] | undefined;
        riskScore?: number | undefined;
        aiAnalyzed?: boolean | undefined;
    };
    payload?: Record<string, unknown> | undefined;
    severity?: "critical" | "high" | "medium" | "low" | "info" | undefined;
    tags?: string[] | undefined;
    metadata?: Record<string, unknown> | undefined;
    raw?: string | undefined;
}>;
export type IngestedEvent = z.infer<typeof IngestedEventSchema>;
