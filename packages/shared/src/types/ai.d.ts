import { z } from 'zod';
export declare const AIAnalysisSchema: z.ZodObject<{
    eventId: z.ZodString;
    summary: z.ZodString;
    classification: z.ZodEnum<["benign", "suspicious", "malicious", "unknown", "requires_investigation"]>;
    confidence: z.ZodNumber;
    severity: z.ZodEnum<["critical", "high", "medium", "low", "info"]>;
    indicators: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    recommendedActions: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    reasoning: z.ZodDefault<z.ZodString>;
    analyzedAt: z.ZodString;
    provider: z.ZodString;
    modelVersion: z.ZodDefault<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    severity: "critical" | "high" | "medium" | "low" | "info";
    eventId: string;
    confidence: number;
    summary: string;
    classification: "unknown" | "benign" | "suspicious" | "malicious" | "requires_investigation";
    indicators: string[];
    recommendedActions: string[];
    reasoning: string;
    analyzedAt: string;
    provider: string;
    modelVersion: string;
}, {
    severity: "critical" | "high" | "medium" | "low" | "info";
    eventId: string;
    confidence: number;
    summary: string;
    classification: "unknown" | "benign" | "suspicious" | "malicious" | "requires_investigation";
    analyzedAt: string;
    provider: string;
    indicators?: string[] | undefined;
    recommendedActions?: string[] | undefined;
    reasoning?: string | undefined;
    modelVersion?: string | undefined;
}>;
export type AIAnalysis = z.infer<typeof AIAnalysisSchema>;
export interface AIProvider {
    readonly name: string;
    readonly isAvailable: boolean;
    analyzeEvent(event: {
        id: string;
        type: string;
        severity?: string;
        source: string;
        assetId: string;
        payload: Record<string, unknown>;
        tags?: string[];
    }): Promise<AIAnalysis>;
}
