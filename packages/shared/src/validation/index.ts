import { ZodSchema, ZodError } from 'zod';
export interface ValidationResult<T> { success: boolean; data?: T; errors?: string[]; }
export function validate<T>(schema: ZodSchema<T>, input: unknown): ValidationResult<T> {
  try { return { success: true, data: schema.parse(input) }; }
  catch (error) { if (error instanceof ZodError) return { success: false, errors: error.errors.map(e => `${e.path.join('.')}: ${e.message}`) }; return { success: false, errors: ['Unknown validation error'] }; }
}
export function validateSafe<T>(schema: ZodSchema<T>, input: unknown): ValidationResult<T> {
  const result = schema.safeParse(input);
  if (result.success) return { success: true, data: result.data };
  return { success: false, errors: result.error.errors.map(e => `${e.path.join('.')}: ${e.message}`) };
}
export function sanitizeString(input: string, maxLength = 10000): string {
  return input.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '').replace(/\{\{.*?\}\}/g, '').slice(0, maxLength);
}
export function sanitizePayload(payload: Record<string, unknown>): Record<string, unknown> {
  const sanitized: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(payload)) {
    const cleanKey = sanitizeString(key, 256);
    if (typeof value === 'string') sanitized[cleanKey] = sanitizeString(value);
    else if (typeof value === 'number' || typeof value === 'boolean') sanitized[cleanKey] = value;
    else if (Array.isArray(value)) sanitized[cleanKey] = value.slice(0, 100).map(v => typeof v === 'string' ? sanitizeString(v) : v);
    else if (value && typeof value === 'object') sanitized[cleanKey] = sanitizePayload(value as Record<string, unknown>);
  }
  return sanitized;
}
