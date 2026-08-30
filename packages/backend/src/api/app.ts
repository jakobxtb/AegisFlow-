import express, { Request, Response } from 'express';
import { EventPipeline } from '../pipeline/eventPipeline';
import { RuleEngine } from '../engines/ruleEngine';
import { RiskEngine } from '../engines/riskEngine';
import { WorkflowEngine } from '../workflow/workflowEngine';
import { AuditLogger } from '../audit/auditLogger';
import { AssetStore } from '../database/assetStore';
import { IncidentStore } from '../incidents/incidentStore';
import { createAIProvider } from '../ai/aiProvider';
import { createEventRoutes } from './routes/events';
import { createIncidentRoutes } from './routes/incidents';
import { createRuleRoutes } from './routes/rules';
import { createWorkflowRoutes } from './routes/workflows';
import { createAuditRoutes } from './routes/audit';
import { createAssetRoutes } from './routes/assets';
import { helmetMiddleware, corsMiddleware, apiRateLimit, eventRateLimit, bodyValidation, requestIdMiddleware } from './middleware/security';
export interface AppContext { pipeline: EventPipeline; ruleEngine: RuleEngine; riskEngine: RiskEngine; workflowEngine: WorkflowEngine; auditLogger: AuditLogger; assetStore: AssetStore; incidentStore: IncidentStore; eventStore: Map<string, any>; }
export function createApp(): { app: express.Application; context: AppContext } {
  const app = express();
  const assetStore = new AssetStore(); const auditLogger = new AuditLogger(); const ruleEngine = new RuleEngine();
  const riskEngine = new RiskEngine(); const workflowEngine = new WorkflowEngine(); const incidentStore = new IncidentStore(); const eventStore = new Map<string, any>();
  const aiProvider = createAIProvider();
  const pipeline = new EventPipeline(ruleEngine, riskEngine, aiProvider, workflowEngine, auditLogger, assetStore);
  const context: AppContext = { pipeline, ruleEngine, riskEngine, workflowEngine, auditLogger, assetStore, incidentStore, eventStore };
  app.use(requestIdMiddleware); app.use(helmetMiddleware); app.use(corsMiddleware);
  app.use(express.json({ limit: '1mb' })); app.use(bodyValidation); app.use(apiRateLimit);
  app.get('/health', (_req: Request, res: Response) => { res.json({ status: 'healthy', version: '1.0.0', uptime: process.uptime(), timestamp: new Date().toISOString() }); });
  app.get('/api', (_req: Request, res: Response) => { res.json({ name: 'AegisFlow API', version: '1.0.0', endpoints: { events: '/api/events', incidents: '/api/incidents', rules: '/api/rules', workflows: '/api/workflows', approvals: '/api/approvals', audit: '/api/audit', assets: '/api/assets', health: '/health' } }); });
  app.use('/api/events', eventRateLimit, createEventRoutes(pipeline, eventStore));
  app.use('/api/incidents', createIncidentRoutes(incidentStore));
  app.use('/api/rules', createRuleRoutes(ruleEngine));
  app.use('/api/workflows', createWorkflowRoutes(workflowEngine));
  app.use('/api/approvals', createWorkflowRoutes(workflowEngine));
  app.use('/api/audit', createAuditRoutes(auditLogger));
  app.use('/api/assets', createAssetRoutes(assetStore));
  app.use((err: Error, _req: Request, res: Response, _next: express.NextFunction) => { console.error('[AegisFlow] Error:', err.message); res.status(500).json({ success: false, error: 'Internal server error' }); });
  return { app, context };
}
