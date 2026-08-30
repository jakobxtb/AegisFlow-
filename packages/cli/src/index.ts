#!/usr/bin/env node
import { Command } from 'commander';
import { runDemo } from './commands/demo';
import { showEvents } from './commands/events';
import { showIncidents } from './commands/incidents';
import { showRules } from './commands/rules';
import { showWorkflows } from './commands/workflows';
import { showAudit } from './commands/audit';
const program = new Command();
program.name('aegisflow').description('AegisFlow — Defensive Security Automation Platform').version('1.0.0');
program.command('demo').description('Run safe local demo with sample security events').option('-b, --backend <url>', 'Backend URL', 'http://localhost:3001').action(runDemo);
program.command('events').description('List recent security events').option('-b, --backend <url>', 'Backend URL', 'http://localhost:3001').option('-l, --limit <n>', 'Number', '20').action(showEvents);
program.command('incidents').description('List incidents').option('-b, --backend <url>', 'Backend URL', 'http://localhost:3001').option('-s, --status <status>', 'Filter').action(showIncidents);
program.command('rules').description('List active rules').option('-b, --backend <url>', 'Backend URL', 'http://localhost:3001').action(showRules);
program.command('workflows').description('List workflows and approvals').option('-b, --backend <url>', 'Backend URL', 'http://localhost:3001').action(showWorkflows);
program.command('audit').description('Show audit log').option('-b, --backend <url>', 'Backend URL', 'http://localhost:3001').option('-l, --limit <n>', 'Number', '20').action(showAudit);
program.parse();
