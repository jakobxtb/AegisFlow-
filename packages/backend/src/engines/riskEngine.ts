import { IngestedEvent, RuleMatch, RiskAssessment, RiskFactor, Severity } from '@aegisflow/shared';
import { nowISO, clamp } from '@aegisflow/shared';
export class RiskEngine {
  private eventHistory: Map<string, number[]> = new Map();
  private severityWeights: Record<string, number> = { critical: 1.0, high: 0.8, medium: 0.5, low: 0.3, info: 0.1 };
  private assetCriticalityWeights: Record<string, number> = { critical: 1.0, high: 0.7, medium: 0.4, low: 0.2, unknown: 0.3 };
  assess(event: IngestedEvent, ruleMatches: RuleMatch[]): RiskAssessment {
    const factors: RiskFactor[] = [];
    const severityWeight = this.severityWeights[event.severity || 'info'] || 0.1;
    factors.push({ name: 'event_severity', weight: 0.3, value: severityWeight, description: `Event severity: ${event.severity || 'info'}` });
    const ruleFactorValue = ruleMatches.length > 0 ? Math.min(1.0, ruleMatches.length / 3) : 0;
    factors.push({ name: 'rule_matches', weight: 0.2, value: ruleFactorValue, description: `${ruleMatches.length} rule(s) matched` });
    let maxRuleSeverity = 0;
    for (const match of ruleMatches) { maxRuleSeverity = Math.max(maxRuleSeverity, this.severityWeights[match.severity] || 0); }
    factors.push({ name: 'rule_severity', weight: 0.15, value: maxRuleSeverity, description: `Highest rule severity: ${maxRuleSeverity}` });
    const assetCriticality = (event.metadata.assetCriticality as string) || 'unknown';
    const assetWeight = this.assetCriticalityWeights[assetCriticality] || 0.3;
    factors.push({ name: 'asset_criticality', weight: 0.2, value: assetWeight, description: `Asset: ${assetCriticality}` });
    const frequencyScore = this.calculateFrequencyScore(event.assetId);
    factors.push({ name: 'event_frequency', weight: 0.15, value: frequencyScore, description: `Frequency: ${frequencyScore.toFixed(2)}` });
    let rawScore = 0;
    for (const factor of factors) rawScore += factor.weight * factor.value;
    const riskScore = clamp(Math.round(rawScore * 100), 0, 100);
    const severity = this.scoreToSeverity(riskScore);
    const confidence = this.calculateConfidence(factors, ruleMatches.length);
    const explanation = this.generateExplanation(riskScore, severity, factors, ruleMatches);
    return { eventId: event.id, riskScore, severity, confidence, factors, explanation, assessedAt: nowISO() };
  }
  private calculateFrequencyScore(assetId: string): number {
    const now = Date.now();
    const timestamps = this.eventHistory.get(assetId) || [];
    timestamps.push(now);
    const oneHourAgo = now - 60 * 60 * 1000;
    const recent = timestamps.filter(t => t > oneHourAgo);
    this.eventHistory.set(assetId, recent);
    return clamp(recent.length / 10, 0, 1.0);
  }
  private calculateConfidence(factors: RiskFactor[], ruleCount: number): number {
    const nonZeroFactors = factors.filter(f => f.value > 0).length;
    return clamp(nonZeroFactors / factors.length + Math.min(0.3, ruleCount * 0.1), 0.1, 0.95);
  }
  private scoreToSeverity(score: number): Severity {
    if (score >= 80) return 'critical';
    if (score >= 60) return 'high';
    if (score >= 40) return 'medium';
    if (score >= 20) return 'low';
    return 'info';
  }
  private generateExplanation(score: number, severity: Severity, factors: RiskFactor[], ruleMatches: RuleMatch[]): string {
    const parts: string[] = [`Risk score: ${score}/100 (${severity}).`];
    const highFactors = factors.filter(f => f.value >= 0.5);
    if (highFactors.length > 0) parts.push(`Key contributors: ${highFactors.map(f => f.description).join('; ')}.`);
    if (ruleMatches.length > 0) parts.push(`${ruleMatches.length} rule(s) triggered: ${ruleMatches.map(m => m.ruleName).join(', ')}.`);
    if (score >= 80) parts.push('Immediate attention recommended.');
    else if (score >= 60) parts.push('Investigation recommended.');
    else if (score >= 40) parts.push('Monitor for further activity.');
    return parts.join(' ');
  }
}
