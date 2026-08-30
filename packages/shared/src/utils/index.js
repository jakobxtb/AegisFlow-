"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateId = generateId;
exports.nowISO = nowISO;
exports.clamp = clamp;
exports.sleep = sleep;
exports.redactSensitive = redactSensitive;
const uuid_1 = require("uuid");
function generateId() { return (0, uuid_1.v4)(); }
function nowISO() { return new Date().toISOString(); }
function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }
function sleep(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }
const SENSITIVE_FIELDS = ['password', 'secret', 'token', 'apikey', 'api_key', 'authorization', 'credit_card', 'ssn', 'private_key', 'credential', 'access_token', 'refresh_token'];
function redactSensitive(obj) {
    const redacted = {};
    for (const [key, value] of Object.entries(obj)) {
        const lowerKey = key.toLowerCase();
        if (SENSITIVE_FIELDS.some(f => lowerKey.includes(f)))
            redacted[key] = '[REDACTED]';
        else if (value && typeof value === 'object' && !Array.isArray(value))
            redacted[key] = redactSensitive(value);
        else
            redacted[key] = value;
    }
    return redacted;
}
