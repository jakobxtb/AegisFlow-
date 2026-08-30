import { z } from 'zod';
export const AssetType = z.enum(['server','workstation','network_device','database','cloud_instance','container','application','certificate','identity','other']);
export type AssetType = z.infer<typeof AssetType>;
export const AssetCriticality = z.enum(['critical','high','medium','low','unknown']);
export type AssetCriticality = z.infer<typeof AssetCriticality>;
export const AssetSchema = z.object({
  id: z.string().min(1).max(128), name: z.string().min(1).max(256), type: AssetType, criticality: AssetCriticality,
  owner: z.string().max(256).default(''), environment: z.enum(['production','staging','development','unknown']).default('unknown'),
  ipAddress: z.string().optional(), hostname: z.string().optional(), tags: z.array(z.string()).default([]),
  metadata: z.record(z.unknown()).default({}), status: z.enum(['online','offline','unknown']).default('unknown'),
  lastSeen: z.string().datetime().optional(), createdAt: z.string().datetime(), updatedAt: z.string().datetime(),
});
export type Asset = z.infer<typeof AssetSchema>;
