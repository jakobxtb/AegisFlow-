import { z } from 'zod';
export declare const RiskFactorSchema: z.ZodObject<{
    name: z.ZodString;
    weight: z.ZodNumber;
    value: z.ZodNumber;
    description: z.ZodString;
}, "strip", z.ZodTypeAny, {
    value: number;
    description: string;
    name: string;
    weight: number;
}, {
    value: number;
    description: string;
    name: string;
    weight: number;
}>;
export type RiskFactor = z.infer<typeof RiskFactorSchema>;
export declare const RiskAssessmentSchema: z.ZodObject<{
    eventId: z.ZodString;
    riskScore: z.ZodNumber;
    severity: z.ZodEnum<["critical", "high", "medium", "low", "info"]>;
    confidence: z.ZodNumber;
    factors: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        weight: z.ZodNumber;
        value: z.ZodNumber;
        description: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        value: number;
        description: string;
        name: string;
        weight: number;
    }, {
        value: number;
        description: string;
        name: string;
        weight: number;
    }>, "many">;
    explanation: z.ZodString;
    assessedAt: z.ZodString;
}, "strip", z.ZodTypeAny, {
    severity: "critical" | "high" | "medium" | "low" | "info";
    riskScore: number;
    eventId: string;
    confidence: number;
    factors: {
        value: number;
        description: string;
        name: string;
        weight: number;
    }[];
    explanation: string;
    assessedAt: string;
}, {
    severity: "critical" | "high" | "medium" | "low" | "info";
    riskScore: number;
    eventId: string;
    confidence: number;
    factors: {
        value: number;
        description: string;
        name: string;
        weight: number;
    }[];
    explanation: string;
    assessedAt: string;
}>;
export type RiskAssessment = z.infer<typeof RiskAssessmentSchema>;
