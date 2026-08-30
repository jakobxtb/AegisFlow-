"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateIncidentSchema = exports.IncidentSchema = exports.IncidentStatus = void 0;
const zod_1 = require("zod");
const event_1 = require("./event");
exports.IncidentStatus = zod_1.z.enum(['open', 'investigating', 'contained', 'resolved', 'closed']);
exports.IncidentSchema = zod_1.z.object({
    id: zod_1.z.string().uuid(), title: zod_1.z.string().min(1).max(500), description: zod_1.z.string().max(5000).default(''),
    severity: event_1.Severity, status: exports.IncidentStatus, sourceEventId: zod_1.z.string().optional(),
    riskScore: zod_1.z.number().min(0).max(100).default(0), aiSummary: zod_1.z.string().max(2000).default(''),
    assignedUser: zod_1.z.string().optional(), tags: zod_1.z.array(zod_1.z.string()).default([]),
    timeline: zod_1.z.array(zod_1.z.object({ timestamp: zod_1.z.string().datetime(), action: zod_1.z.string(), user: zod_1.z.string().default('system'), details: zod_1.z.string().default('') })).default([]),
    createdAt: zod_1.z.string().datetime(), updatedAt: zod_1.z.string().datetime(),
});
exports.CreateIncidentSchema = zod_1.z.object({
    title: zod_1.z.string().min(1).max(500), description: zod_1.z.string().max(5000).default(''),
    severity: event_1.Severity, sourceEventId: zod_1.z.string().optional(),
    riskScore: zod_1.z.number().min(0).max(100).default(0), aiSummary: zod_1.z.string().max(2000).default(''),
    tags: zod_1.z.array(zod_1.z.string()).default([]),
});
