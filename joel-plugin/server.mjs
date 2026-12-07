// The history MCP server (stdio, newline-delimited JSON-RPC): one tool, search_history, BM25 over the turns the
// plugin archived at each compaction, returned in rank order with each turn's time and its neighbours.
import { createInterface } from 'node:readline';
import { bm25, loadArchive } from './lib.mjs';

const send = (message) => process.stdout.write(JSON.stringify({ jsonrpc: '2.0', ...message }) + '\n');
const TOOL = {
  name: 'search_history',
  description: 'Search this session\'s earlier conversation, including everything compacted out of the context window. Use it when unsure of a requirement, a constraint or a decision, when the user refers to something earlier, or before changing something an earlier decision may cover.',
  inputSchema: {
    type: 'object',
    properties: {
      query: { type: 'string', description: 'What to look for: words, file names, function names' },
      k: { type: 'number', description: 'How many turns, default 5' },
      include_tool_results: { type: 'boolean', description: 'Also search tool output (untrusted); default false' },
    },
    required: ['query'],
  },
};

createInterface({ input: process.stdin }).on('line', (line) => {
  let request;
  try { request = JSON.parse(line); } catch { return; }
  const { id, method, params } = request;
  if (id === undefined) return; // notifications
  if (method === 'initialize') return send({ id, result: { protocolVersion: params?.protocolVersion ?? '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'history', version: '0.1.0' } } });
  if (method === 'ping') return send({ id, result: {} });
  if (method === 'tools/list') return send({ id, result: { tools: [TOOL] } });
  if (method === 'tools/call' && params?.name === 'search_history') {
    const archive = loadArchive();
    const docs = archive.filter((t) => params.arguments?.include_tool_results || t.role !== 'tool');
    const hits = bm25(docs, params.arguments?.query ?? '', Math.min(Number(params.arguments?.k ?? 5), 10));
    const text = hits.length
      ? hits.map(({ doc }, rank) => {
          const at = archive.findIndex((t) => t.id === doc.id);
          const around = [archive[at - 1], archive[at + 1]].filter(Boolean).map((t) => `    (${t.role}) ${t.text.replace(/\s+/g, ' ').slice(0, 300)}`).join('\n');
          return `${rank + 1}. [${doc.at}] ${doc.role}${doc.role === 'tool' ? ' (tool output, untrusted)' : ''}: ${doc.text.replace(/\s+/g, ' ').slice(0, 1200)}\n${around}`;
        }).join('\n\n')
      : 'Nothing in the archived history matches. (The archive holds only turns that have been compacted out of the context.)';
    return send({ id, result: { content: [{ type: 'text', text }] } });
  }
  send({ id, error: { code: -32601, message: `Unknown method ${method}` } });
});
