import { z } from 'zod';
import { Severity } from './event';
export const IncidentStatus = z.enum(['open','investigating','contained','resolved','closed']);
export type IncidentStatus = z.infer<typeof IncidentStatus>;
export const IncidentSchema = z.object({
  id: z.string().uuid(), title: z.string().min(1).max(500), description: z.string().max(5000).default(''),
  severity: Severity, status: IncidentStatus, sourceEventId: z.string().optional(),
  riskScore: z.number().min(0).max(100).default(0), aiSummary: z.string().max(2000).default(''),
  assignedUser: z.string().optional(), tags: z.array(z.string()).default([]),
  timeline: z.array(z.object({ timestamp: z.string().datetime(), action: z.string(), user: z.string().default('system'), details: z.string().default('') })).default([]),
  createdAt: z.string().datetime(), updatedAt: z.string().datetime(),
});
export type Incident = z.infer<typeof IncidentSchema>;
export const CreateIncidentSchema = z.object({
  title: z.string().min(1).max(500), description: z.string().max(5000).default(''),
  severity: Severity, sourceEventId: z.string().optional(),
  riskScore: z.number().min(0).max(100).default(0), aiSummary: z.string().max(2000).default(''),
  tags: z.array(z.string()).default([]),
});
export type CreateIncident = z.infer<typeof CreateIncidentSchema>;
