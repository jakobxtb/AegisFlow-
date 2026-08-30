# AegisFlow Rule Engine

## Overview

The rule engine matches incoming events against a set of configurable detection rules. Each rule evaluates event properties and context to determine if an alert should be generated.

## Rule Structure

```typescript
interface Rule {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  severity: 'low' | 'medium' | 'high' | 'critical';
  conditions: RuleCondition[];
  actions: string[];
}
```

## Built-in Rules

### Repeated Failed Login
- **Trigger**: 5+ failed login attempts within 10 minutes
- **Severity**: high
- **Action**: create_incident, request_approval

### Suspicious Event Frequency
- **Trigger**: 50+ events from same source in 1 hour
- **Severity**: medium
- **Action**: create_incident

### High-Risk Asset Alert
- **Trigger**: Any event on a critical asset
- **Severity**: medium
- **Action**: create_incident, notify

### Known Malicious Indicator
- **Trigger**: Event payload contains known IoC patterns
- **Severity**: critical
- **Action**: create_incident, request_approval

### Expiring Certificate
- **Trigger**: Certificate expiry within 30 days
- **Severity**: medium
- **Action**: create_incident, notify

### Repeated Security Finding
- **Trigger**: Same finding type 3+ times in 24 hours
- **Severity**: medium
- **Action**: create_incident

## Condition Evaluation

Each condition checks:
- **Field**: The event field to evaluate (e.g., `type`, `payload.attempts`)
- **Operator**: `equals`, `contains`, `gt`, `lt`, `gte`, `lte`, `matches`
- **Value**: The value to compare against
- **Window**: Optional time window for frequency-based rules
