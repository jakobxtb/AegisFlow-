import { Router, Request, Response } from 'express';
import { AuditLogger } from '../../audit/auditLogger';
export function createAuditRoutes(auditLogger: AuditLogger): Router {
  const router = Router();
  router.get('/', (req: Request, res: Response) => {
    const { action, entityType, entityId, limit, offset, since } = req.query;
    const result = auditLogger.getEntries({ action: action as any, entityType: entityType as any, entityId: entityId as string, limit: parseInt(limit as string) || 50, offset: parseInt(offset as string) || 0, since: since as string });
    res.json({ success: true, ...result });
  });
  router.get('/stats', (_req: Request, res: Response) => { res.json({ success: true, data: auditLogger.getStats() }); });
  return router;
}
