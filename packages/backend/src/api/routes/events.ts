import { Router, Request, Response } from 'express';
import { EventPipeline } from '../../pipeline/eventPipeline';
export function createEventRoutes(pipeline: EventPipeline, eventStore: Map<string, any>): Router {
  const router = Router();
  router.post('/', async (req: Request, res: Response) => {
    try {
      const result = await pipeline.processEvent(req.body);
      if (!result.valid) return res.status(400).json({ success: false, error: 'Event validation failed', details: result.errors });
      eventStore.set(result.eventId, { ...req.body, id: result.eventId, processedAt: new Date().toISOString(), ...result });
      res.status(201).json({ success: true, data: { eventId: result.eventId, valid: result.valid, normalized: result.normalized, enriched: result.enriched, rulesMatched: result.rulesMatched, riskScore: result.riskScore, aiAnalyzed: result.aiAnalyzed, workflowStarted: result.workflowStarted } });
    } catch { res.status(500).json({ success: false, error: 'Internal processing error' }); }
  });
  router.post('/batch', async (req: Request, res: Response) => {
    const { events } = req.body;
    if (!Array.isArray(events) || events.length === 0) return res.status(400).json({ success: false, error: 'events array required' });
    if (events.length > 100) return res.status(400).json({ success: false, error: 'Max 100 events per batch' });
    const results = [];
    for (const event of events) { const result = await pipeline.processEvent(event); results.push(result); eventStore.set(result.eventId, { ...event, id: result.eventId, ...result }); }
    res.status(201).json({ success: true, data: { processed: results.length, results } });
  });
  router.get('/', (req: Request, res: Response) => {
    const limit = Math.min(parseInt(req.query.limit as string) || 50, 200); const offset = parseInt(req.query.offset as string) || 0;
    const events = Array.from(eventStore.values()).sort((a: any, b: any) => new Date(b.processedAt || 0).getTime() - new Date(a.processedAt || 0).getTime()).slice(offset, offset + limit);
    res.json({ success: true, data: events, total: eventStore.size, limit, offset });
  });
  router.get('/:id', (req: Request, res: Response) => {
    const event = eventStore.get(req.params.id);
    if (!event) return res.status(404).json({ success: false, error: 'Event not found' });
    res.json({ success: true, data: event });
  });
  return router;
}
