"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AIAnalysisSchema = void 0;
const zod_1 = require("zod");
const event_1 = require("./event");
exports.AIAnalysisSchema = zod_1.z.object({
    eventId: zod_1.z.string(), summary: zod_1.z.string().max(2000),
    classification: zod_1.z.enum(['benign', 'suspicious', 'malicious', 'unknown', 'requires_investigation']),
    confidence: zod_1.z.number().min(0).max(1), severity: event_1.Severity,
    indicators: zod_1.z.array(zod_1.z.string()).default([]), recommendedActions: zod_1.z.array(zod_1.z.string()).default([]),
    reasoning: zod_1.z.string().max(2000).default(''), analyzedAt: zod_1.z.string().datetime(),
    provider: zod_1.z.string(), modelVersion: zod_1.z.string().default('mock-v1'),
});
