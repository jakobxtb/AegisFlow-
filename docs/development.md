# AegisFlow Development Guide

## Getting Started

```bash
git clone https://github.com/jakobxtb/AegisFlow-.git
cd AegisFlow
npm install
```

## Project Structure

```
AegisFlow/
├── packages/
│   ├── shared/        # Shared types, validation, utils
│   ├── backend/       # Express API, engines, pipeline
│   ├── frontend/      # Next.js web interface
│   └── cli/           # Command-line interface
├── docs/              # Documentation
├── vitest.config.ts   # Test configuration
├── Dockerfile.*       # Docker images
├── docker-compose.yml # Orchestration
└── package.json       # Workspace root
```

## Development Commands

```bash
# Run tests
npm test

# Type-check
npm run typecheck

# Build all packages
npm run build

# Run backend in dev mode
npm run dev:backend

# Run frontend in dev mode
npm run dev:frontend
```

## Adding a New Rule

1. Add rule definition in `packages/backend/src/engines/ruleEngine.ts`
2. Add test in `packages/backend/src/__tests__/ruleEngine.test.ts`
3. Run `npm test` to verify

## Adding a New API Route

1. Create route in `packages/backend/src/api/routes/`
2. Register in `packages/backend/src/api/app.ts`
3. Add tests

## Code Style

- TypeScript strict mode
- Single quotes for strings
- Trailing commas
- 2-space indentation
