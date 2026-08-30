import dotenv from 'dotenv'; dotenv.config();
import { createApp } from './api/app';
import { WebSocketServer, WebSocket } from 'ws';
import { createServer } from 'http';
const PORT = parseInt(process.env.AEGISFLOW_PORT || '3001');
const { app, context } = createApp();
const server = createServer(app);
const wss = new WebSocketServer({ server, path: '/ws' });
const clients = new Set<WebSocket>();
wss.on('connection', (ws: WebSocket) => { clients.add(ws); ws.send(JSON.stringify({ type: 'connected', message: 'AegisFlow realtime connected' })); ws.on('close', () => clients.delete(ws)); ws.on('error', () => clients.delete(ws)); });
function broadcast(data: Record<string, unknown>): void { const msg = JSON.stringify(data); for (const c of clients) { if (c.readyState === WebSocket.OPEN) c.send(msg); } }
context.pipeline.on('event:processed', (data: any) => { broadcast({ type: 'event:processed', eventId: data.event?.id, riskScore: data.riskAssessment?.riskScore, severity: data.riskAssessment?.severity, rulesMatched: data.ruleMatches?.length || 0, timestamp: new Date().toISOString() }); });
server.listen(PORT, () => { console.log(`\n🛡️  AegisFlow Backend running on http://localhost:${PORT}`); console.log(`📡 WebSocket: ws://localhost:${PORT}/ws`); console.log(`📋 API: http://localhost:${PORT}/api`); console.log(`💚 Health: http://localhost:${PORT}/health\n`); });
process.on('SIGTERM', () => { wss.close(); server.close(() => process.exit(0)); });
process.on('SIGINT', () => { wss.close(); server.close(() => process.exit(0)); });
