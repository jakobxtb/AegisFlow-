import chalk from 'chalk';
export async function showAudit(options: { backend: string; limit?: string }): Promise<void> {
  try {
    const res = await fetch(`${options.backend}/api/audit?limit=${options.limit || '20'}`);
    const data = await res.json() as any;
    const items = data.entries || data.data || [];
    if (items.length === 0) { console.log(chalk.dim('\nNo audit entries found.\n')); return; }
    console.log(chalk.bold.cyan('\n📋 Audit Log (' + items.length + ')\n'));
    for (const item of items.slice(0, 15)) {
      const ts = item.timestamp ? new Date(item.timestamp).toLocaleTimeString() : '';
      console.log(`  ${chalk.dim(ts)}  ${chalk.white(item.action)}  ${chalk.dim(item.actor || 'system')}`);
    }
    console.log();
  } catch { console.log(chalk.red('Error: backend not running at ' + options.backend)); console.log(chalk.yellow('  Start: npm run dev:backend\n')); }
}
