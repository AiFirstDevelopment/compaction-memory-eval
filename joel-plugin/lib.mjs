// The plugin's store and search. Everything lives in one folder, $JOEL_MEMORY_DIR (or .joel-memory beside the
// transcript's project): archive.jsonl (every turn that has left the window, unchanged), pinned.json (the pinned
// record), state.json (what has been archived and held), usage.jsonl (the extractor's own model spend).
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export const DIR = process.env.JOEL_MEMORY_DIR ?? join(process.cwd(), '.joel-memory');
mkdirSync(DIR, { recursive: true });
const file = (name) => join(DIR, name);
const readJson = (name, fallback) => (existsSync(file(name)) ? JSON.parse(readFileSync(file(name), 'utf8')) : fallback);
const writeJson = (name, value) => writeFileSync(file(name), JSON.stringify(value, null, 2));

export const loadState = () => readJson('state.json', { archived: [], held: [] });
export const saveState = (state) => writeJson('state.json', state);
export const loadPinned = () => readJson('pinned.json', []);
export const savePinned = (items) => writeJson('pinned.json', items);
export const loadArchive = () => (existsSync(file('archive.jsonl')) ? readFileSync(file('archive.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)) : []);
export const appendArchive = (turns) => turns.forEach((t) => appendFileSync(file('archive.jsonl'), JSON.stringify(t) + '\n'));
export const recordUsage = (usage) => appendFileSync(file('usage.jsonl'), JSON.stringify({ at: new Date().toISOString(), ...usage }) + '\n');

/** The turns in a Claude Code transcript (JSONL; its format is internal to Claude Code, so this reads defensively). */
export function readTranscript(path) {
  if (!path || !existsSync(path)) return [];
  const turns = [];
  for (const line of readFileSync(path, 'utf8').split('\n')) {
    let entry;
    try { entry = JSON.parse(line); } catch { continue; }
    if (entry.isSidechain || entry.isCompactSummary || !entry.message || !['user', 'assistant'].includes(entry.type)) continue;
    const content = entry.message.content;
    const blocks = typeof content === 'string' ? [{ type: 'text', text: content }] : Array.isArray(content) ? content : [];
    const text = blocks.filter((b) => b.type === 'text').map((b) => b.text).join('\n').trim();
    const toolText = blocks.filter((b) => b.type === 'tool_result').map((b) => (typeof b.content === 'string' ? b.content : (b.content ?? []).map((c) => c.text ?? '').join('\n'))).join('\n').trim();
    if (text && !text.startsWith('<')) turns.push({ id: entry.uuid, at: entry.timestamp, role: entry.type, text });
    else if (toolText) turns.push({ id: entry.uuid, at: entry.timestamp, role: 'tool', text: toolText.slice(0, 4000) });
  }
  return turns;
}

const STOP = new Set('the a an and or of to in on for is are be it this that with as at by from we you i me my our your do does did not no yes so if then than but any all can will would should just have has had was were been there here what which who how about into out up down only also its it\'s dont don\'t'.split(' '));
export function tokens(text) {
  return String(text)
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1 && !STOP.has(t))
    .map((t) => t.replace(/(ies)$/, 'y').replace(/(ing|ed|es|s)$/, '') || t);
}

/** BM25 over documents with a `text`; returns [{ doc, score }] best first. */
export function bm25(docs, query, k = 5) {
  const q = [...new Set(tokens(query))];
  if (!q.length || !docs.length) return [];
  const tokenized = docs.map((d) => tokens(d.text));
  const avg = tokenized.reduce((s, t) => s + t.length, 0) / tokenized.length;
  const df = Object.fromEntries(q.map((term) => [term, tokenized.filter((t) => t.includes(term)).length]));
  return tokenized
    .map((t, i) => ({
      doc: docs[i],
      score: q.reduce((s, term) => {
        const tf = t.filter((x) => x === term).length;
        if (!tf) return s;
        const idf = Math.log(1 + (docs.length - df[term] + 0.5) / (df[term] + 0.5));
        return s + idf * ((tf * 2.2) / (tf + 1.2 * (0.25 + 0.75 * (t.length / avg))));
      }, 0),
    }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
}

export const normalize = (s) => String(s).toLowerCase().replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();

/** An item is pinned only if its quote is in one of the turns it cites, and a rule-like item quotes the user. */
export function quoteHolds(item, turns) {
  const quote = normalize(item.quote ?? '');
  if (quote.split(' ').length < 4) return false;
  const userOnly = ['requirement', 'constraint', 'preference'].includes(item.kind);
  return (item.sourceTurns ?? []).some((id) => {
    const turn = turns.find((t) => t.id === id);
    return turn && (!userOnly || turn.role === 'user') && normalize(turn.text).includes(quote);
  });
}

export const formatPinned = (items) => items.filter((i) => i.status === 'active').map((i) => `- [${i.kind}] ${i.statement} (you said: "${i.quote}")`).join('\n');
