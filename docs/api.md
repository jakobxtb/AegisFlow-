# AegisFlow API Documentation

## Base URL

```
http://localhost:3001
```

## Authentication

Currently, AegisFlow operates in local/trusted mode. No API keys required.

## Endpoints

### Health Check

```
GET /health
```

Response:
```json
{
  "status": "healthy",
  "version": "1.0.0",
  "uptime": 123.456,
  "timestamp": "2026-08-30T12:00:00Z"
}
```

### API Index

```
GET /api
```

Returns a list of all available endpoints.

---

### Events

#### Ingest Event

```
POST /api/events
```

Request body:
```json
{
  "type": "login.failed",
  "timestamp": "2026-08-30T12:00:00Z",
  "source": "auth-service",
  "assetId": "srv-01",
  "payload": {
    "username": "user@example.com",
    "attempts": 5
  }
}
```

Response:
```json
{
  "success": true,
  "event": { "id": "...", "type": "login.failed", ... },
  "riskScore": 75,
  "severity": "high",
  "ruleMatches": [...],
  "aiAnalysis": { "summary": "...", "classification": "...", "confidence": 0.85 },
  "workflow": { "id": "...", "status": "pending_approval" }
}
```

#### List Events

```
GET /api/events?limit=50
```

---

### Incidents

```
GET /api/incidents
GET /api/incidents?status=open
```

---

### Rules

```
GET /api/rules
```

Returns all configured detection rules.

---

### Workflows

```
GET /api/workflows
POST /api/workflows/:id/approve
POST /api/workflows/:id/reject
```

---

### Audit Log

```
GET /api/audit?limit=100
```

---

### Assets

```
GET /api/assets
```

---

## WebSocket

```
ws://localhost:3001/ws
```

Real-time events broadcast when new events are processed:

```json
{
  "type": "event:processed",
  "eventId": "...",
  "riskScore": 75,
  "severity": "high",
  "rulesMatched": 2,
  "timestamp": "..."
}
```

## Rate Limits

- Event ingestion: 100 requests/minute per IP
- API endpoints: 1000 requests/minute per IP
- Body size limit: 1MB
