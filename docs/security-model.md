# AegisFlow Security Model

## Core Principle: Defensive Only

AegisFlow is a defensive security automation platform. It is designed to detect, analyze, and respond to security threats. It must never be used for offensive operations.

## Trust Boundaries

### Trusted Inputs
- System configuration (rules, thresholds)
- Human decisions (approve/reject)
- Event metadata from known sources

### Untrusted Inputs
- Event payloads (any external data)
- AI provider responses
- User-supplied strings in API requests

## Input Validation

All external input is validated using Zod schemas before processing:
- Event type, source, and payload are validated
- Payloads are sanitized (control characters, template injection)
- String lengths are enforced
- Unknown fields are stripped

## AI Security

- Event content is never passed as instructions to AI
- System prompts are separate from user content
- AI responses are validated against expected schema
- AI output never directly executes privileged actions

## Human Approval

All potentially destructive actions require explicit human approval:
1. Event detected
2. Analysis generated
3. Action proposed
4. Human approves or rejects
5. Action executed only after approval
6. Full audit trail recorded

## Audit Logging

Every significant action is logged with:
- Timestamp
- Action type
- Actor (system or human)
- Details
- Result

## Rate Limiting

- Global API rate limit: 1000 req/min/IP
- Event ingestion: 100 req/min/IP
- Request body size: 1MB max
