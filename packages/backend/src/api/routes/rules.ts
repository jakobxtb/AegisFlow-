import { Router, Request, Response } from 'express';
import { RuleEngine } from '../../engines/ruleEngine';
export function createRuleRoutes(ruleEngine: RuleEngine): Router {
  const router = Router();
  router.get('/', (_req: Request, res: Response) => { res.json({ success: true, data: ruleEngine.getRules() }); });
  router.get('/:id', (req: Request, res: Response) => { const rule = ruleEngine.getRule(req.params.id); if (!rule) return res.status(404).json({ success: false, error: 'Rule not found' }); res.json({ success: true, data: rule }); });
  router.post('/', (req: Request, res: Response) => { try { const rule = ruleEngine.createRule(req.body); res.status(201).json({ success: true, data: rule }); } catch (err) { res.status(400).json({ success: false, error: err instanceof Error ? err.message : 'Invalid input' }); } });
  router.patch('/:id', (req: Request, res: Response) => { const rule = ruleEngine.updateRule(req.params.id, req.body); if (!rule) return res.status(404).json({ success: false, error: 'Rule not found' }); res.json({ success: true, data: rule }); });
  router.delete('/:id', (req: Request, res: Response) => { const deleted = ruleEngine.deleteRule(req.params.id); if (!deleted) return res.status(404).json({ success: false, error: 'Rule not found' }); res.json({ success: true }); });
  return router;
}
