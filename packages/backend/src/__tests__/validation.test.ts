import { describe, it, expect } from 'vitest';
import { validate, validateSafe, sanitizeString, sanitizePayload } from '@aegisflow/shared';
import { z } from 'zod';
describe('Validation', () => {
  const s = z.object({ name: z.string().min(1), count: z.number().min(0) });
  it('validate success', () => { expect(validate(s, { name: 't', count: 5 }).success).toBe(true); });
  it('validate failure', () => { expect(validate(s, { name: '', count: -1 }).success).toBe(false); });
  it('validateSafe no throw', () => { expect(validateSafe(s, 'x').success).toBe(false); });
  it('sanitizeString removes control chars', () => { expect(sanitizeString('a\x00b')).toBe('ab'); });
  it('sanitizePayload nested', () => { const r = sanitizePayload({ x: 'a\x00b', n: { y: 'c\x01d' } }); expect(r.x).toBe('ab'); expect((r.n as any).y).toBe('cd'); });
});
