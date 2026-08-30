"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssetSchema = exports.AssetCriticality = exports.AssetType = void 0;
const zod_1 = require("zod");
exports.AssetType = zod_1.z.enum(['server', 'workstation', 'network_device', 'database', 'cloud_instance', 'container', 'application', 'certificate', 'identity', 'other']);
exports.AssetCriticality = zod_1.z.enum(['critical', 'high', 'medium', 'low', 'unknown']);
exports.AssetSchema = zod_1.z.object({
    id: zod_1.z.string().min(1).max(128), name: zod_1.z.string().min(1).max(256), type: exports.AssetType, criticality: exports.AssetCriticality,
    owner: zod_1.z.string().max(256).default(''), environment: zod_1.z.enum(['production', 'staging', 'development', 'unknown']).default('unknown'),
    ipAddress: zod_1.z.string().optional(), hostname: zod_1.z.string().optional(), tags: zod_1.z.array(zod_1.z.string()).default([]),
    metadata: zod_1.z.record(zod_1.z.unknown()).default({}), status: zod_1.z.enum(['online', 'offline', 'unknown']).default('unknown'),
    lastSeen: zod_1.z.string().datetime().optional(), createdAt: zod_1.z.string().datetime(), updatedAt: zod_1.z.string().datetime(),
});
