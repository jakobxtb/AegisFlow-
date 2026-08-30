# Threat Model

## Threats
1. Malicious event payload → Zod validation + sanitization
2. Prompt injection via events → Pattern detection + content separation
3. API abuse → Rate limiting
4. Unauthorized actions → Human approval workflow
5. Data leakage → Sensitive field redaction in logs
