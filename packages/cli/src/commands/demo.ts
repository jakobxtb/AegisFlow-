import chalk from 'chalk';
import ora from 'ora';
const DEMO_EVENTS = [
  { type: 'login.failed', timestamp: new Date().toISOString(), source: 'auth-service', assetId: 'srv-app-01', payload: { username: 'admin@example.com', attempts: 7 }, severity: 'high', tags: ['auth'] },
  { type: 'network.scan_detected', timestamp: new Date().toISOString(), source: 'ids-sensor', assetId: 'fw-edge-01', payload: { sourceIp: '10.0.0.55', portsScanned: 1024 }, severity: 'medium', tags: ['network'] },
  { type: 'threat.ioc_detected', timestamp: new Date().toISOString(), source: 'threat-intel', assetId: 'srv-web-01', payload: { indicator: 'bad-domain.example.com', type: 'domain' }, severity: 'critical', tags: ['threat'] },
  { type: 'certificate.expiring', timestamp: new Date().toISOString(), source: 'cert-monitor', assetId: 'cert-api-01', payload: { daysRemaining: 14 }, severity: 'medium', tags: ['cert'] },
  { type: 'data.exfiltration_suspected', timestamp: new Date().toISOString(), source: 'dlp-monitor', assetId: 'srv-app-01', payload: { bytesTransferred: 5368709122 }, severity: 'critical', tags: ['data'] },
  { type: 'system.privilege_escalation', timestamp: new Date().toISOString(), source: 'endpoint-agent', assetId: 'ws-dev-01', payload: { user: 'developer', method: 'sudo' }, severity: 'high', tags: ['privilege'] },
  { type: 'vulnerability.detected', timestamp: new Date().toISOString(), source: 'vuln-scanner', assetId: 'srv-app-01', payload: { cve: 'CVE-2026-1234' }, severity: 'high', tags: ['vuln'] },
  { type: 'file.access_sensitive', timestamp: new Date().toISOString(), source: 'file-monitor', assetId: 'db-primary-01', payload: { file: '/data/secrets.env', user: 'backup-job' }, severity: 'medium', tags: ['file'] },
];
export async function runDemo(options: { backend: string }): Promise<void> {
  console.log(chalk.bold.cyan('\n🛡️  AegisFlow Demo Mode\n'));
  const spinner = ora('Connecting to backend...').start();
  try { const r = await fetch(`${options.backend}/health`); if (!r.ok) throw new Error(); spinner.succeed('Connected'); }
  catch { spinner.fail(`Cannot connect to ${options.backend}`); console.log(chalk.yellow('\n💡 Start the backend: npm run dev:backend\n')); process.exit(1); }
  let ok = 0, fail = 0; const results: any[] = [];
  for (const event of DEMO_EVENTS) {
    const s = ora(`Processing ${event.type}...`).start();
    try { const r = await fetch(`${options.backend}/api/events`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(event) }); const d = await r.json() as any;
    if (d.success) { ok++; results.push({ type: event.type, risk: d.data.riskScore, rules: d.data.rulesMatched?.length || 0 }); s.succeed(`${event.type} → Risk: ${d.data.riskScore}/100 | Rules: ${d.data.rulesMatched?.length || 0}`); }
    else { fail++; s.fail(`${event.type}: ${d.error}`); } } catch { fail++; s.fail(`${event.type}: network error`); }
    await new Promise(r => setTimeout(r, 200));
  }
  console.log(chalk.bold.cyan('\n📊 Demo Summary\n'));
  console.log(`  Events: ${chalk.green(ok)} succeeded, ${chalk.red(fail)} failed`);
  for (const r of results) console.log(`    ${r.type.padEnd(35)} Risk: ${String(r.risk).padStart(3)}/100  Rules: ${r.rules}`);
  console.log(chalk.dim('\n  View: aegisflow events | aegisflow incidents | aegisflow audit\n'));
}
