"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate = validate;
exports.validateSafe = validateSafe;
exports.sanitizeString = sanitizeString;
exports.sanitizePayload = sanitizePayload;
const zod_1 = require("zod");
function validate(schema, input) {
    try {
        return { success: true, data: schema.parse(input) };
    }
    catch (error) {
        if (error instanceof zod_1.ZodError)
            return { success: false, errors: error.errors.map(e => `${e.path.join('.')}: ${e.message}`) };
        return { success: false, errors: ['Unknown validation error'] };
    }
}
function validateSafe(schema, input) {
    const result = schema.safeParse(input);
    if (result.success)
        return { success: true, data: result.data };
    return { success: false, errors: result.error.errors.map(e => `${e.path.join('.')}: ${e.message}`) };
}
function sanitizeString(input, maxLength = 10000) {
    return input.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '').replace(/\{\{.*?\}\}/g, '').slice(0, maxLength);
}
function sanitizePayload(payload) {
    const sanitized = {};
    for (const [key, value] of Object.entries(payload)) {
        const cleanKey = sanitizeString(key, 256);
        if (typeof value === 'string')
            sanitized[cleanKey] = sanitizeString(value);
        else if (typeof value === 'number' || typeof value === 'boolean')
            sanitized[cleanKey] = value;
        else if (Array.isArray(value))
            sanitized[cleanKey] = value.slice(0, 100).map(v => typeof v === 'string' ? sanitizeString(v) : v);
        else if (value && typeof value === 'object')
            sanitized[cleanKey] = sanitizePayload(value);
    }
    return sanitized;
}
