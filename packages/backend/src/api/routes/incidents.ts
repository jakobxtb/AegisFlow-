import { Router, Request, Response } from 'express';
import { IncidentStore } from '../../incidents/incidentStore';
export function createIncidentRoutes(incidentStore: IncidentStore): Router {
  const router = Router();
  router.get('/', (req: Request, res: Response) => {
    const status = req.query.status as any; const severity = req.query.severity as string | undefined;
    const limit = Math.min(parseInt(req.query.limit as string) || 50, 200); const offset = parseInt(req.query.offset as string) || 0;
    const result = incidentStore.getAll({ status, severity, limit, offset });
    res.json({ success: true, ...result, limit, offset });
  });
  router.get('/stats', (_req: Request, res: Response) => { res.json({ success: true, data: incidentStore.getStats() }); });
  router.get('/:id', (req: Request, res: Response) => {
    const incident = incidentStore.getById(req.params.id);
    if (!incident) return res.status(404).json({ success: false, error: 'Incident not found' });
    res.json({ success: true, data: incident });
  });
  router.post('/', (req: Request, res: Response) => {
    try { const incident = incidentStore.create(req.body); res.status(201).json({ success: true, data: incident }); }
    catch (err) { res.status(400).json({ success: false, error: err instanceof Error ? err.message : 'Invalid input' }); }
  });
  router.patch('/:id/status', (req: Request, res: Response) => {
    const { status, user, reason } = req.body;
    const incident = incidentStore.updateStatus(req.params.id, status, user, reason);
    if (!incident) return res.status(404).json({ success: false, error: 'Incident not found' });
    res.json({ success: true, data: incident });
  });
  return router;
}
