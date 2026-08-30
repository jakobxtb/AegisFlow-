import { AIAnalysis, AIProvider as IAIProvider } from '@aegisflow/shared';
import { nowISO } from '@aegisflow/shared';
export type AIProvider = IAIProvider;
const INJECTION_PATTERNS = [
  /ignore\s+(all\s+)?previous\s+instructions/i, /you\s+are\s+now\s+(a|an)\s+/i,
  /disregard\s+(all\s+)?prior/i, /system\s*:\s*/i, /\[INST\]/i, /<<SYS>>/i,
  /<\|im_start\|>/i, /\bDAN\b.*\bmode\b/i, /jailbreak/i,
  /override\s+(safety|security)/i, /reveal\s+(your|system)\s+(prompt|instructions)/i,
];
function detectPromptInjection(content: string): boolean { return INJECTION_PATTERNS.some(p => p.test(content)); }
export class MockAIProvider implements IAIProvider {
  readonly name = 'mock-ai'; readonly isAvailable = true;
  async analyzeEvent(event: { id: string; type: string; severity?: string; source: string; assetId: string; payload: Record<string, unknown> }): Promise<AIAnalysis> {
    const eventStr = JSON.stringify(event.payload);
    if (detectPromptInjection(eventStr)) {
      return { eventId: event.id, summary: 'Event payload contains suspicious content patterns. Possible prompt injection attempt.', classification: 'suspicious', confidence: 0.7, severity: 'high', indicators: ['prompt_injection_attempt'], recommendedActions: ['Manually review event payload'], reasoning: 'Event payload matches known injection patterns.', analyzedAt: nowISO(), provider: 'mock-ai', modelVersion: 'mock-v1-security' };
    }
    const a = this.classifyEvent(event);
    return { eventId: event.id, ...a, analyzedAt: nowISO(), provider: 'mock-ai', modelVersion: 'mock-v1' };
  }
  private classifyEvent(event: { type: string; severity?: string; source: string; payload: Record<string, unknown> }) {
    const attempts = (event.payload.attempts as number) || 0;
    if (event.type === 'login.failed' && attempts >= 5) return { summary: `Multiple failed login attempts (${attempts}) from ${event.source}. Pattern consistent with brute-forcing.`, classification: 'malicious' as const, confidence: 0.85, severity: 'high' as const, indicators: ['repeated_authentication_failure'], recommendedActions: ['Lock affected accounts', 'Review source IPs'], reasoning: `${attempts} failed logins exceeds threshold.` };
    if (event.type === 'login.failed') return { summary: `Failed login from ${event.source}.`, classification: 'suspicious' as const, confidence: 0.5, severity: 'medium' as const, indicators: ['authentication_failure'], recommendedActions: ['Monitor for more failures'], reasoning: 'Single failed login within normal parameters.' };
    if (event.type.includes('threat.') || event.type.includes('ioc')) return { summary: `Threat indicator detected from ${event.source}. Matches known malicious patterns.`, classification: 'malicious' as const, confidence: 0.9, severity: 'critical' as const, indicators: ['threat_indicator_match'], recommendedActions: ['Initiate incident response', 'Isolate affected systems'], reasoning: 'High-confidence threat indicator match.' };
    if (event.type.includes('data.exfiltration') || event.type.includes('data.unauthorized')) return { summary: `Potential data exfiltration from ${event.source}.`, classification: 'malicious' as const, confidence: 0.8, severity: 'critical' as const, indicators: ['data_exfiltration'], recommendedActions: ['Investigate data transfer', 'Review access logs'], reasoning: 'Unusual data movement patterns.' };
    if (event.type.includes('network.scan')) return { summary: `Network scanning from ${event.source}.`, classification: 'suspicious' as const, confidence: 0.75, severity: 'medium' as const, indicators: ['network_reconnaissance'], recommendedActions: ['Identify scan source', 'Review firewall logs'], reasoning: 'Network scanning is common precursor to attacks.' };
    if (event.type.includes('privilege_escalation')) return { summary: `Privilege escalation from ${event.source}.`, classification: 'malicious' as const, confidence: 0.85, severity: 'high' as const, indicators: ['privilege_escalation'], recommendedActions: ['Verify authorization', 'Check persistence'], reasoning: 'Unusual privilege elevation.' };
    if (event.type.includes('certificate.')) return { summary: `Certificate issue from ${event.source}.`, classification: 'requires_investigation' as const, confidence: 0.7, severity: 'medium' as const, indicators: ['certificate_issue'], recommendedActions: ['Verify certificate status'], reasoning: 'Certificate issue requires assessment.' };
    if (event.type.includes('vulnerability.')) return { summary: `Vulnerability detected by ${event.source}.`, classification: 'suspicious' as const, confidence: 0.65, severity: 'medium' as const, indicators: ['vulnerability_detected'], recommendedActions: ['Assess vulnerability'], reasoning: 'New vulnerability requires assessment.' };
    return { summary: `Security event '${event.type}' from ${event.source}.`, classification: 'unknown' as const, confidence: 0.4, severity: (event.severity as any) || 'low', indicators: [], recommendedActions: ['Monitor for related events'], reasoning: 'Insufficient data for confident classification.' };
  }
}
export function createAIProvider(): IAIProvider { return new MockAIProvider(); }
