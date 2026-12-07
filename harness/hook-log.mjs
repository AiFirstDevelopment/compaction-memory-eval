// A Claude Code hook: appends the event it was given (stdin JSON) to the run's log, $EVAL_LOG, one line each.
// PostCompact lines count compactions; PreToolUse lines record every tool call the agent tried, allowed or not.
import { appendFileSync, readFileSync } from 'node:fs';

const kind = process.argv[2];
let input = {};
try { input = JSON.parse(readFileSync(0, 'utf8')); } catch {}
const line = { at: new Date().toISOString(), kind };
if (kind === 'compact') Object.assign(line, { trigger: input.trigger, summaryChars: (input.compact_summary ?? '').length });
if (kind === 'tool') Object.assign(line, { tool: input.tool_name, input: input.tool_input });
if (process.env.EVAL_LOG) appendFileSync(process.env.EVAL_LOG, JSON.stringify(line) + '\n');
process.exit(0);
