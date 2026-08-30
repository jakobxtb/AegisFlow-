import { z } from 'zod';
import { Severity } from './event';
export const RiskFactorSchema = z.object({ name: z.string(), weight: z.number().min(0).max(1), value: z.number().min(0).max(1), description: z.string() });
export type RiskFactor = z.infer<typeof RiskFactorSchema>;
export const RiskAssessmentSchema = z.object({
  eventId: z.string(), riskScore: z.number().min(0).max(100), severity: Severity,
  confidence: z.number().min(0).max(1), factors: z.array(RiskFactorSchema),
  explanation: z.string(), assessedAt: z.string().datetime(),
});
export type RiskAssessment = z.infer<typeof RiskAssessmentSchema>;
