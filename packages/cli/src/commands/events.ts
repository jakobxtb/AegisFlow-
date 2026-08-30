import chalk from 'chalk';
export async function showEvents(options: { backend: string; limit?: string }): Promise<void> {
  try {
    const res = await fetch(`${options.backend}/api/events?limit=${options.limit || '20'}`);
    const data = await res.json() as any;
    const items = data.events || data.data || [];
    if (items.length === 0) { console.log(chalk.dim('\nNo events found.\n')); return; }
    console.log(chalk.bold.cyan('\n📋 Events (' + items.length + ')\n'));
    for (const item of items.slice(0, 15)) {
      const name = item.type || item.id?.slice(0, 8) || '-';
      const detail = `${item.source || ''} | ${item.severity || ''} | risk: ${item.riskScore ?? '?'}`;
      console.log('  ' + String(name).slice(0, 40).padEnd(42) + chalk.dim(detail));
    }
    console.log();
  } catch { console.log(chalk.red('Error: backend not running at ' + options.backend)); console.log(chalk.yellow('  Start: npm run dev:backend\n')); }
}
