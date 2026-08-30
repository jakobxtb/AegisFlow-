# AegisFlow Deployment

## Docker Deployment (Recommended)

```bash
docker compose up --build
```

This starts:
- **Backend** on `http://localhost:3001`
- **Frontend** on `http://localhost:3000`
- **PostgreSQL** on `localhost:5432`
- **Redis** on `localhost:6379`

## Manual Deployment

### Prerequisites
- Node.js >= 18
- npm

### Steps

```bash
# Install dependencies
npm install

# Build shared package
cd packages/shared && npm run build && cd ../..

# Build backend
cd packages/backend && npm run build && cd ../..

# Start backend
node packages/backend/dist/index.js

# In another terminal, start frontend
cd packages/frontend && npm run dev
```

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `AEGISFLOW_PORT` | 3001 | Backend HTTP port |
| `AEGISFLOW_HOST` | 0.0.0.0 | Bind address |
| `AEGISFLOW_AI_PROVIDER` | mock | AI provider (mock/openai) |
| `AEGISFLOW_LOG_LEVEL` | info | Log verbosity |
| `AEGISFLOW_API_KEY` | — | Optional API key |
| `DATABASE_URL` | — | PostgreSQL connection string |
| `REDIS_URL` | — | Redis connection string |
| `NEXT_PUBLIC_API_URL` | — | Frontend API base URL |
