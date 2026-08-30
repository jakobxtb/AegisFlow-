# Contributing to AegisFlow

1. Fork and clone
2. `npm install && npm run build -w packages/shared`
3. Create feature branch
4. Make changes with tests
5. `npm test` — all 36 tests must pass
6. Submit PR

Guidelines:
- Defensive security only
- Validate all input with Zod
- Write tests for new features
- Keep files focused
