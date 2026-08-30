import chalk from 'chalk';
export async function showWorkflows(options: { backend: string }): Promise<void> {
  try {
    const res = await fetch(`${options.backend}/api/workflows`);
    const data = await res.json() as any;
    const items = data.workflows || data.data || [];
    if (items.length === 0) { console.log(chalk.dim('\nNo workflows found.\n')); return; }
    console.log(chalk.bold.cyan('\n🔄 Workflows (' + items.length + ')\n'));
    for (const item of items.slice(0, 15)) {
      console.log(`  ${chalk.white(item.title || item.id?.slice(0, 8))}  ${chalk.dim(item.status)}`);
    }
    console.log();
  } catch { console.log(chalk.red('Error: backend not running at ' + options.backend)); console.log(chalk.yellow('  Start: npm run dev:backend\n')); }
}
