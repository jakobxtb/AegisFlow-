import { z } from 'zod';
import { Severity } from './event';
export const AIAnalysisSchema = z.object({
  eventId: z.string(), summary: z.string().max(2000),
  classification: z.enum(['benign','suspicious','malicious','unknown','requires_investigation']),
  confidence: z.number().min(0).max(1), severity: Severity,
  indicators: z.array(z.string()).default([]), recommendedActions: z.array(z.string()).default([]),
  reasoning: z.string().max(2000).default(''), analyzedAt: z.string().datetime(),
  provider: z.string(), modelVersion: z.string().default('mock-v1'),
});
export type AIAnalysis = z.infer<typeof AIAnalysisSchema>;
export interface AIProvider {
  readonly name: string;
  readonly isAvailable: boolean;
  analyzeEvent(event: { id: string; type: string; severity?: string; source: string; assetId: string; payload: Record<string, unknown>; tags?: string[] }): Promise<AIAnalysis>;
}
