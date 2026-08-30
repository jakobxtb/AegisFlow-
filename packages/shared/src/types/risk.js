"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RiskAssessmentSchema = exports.RiskFactorSchema = void 0;
const zod_1 = require("zod");
const event_1 = require("./event");
exports.RiskFactorSchema = zod_1.z.object({ name: zod_1.z.string(), weight: zod_1.z.number().min(0).max(1), value: zod_1.z.number().min(0).max(1), description: zod_1.z.string() });
exports.RiskAssessmentSchema = zod_1.z.object({
    eventId: zod_1.z.string(), riskScore: zod_1.z.number().min(0).max(100), severity: event_1.Severity,
    confidence: zod_1.z.number().min(0).max(1), factors: zod_1.z.array(exports.RiskFactorSchema),
    explanation: zod_1.z.string(), assessedAt: zod_1.z.string().datetime(),
});
