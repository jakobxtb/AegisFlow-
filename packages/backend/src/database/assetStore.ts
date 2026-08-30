import { Asset } from '@aegisflow/shared';
import { nowISO } from '@aegisflow/shared';
export class AssetStore {
  private assets: Map<string, Asset> = new Map();
  constructor() {
    const defaults: Asset[] = [
      { id: 'srv-web-01', name: 'Web Server 01', type: 'server', criticality: 'high', environment: 'production', status: 'online', owner: 'ops-team', tags: ['web'], metadata: {}, lastSeen: nowISO(), createdAt: nowISO(), updatedAt: nowISO() },
      { id: 'srv-app-01', name: 'Application Server 01', type: 'server', criticality: 'critical', environment: 'production', status: 'online', owner: 'dev-team', tags: ['app'], metadata: {}, lastSeen: nowISO(), createdAt: nowISO(), updatedAt: nowISO() },
      { id: 'db-primary-01', name: 'Primary Database', type: 'database', criticality: 'critical', environment: 'production', status: 'online', owner: 'dba-team', tags: ['db'], metadata: {}, lastSeen: nowISO(), createdAt: nowISO(), updatedAt: nowISO() },
      { id: 'fw-edge-01', name: 'Edge Firewall', type: 'network_device', criticality: 'critical', environment: 'production', status: 'online', owner: 'netops', tags: ['firewall'], metadata: {}, lastSeen: nowISO(), createdAt: nowISO(), updatedAt: nowISO() },
      { id: 'ws-dev-01', name: 'Developer Workstation', type: 'workstation', criticality: 'low', environment: 'development', status: 'online', owner: 'dev-team', tags: ['ws'], metadata: {}, lastSeen: nowISO(), createdAt: nowISO(), updatedAt: nowISO() },
      { id: 'cloud-ecs-01', name: 'Cloud ECS Cluster', type: 'cloud_instance', criticality: 'high', environment: 'production', status: 'online', owner: 'platform-team', tags: ['cloud'], metadata: {}, lastSeen: nowISO(), createdAt: nowISO(), updatedAt: nowISO() },
      { id: 'cert-api-01', name: 'API Certificate', type: 'certificate', criticality: 'high', environment: 'production', status: 'online', owner: 'security-team', tags: ['cert'], metadata: { expiresAt: '2026-12-31T23:59:59Z' }, lastSeen: nowISO(), createdAt: nowISO(), updatedAt: nowISO() },
      { id: 'idp-main', name: 'Main Identity Provider', type: 'identity', criticality: 'critical', environment: 'production', status: 'online', owner: 'security-team', tags: ['idp'], metadata: {}, lastSeen: nowISO(), createdAt: nowISO(), updatedAt: nowISO() },
    ];
    for (const asset of defaults) this.assets.set(asset.id, asset);
  }
  getAsset(id: string): Asset | undefined { return this.assets.get(id); }
  getAssets(): Asset[] { return Array.from(this.assets.values()); }
  upsertAsset(asset: Asset): Asset { this.assets.set(asset.id, { ...asset, updatedAt: nowISO() }); return this.assets.get(asset.id)!; }
}
