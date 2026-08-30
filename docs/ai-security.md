# AegisFlow AI Security

## Overview

AegisFlow uses AI for event classification, threat analysis, and response recommendations. The AI layer is designed to work safely without requiring paid API access.

## AI Provider Architecture

```
Event → Sanitize → Format Prompt → AI Provider → Validate Response → Use Result
```

### MockAIProvider (Default)
- Works offline with no API keys
- Uses deterministic heuristics to classify events
- Produces structured, validated responses

### External Providers
- Optional integration with OpenAI, Anthropic, etc.
- Requires `AEGISFLOW_AI_PROVIDER=openai` and API key
- Same validation applied to all providers

## Prompt Injection Defense

1. **Separation**: System instructions and user content are never mixed
2. **Sanitization**: All event content stripped of control characters and template syntax
3. **Validation**: AI responses validated against strict schema
4. **No Execution**: AI output never directly triggers privileged actions
5. **Review**: AI recommendations always go through human approval

## Response Schema

```typescript
{
  summary: string;        // Brief analysis summary
  classification: string; // Threat classification
  confidence: number;     // 0.0 to 1.0
  recommendedAction: string; // Safe, non-destructive recommendation
  indicators: string[];   // Detected indicators
}
```

## Security Principles

- AI is advisory only — never autonomous
- All AI output treated as untrusted
- Human approval required for any action
- Complete audit trail of AI decisions
