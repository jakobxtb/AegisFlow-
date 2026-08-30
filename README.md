# 🛡️ AegisFlow

**Defensive Security Automation Platform**

AegisFlow is an open-source defensive security platform that automates event ingestion, rule-based detection, risk scoring, AI-assisted analysis, human-in-the-loop workflows, incident management, and audit logging.

## Architecture

```
packages/
├── shared/       # Types, validation, utilities (Zod schemas)
├── backend/      # Express API, pipeline, engines, WebSocket
├── frontend/     # Next.js with Tailwind CSS
└── cli/          # Command-line interface with demo mode
```

## Event Pipeline

```
Event → Validation → Normalization → Enrichment → Rules → Risk → AI → Workflow → Audit
```

## Quick Start

```bash
git clone https://github.com/jakobxtb/AegisFlow-.git
cd AegisFlow
npm install

# Start backend (port 3001)
npm run dev -w packages/backend

# Run demo
npx tsx packages/cli/src/index.ts demo
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| POST | `/api/events` | Ingest event |
| GET | `/api/events` | List events |
| GET | `/api/incidents` | List incidents |
| POST | `/api/incidents` | Create incident |
| GET | `/api/rules` | List rules |
| GET | `/api/workflows` | List workflows |
| GET | `/api/approvals/pending` | Pending approvals |
| POST | `/api/approvals/:id/approve` | Approve action |
| POST | `/api/approvals/:id/reject` | Reject action |
| GET | `/api/audit` | Audit log |
| GET | `/api/assets` | List assets |

## CLI Commands

```bash
npx tsx packages/cli/src/index.ts demo        # Run demo
npx tsx packages/cli/src/index.ts events      # List events
npx tsx packages/cli/src/index.ts incidents   # List incidents
npx tsx packages/cli/src/index.ts rules       # List rules
npx tsx packages/cli/src/index.ts workflows   # List workflows
npx tsx packages/cli/src/index.ts audit       # Audit log
```

## Testing

```bash
npm test          # Run all 36 tests
npm run typecheck # Type checking
```

## Docker

```bash
docker compose up --build
```

## Security Features

- **Input validation** via Zod schemas
- **Prompt injection defense** in AI layer
- **Human approval** for privileged actions
- **Audit logging** with sensitive field redaction
- **Rate limiting** on all endpoints
- **Security headers** via Helmet

## License

MIT
