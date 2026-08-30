import { z } from 'zod';
export declare const IncidentStatus: z.ZodEnum<["open", "investigating", "contained", "resolved", "closed"]>;
export type IncidentStatus = z.infer<typeof IncidentStatus>;
export declare const IncidentSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    description: z.ZodDefault<z.ZodString>;
    severity: z.ZodEnum<["critical", "high", "medium", "low", "info"]>;
    status: z.ZodEnum<["open", "investigating", "contained", "resolved", "closed"]>;
    sourceEventId: z.ZodOptional<z.ZodString>;
    riskScore: z.ZodDefault<z.ZodNumber>;
    aiSummary: z.ZodDefault<z.ZodString>;
    assignedUser: z.ZodOptional<z.ZodString>;
    tags: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    timeline: z.ZodDefault<z.ZodArray<z.ZodObject<{
        timestamp: z.ZodString;
        action: z.ZodString;
        user: z.ZodDefault<z.ZodString>;
        details: z.ZodDefault<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        timestamp: string;
        action: string;
        user: string;
        details: string;
    }, {
        timestamp: string;
        action: string;
        user?: string | undefined;
        details?: string | undefined;
    }>, "many">>;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
}, "strip", z.ZodTypeAny, {
    status: "open" | "investigating" | "contained" | "resolved" | "closed";
    id: string;
    severity: "critical" | "high" | "medium" | "low" | "info";
    tags: string[];
    riskScore: number;
    description: string;
    createdAt: string;
    updatedAt: string;
    title: string;
    aiSummary: string;
    timeline: {
        timestamp: string;
        action: string;
        user: string;
        details: string;
    }[];
    sourceEventId?: string | undefined;
    assignedUser?: string | undefined;
}, {
    status: "open" | "investigating" | "contained" | "resolved" | "closed";
    id: string;
    severity: "critical" | "high" | "medium" | "low" | "info";
    createdAt: string;
    updatedAt: string;
    title: string;
    tags?: string[] | undefined;
    riskScore?: number | undefined;
    description?: string | undefined;
    sourceEventId?: string | undefined;
    aiSummary?: string | undefined;
    assignedUser?: string | undefined;
    timeline?: {
        timestamp: string;
        action: string;
        user?: string | undefined;
        details?: string | undefined;
    }[] | undefined;
}>;
export type Incident = z.infer<typeof IncidentSchema>;
export declare const CreateIncidentSchema: z.ZodObject<{
    title: z.ZodString;
    description: z.ZodDefault<z.ZodString>;
    severity: z.ZodEnum<["critical", "high", "medium", "low", "info"]>;
    sourceEventId: z.ZodOptional<z.ZodString>;
    riskScore: z.ZodDefault<z.ZodNumber>;
    aiSummary: z.ZodDefault<z.ZodString>;
    tags: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    severity: "critical" | "high" | "medium" | "low" | "info";
    tags: string[];
    riskScore: number;
    description: string;
    title: string;
    aiSummary: string;
    sourceEventId?: string | undefined;
}, {
    severity: "critical" | "high" | "medium" | "low" | "info";
    title: string;
    tags?: string[] | undefined;
    riskScore?: number | undefined;
    description?: string | undefined;
    sourceEventId?: string | undefined;
    aiSummary?: string | undefined;
}>;
export type CreateIncident = z.infer<typeof CreateIncidentSchema>;
