import { ZodSchema } from 'zod';
export interface ValidationResult<T> {
    success: boolean;
    data?: T;
    errors?: string[];
}
export declare function validate<T>(schema: ZodSchema<T>, input: unknown): ValidationResult<T>;
export declare function validateSafe<T>(schema: ZodSchema<T>, input: unknown): ValidationResult<T>;
export declare function sanitizeString(input: string, maxLength?: number): string;
export declare function sanitizePayload(payload: Record<string, unknown>): Record<string, unknown>;
