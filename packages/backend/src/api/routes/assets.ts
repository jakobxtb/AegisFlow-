import { Router, Request, Response } from 'express';
import { AssetStore } from '../../database/assetStore';
export function createAssetRoutes(assetStore: AssetStore): Router {
  const router = Router();
  router.get('/', (_req: Request, res: Response) => { res.json({ success: true, data: assetStore.getAssets() }); });
  router.get('/:id', (req: Request, res: Response) => { const asset = assetStore.getAsset(req.params.id); if (!asset) return res.status(404).json({ success: false, error: 'Asset not found' }); res.json({ success: true, data: asset }); });
  router.post('/', (req: Request, res: Response) => {
    const { id, name, type, criticality, environment, owner, tags, metadata } = req.body;
    if (!id || !name || !type) return res.status(400).json({ success: false, error: 'id, name, type required' });
    const asset = assetStore.upsertAsset({ id, name, type, criticality: criticality || 'unknown', environment: environment || 'unknown', owner: owner || '', tags: tags || [], metadata: metadata || {}, status: 'unknown', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
    res.status(201).json({ success: true, data: asset });
  });
  return router;
}
