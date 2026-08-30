import { Router, Request, Response } from 'express';
import { WorkflowEngine } from '../../workflow/workflowEngine';
export function createWorkflowRoutes(workflowEngine: WorkflowEngine): Router {
  const router = Router();
  router.get('/', (_req: Request, res: Response) => { res.json({ success: true, data: workflowEngine.getWorkflows() }); });
  router.get('/:id', (req: Request, res: Response) => { const wf = workflowEngine.getWorkflow(req.params.id); if (!wf) return res.status(404).json({ success: false, error: 'Workflow not found' }); res.json({ success: true, data: wf }); });
  router.get('/approvals', (_req: Request, res: Response) => { res.json({ success: true, data: workflowEngine.getApprovalRequests() }); });
  router.get('/approvals/pending', (_req: Request, res: Response) => { res.json({ success: true, data: workflowEngine.getPendingApprovals() }); });
  router.post('/approvals/:id/approve', async (req: Request, res: Response) => {
    const { user, reason } = req.body;
    const result = await workflowEngine.approveRequest(req.params.id, user || 'operator', reason);
    if (!result) return res.status(404).json({ success: false, error: 'Not found or already decided' });
    res.json({ success: true, data: result });
  });
  router.post('/approvals/:id/reject', async (req: Request, res: Response) => {
    const { user, reason } = req.body;
    const result = await workflowEngine.rejectRequest(req.params.id, user || 'operator', reason);
    if (!result) return res.status(404).json({ success: false, error: 'Not found or already decided' });
    res.json({ success: true, data: result });
  });
  return router;
}
