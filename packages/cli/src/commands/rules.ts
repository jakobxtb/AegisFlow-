import chalk from 'chalk';
export async function showRules(options: { backend: string }): Promise<void> {
  try {
    const res = await fetch(`${options.backend}/api/rules`);
    const data = await res.json() as any;
    const items = data.rules || data.data || [];
    if (items.length === 0) { console.log(chalk.dim('\nNo rules found.\n')); return; }
    console.log(chalk.bold.cyan('\n📏 Rules (' + items.length + ')\n'));
    for (const item of items.slice(0, 15)) {
      console.log(`  ${chalk.white(item.name)}  ${chalk.dim(item.severity)}  ${item.enabled !== false ? chalk.green('active') : chalk.dim('disabled')}`);
    }
    console.log();
  } catch { console.log(chalk.red('Error: backend not running at ' + options.backend)); console.log(chalk.yellow('  Start: npm run dev:backend\n')); }
}
