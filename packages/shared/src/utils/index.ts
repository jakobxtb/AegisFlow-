import { v4 as uuidv4 } from 'uuid';
export function generateId(): string { return uuidv4(); }
export function nowISO(): string { return new Date().toISOString(); }
export function clamp(value: number, min: number, max: number): number { return Math.max(min, Math.min(max, value)); }
export function sleep(ms: number): Promise<void> { return new Promise(resolve => setTimeout(resolve, ms)); }
const SENSITIVE_FIELDS = ['password','secret','token','apikey','api_key','authorization','credit_card','ssn','private_key','credential','access_token','refresh_token'];
export function redactSensitive(obj: Record<string, unknown>): Record<string, unknown> {
  const redacted: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(obj)) {
    const lowerKey = key.toLowerCase();
    if (SENSITIVE_FIELDS.some(f => lowerKey.includes(f))) redacted[key] = '[REDACTED]';
    else if (value && typeof value === 'object' && !Array.isArray(value)) redacted[key] = redactSensitive(value as Record<string, unknown>);
    else redacted[key] = value;
  }
  return redacted;
}
