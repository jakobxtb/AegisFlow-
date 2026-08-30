# Architecture

Monorepo with 4 packages:
- **shared**: Types, validation, utilities
- **backend**: Express API + pipeline + engines
- **frontend**: Next.js + Tailwind
- **cli**: Commander.js CLI

Pipeline: Event → Validate → Normalize → Enrich → Rules → Risk → AI → Workflow → Audit
