import chalk from 'chalk';
export async function showIncidents(options: { backend: string; status?: string }): Promise<void> {
  try {
    const url = options.status
      ? `${options.backend}/api/incidents?status=${options.status}`
      : `${options.backend}/api/incidents`;
    const res = await fetch(url);
    const data = await res.json() as any;
    const items = data.incidents || data.data || [];
    if (items.length === 0) { console.log(chalk.dim('\nNo incidents found.\n')); return; }
    console.log(chalk.bold.cyan('\n🚨 Incidents (' + items.length + ')\n'));
    for (const item of items.slice(0, 15)) {
      console.log(`  ${chalk.white(item.title || item.id?.slice(0, 8))}  ${chalk.dim(item.severity)}  ${chalk.dim(item.status)}`);
    }
    console.log();
  } catch { console.log(chalk.red('Error: backend not running at ' + options.backend)); console.log(chalk.yellow('  Start: npm run dev:backend\n')); }
}
