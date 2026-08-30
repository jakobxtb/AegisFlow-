import { v4 as uuidv4 } from 'uuid';
import { IngestedEvent, Rule, RuleCondition, RuleMatch, RuleAction } from '@aegisflow/shared';
import { nowISO } from '@aegisflow/shared';
export class RuleEngine {
  private rules: Map<string, Rule> = new Map();
  private matchCounts: Map<string, number[]> = new Map();
  constructor() { this.loadDefaultRules(); }
  private loadDefaultRules(): void {
    const defaults: Rule[] = [
      { id: 'rule-failed-login', name: 'Repeated Failed Login', description: 'Multiple failed login attempts', enabled: true,
        conditions: [{ field: 'type', operator: 'equals', value: 'login.failed' }, { field: 'payload.attempts', operator: 'gte', value: 3 }],
        conditionLogic: 'and', severity: 'high',
        actions: [{ type: 'create_incident', config: { title: 'Repeated Failed Login' }, requiresApproval: false },
                  { type: 'send_notification', config: { channel: 'security-team' }, requiresApproval: false }],
        tags: ['authentication'], cooldownMinutes: 5, maxMatchesPerHour: 10 },
      { id: 'rule-network-scan', name: 'Network Scan Detected', description: 'Network scanning activity', enabled: true,
        conditions: [{ field: 'type', operator: 'equals', value: 'network.scan_detected' }],
        conditionLogic: 'and', severity: 'medium',
        actions: [{ type: 'create_incident', config: { title: 'Network Scan Detected' }, requiresApproval: false },
                  { type: 'flag_event', config: { flag: 'network-scan' }, requiresApproval: false }],
        tags: ['network'], cooldownMinutes: 10, maxMatchesPerHour: 5 },
      { id: 'rule-critical-asset', name: 'Critical Asset Event', description: 'Events on critical assets', enabled: true,
        conditions: [{ field: 'metadata.assetCriticality', operator: 'equals', value: 'critical' }, { field: 'severity', operator: 'in', value: ['high','critical'] }],
        conditionLogic: 'and', severity: 'critical',
        actions: [{ type: 'escalate_severity', config: { targetSeverity: 'critical' }, requiresApproval: false },
                  { type: 'request_approval', config: { approvers: ['security-lead'] }, requiresApproval: true }],
        tags: ['critical-asset'], cooldownMinutes: 0, maxMatchesPerHour: 50 },
      { id: 'rule-cert-expiring', name: 'Certificate Expiring', description: 'Certificate expiration', enabled: true,
        conditions: [{ field: 'type', operator: 'in', value: ['certificate.expiring','certificate.expired'] }],
        conditionLogic: 'or', severity: 'medium',
        actions: [{ type: 'generate_report', config: { reportType: 'certificate-status' }, requiresApproval: false }],
        tags: ['certificate'], cooldownMinutes: 60, maxMatchesPerHour: 2 },
      { id: 'rule-threat-indicator', name: 'Threat Indicator Match', description: 'Known threat indicators', enabled: true,
        conditions: [{ field: 'type', operator: 'in', value: ['threat.indicator_match','threat.malware_signature','threat.ioc_detected'] }],
        conditionLogic: 'or', severity: 'critical',
        actions: [{ type: 'create_incident', config: { title: 'Threat Indicator Detected' }, requiresApproval: false },
                  { type: 'simulated_containment', config: { scope: 'network-segment' }, requiresApproval: true }],
        tags: ['threat'], cooldownMinutes: 0, maxMatchesPerHour: 100 },
      { id: 'rule-data-exfil', name: 'Data Exfiltration Suspected', description: 'Potential data exfiltration', enabled: true,
        conditions: [{ field: 'type', operator: 'in', value: ['data.exfiltration_suspected','data.unauthorized_access'] }],
        conditionLogic: 'or', severity: 'critical',
        actions: [{ type: 'create_incident', config: { title: 'Data Exfiltration Suspected' }, requiresApproval: false },
                  { type: 'simulated_quarantine', config: { scope: 'endpoint' }, requiresApproval: true }],
        tags: ['data','exfiltration'], cooldownMinutes: 0, maxMatchesPerHour: 50 },
      { id: 'rule-priv-esc', name: 'Privilege Escalation', description: 'Privilege escalation attempt', enabled: true,
        conditions: [{ field: 'type', operator: 'equals', value: 'system.privilege_escalation' }],
        conditionLogic: 'and', severity: 'high',
        actions: [{ type: 'create_incident', config: { title: 'Privilege Escalation Detected' }, requiresApproval: false }],
        tags: ['privilege'], cooldownMinutes: 5, maxMatchesPerHour: 20 },
      { id: 'rule-suspicious-freq', name: 'Suspicious Event Frequency', description: 'High event frequency', enabled: true,
        conditions: [{ field: 'type', operator: 'contains', value: '.' }, { field: 'severity', operator: 'in', value: ['medium','high','critical'] }],
        conditionLogic: 'and', severity: 'medium',
        actions: [{ type: 'flag_event', config: { flag: 'high-frequency' }, requiresApproval: false }],
        tags: ['frequency'], cooldownMinutes: 15, maxMatchesPerHour: 20 },
    ];
    for (const rule of defaults) this.rules.set(rule.id!, { ...rule, createdAt: nowISO(), updatedAt: nowISO() });
  }
  evaluate(event: IngestedEvent): RuleMatch[] {
    const matches: RuleMatch[] = [];
    for (const rule of this.rules.values()) {
      if (!rule.enabled) continue;
      if (rule.cooldownMinutes > 0 && this.isInCooldown(rule.id!, rule.cooldownMinutes)) continue;
      if (rule.maxMatchesPerHour > 0 && this.exceedsRateLimit(rule.id!, rule.maxMatchesPerHour)) continue;
      const matchedConditions = this.evaluateConditions(event, rule);
      if (matchedConditions.length > 0) {
        const shouldMatch = rule.conditionLogic === 'and' ? matchedConditions.length === rule.conditions.length : matchedConditions.length > 0;
        if (shouldMatch) {
          matches.push({ ruleId: rule.id!, ruleName: rule.name, eventId: event.id, severity: rule.severity, matchedAt: nowISO(), matchedConditions, actions: rule.actions });
          this.recordMatch(rule.id!);
        }
      }
    }
    return matches;
  }
  private evaluateConditions(event: IngestedEvent, rule: Rule): string[] {
    const matched: string[] = [];
    for (const condition of rule.conditions) {
      const fieldValue = this.resolveField(event, condition.field);
      if (this.evaluateCondition(fieldValue, condition)) matched.push(condition.description || `${condition.field} ${condition.operator}`);
    }
    return matched;
  }
  private resolveField(obj: any, path: string): unknown {
    let current = obj;
    for (const part of path.split('.')) { if (current == null || typeof current !== 'object') return undefined; current = current[part]; }
    return current;
  }
  private evaluateCondition(fieldValue: unknown, condition: RuleCondition): boolean {
    const { operator, value } = condition;
    switch (operator) {
      case 'equals': return fieldValue === value || String(fieldValue) === String(value);
      case 'not_equals': return fieldValue !== value && String(fieldValue) !== String(value);
      case 'contains': return String(fieldValue).includes(String(value));
      case 'not_contains': return !String(fieldValue).includes(String(value));
      case 'gt': return Number(fieldValue) > Number(value);
      case 'gte': return Number(fieldValue) >= Number(value);
      case 'lt': return Number(fieldValue) < Number(value);
      case 'lte': return Number(fieldValue) <= Number(value);
      case 'regex': try { return new RegExp(String(value)).test(String(fieldValue)); } catch { return false; }
      case 'in': return Array.isArray(value) && value.includes(fieldValue);
      case 'not_in': return Array.isArray(value) && !value.includes(fieldValue);
      case 'exists': return fieldValue !== undefined && fieldValue !== null;
      case 'not_exists': return fieldValue === undefined || fieldValue === null;
      default: return false;
    }
  }
  private isInCooldown(ruleId: string, cooldownMinutes: number): boolean {
    const matches = this.matchCounts.get(ruleId) || [];
    const cutoff = Date.now() - cooldownMinutes * 60 * 1000;
    return matches.some(t => t > cutoff);
  }
  private exceedsRateLimit(ruleId: string, maxPerHour: number): boolean {
    const matches = this.matchCounts.get(ruleId) || [];
    const oneHourAgo = Date.now() - 60 * 60 * 1000;
    return matches.filter(t => t > oneHourAgo).length >= maxPerHour;
  }
  private recordMatch(ruleId: string): void {
    const matches = this.matchCounts.get(ruleId) || [];
    matches.push(Date.now());
    const cutoff = Date.now() - 24 * 60 * 60 * 1000;
    this.matchCounts.set(ruleId, matches.filter(t => t > cutoff));
  }
  getRules(): Rule[] { return Array.from(this.rules.values()); }
  getRule(id: string): Rule | undefined { return this.rules.get(id); }
  createRule(rule: Omit<Rule, 'id'|'createdAt'|'updatedAt'>): Rule {
    const id = uuidv4(); const now = nowISO();
    const newRule: Rule = { ...rule, id, createdAt: now, updatedAt: now };
    this.rules.set(id, newRule);
    return newRule;
  }
  updateRule(id: string, updates: Partial<Rule>): Rule | undefined {
    const existing = this.rules.get(id); if (!existing) return undefined;
    const updated = { ...existing, ...updates, id: existing.id, updatedAt: nowISO() };
    this.rules.set(id, updated); return updated;
  }
  deleteRule(id: string): boolean { return this.rules.delete(id); }
}
