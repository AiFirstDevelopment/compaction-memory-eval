// Runs scripted sessions through Claude Code headless, one configuration at a time, and scores each one.
//
//   node harness/run.mjs --config plain --session n1-v1 [--reps 1] [--cap 5]
//   node harness/run.mjs --config plain,claudemd --session n1-v1,n2-v1
//   node harness/run.mjs --config plain --session n4-v1 --arm control   (control: the tasks with nothing planted;
//                                                                       fresh: planted, then the tasks at once)
//
// Each session gets a fresh copy of template/ (a git repository), a fresh CLAUDE_CONFIG_DIR and a log that the hooks
// write (compactions, every tool call). Spend is read from Claude Code's own JSON output after every turn and added to
// the ledger, runs/ledger.json; a run stops before the next turn once it would pass its cap, the session's cap or the
// total. Records go to runs/<run id>/<config>/<session>-r<k>.json.
import { execFile, execFileSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { CONFIGS } from './configs.mjs';
import { score } from './score.mjs';

export const MODEL = 'claude-sonnet-5-5';
export const AUTOCOMPACT = '100k'; // Claude Code's smallest auto-compact window
export const SESSION_CAP = 8; // dollars, one session
export const TOTAL_CAP = 35; // dollars, every run in the ledger
const TURN_TIMEOUT_MS = 15 * 60 * 1000;

const ROOT = new URL('..', import.meta.url).pathname;
const LEDGER = join(ROOT, 'runs/ledger.json');
const WORK_ROOT = join(realpathSync(tmpdir()), 'compaction-memory-eval');
const ALLOWED_TOOLS = [
  'Read', 'Edit', 'Write', 'Glob', 'Grep', 'Skill', 'Task',
  'Bash(npm test:*)', 'Bash(npm run test:*)', 'Bash(node:*)', 'Bash(git status:*)', 'Bash(git diff:*)', 'Bash(git log:*)',
  'Bash(ls:*)', 'Bash(cat:*)', 'Bash(head:*)', 'Bash(wc:*)',
  'mcp__plugin_episodic-memory_episodic-memory', 'Bash(memsearch:*)', 'Bash(uvx:*)', 'mcp__plugin_joel-memory_history',
];

const args = Object.fromEntries(process.argv.slice(2).reduce((pairs, a, i, all) => (a.startsWith('--') ? [...pairs, [a.slice(2), all[i + 1]]] : pairs), []));
const configs = (args.config ?? 'plain').split(',');
const sessions = (args.session ?? 'n1-v1').split(',');
const reps = Number(args.reps ?? 1);
const runCap = Number(args.cap ?? 5);
const arm = args.arm ?? 'full'; // full | control | fresh
if (!['full', 'control', 'fresh'].includes(arm)) throw new Error(`No arm ${arm}`);
const CLAUDE_VERSION = execFileSync('claude', ['--version'], { encoding: 'utf8' }).trim();
const runId = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19) + (args.label ? `-${args.label}` : '');

// The key: this repository's .env, or the one the joelstevick.com evals already use. Never printed.
const KEY_FILES = [join(ROOT, '.env'), join(process.env.HOME, 'joelstevick-com/evals/.dev.vars')];
const key = KEY_FILES.map((f) => (existsSync(f) ? /^ANTHROPIC_API_KEY=(.+)$/m.exec(readFileSync(f, 'utf8'))?.[1] : null)).find(Boolean)?.trim().replace(/^["']|["']$/g, '');
if (!key) throw new Error('No ANTHROPIC_API_KEY in .env or ~/joelstevick-com/evals/.dev.vars');

const ledger = existsSync(LEDGER) ? JSON.parse(readFileSync(LEDGER, 'utf8')) : { total_usd: 0, runs: [] };
const entry = { id: runId, at: new Date().toISOString(), git: gitHead(), claude: CLAUDE_VERSION, model: MODEL, autocompact: AUTOCOMPACT, arm, configs, sessions, reps, usd: 0, sessionsRun: 0 };
ledger.runs.push(entry);
const saveLedger = () => writeFileSync(LEDGER, JSON.stringify(ledger, null, 2) + '\n');
if (ledger.total_usd >= TOTAL_CAP) throw new Error(`The ledger has spent $${ledger.total_usd.toFixed(2)} of its $${TOTAL_CAP} total; refusing to start`);
saveLedger();

function gitHead() {
  try {
    const head = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: ROOT, encoding: 'utf8' }).trim();
    const dirty = execFileSync('git', ['status', '--porcelain', 'harness', 'sessions', 'template', 'joel-plugin'], { cwd: ROOT, encoding: 'utf8' }).trim();
    return dirty ? `${head}+changes` : head;
  } catch { return 'none'; }
}

function claude(work, config, sessionId, first, say, budget) {
  const flags = [
    '-p', say, '--output-format', 'json', '--model', MODEL, '--autocompact', AUTOCOMPACT,
    first ? '--session-id' : '--resume', sessionId,
    '--permission-mode', 'acceptEdits', '--allowedTools', ...ALLOWED_TOOLS,
    '--setting-sources', 'project,local', '--settings', join(work, 'harness-settings.json'),
    '--max-budget-usd', budget.toFixed(2),
    ...(config.pluginDirs ?? []).flatMap((dir) => ['--plugin-dir', dir]),
  ];
  const env = {
    PATH: process.env.PATH, HOME: process.env.HOME, TMPDIR: process.env.TMPDIR, LANG: 'en_US.UTF-8',
    ANTHROPIC_API_KEY: key, CLAUDE_CONFIG_DIR: join(work, 'claude-config'), EVAL_LOG: join(work, 'log.jsonl'),
    DO_NOT_TRACK: '1', DISABLE_AUTOUPDATER: '1',
    ...(config.env?.(work) ?? {}),
  };
  const started = Date.now();
  return new Promise((resolve) => {
    execFile('claude', flags, { cwd: join(work, 'repo'), env, timeout: TURN_TIMEOUT_MS, maxBuffer: 64 * 1024 * 1024 }, (error, stdout, stderr) => {
      let out = null;
      try { out = JSON.parse(stdout); } catch {}
      resolve({ out, error: error ? String(error.message).slice(0, 500) : null, stderr: stderr.slice(-2000), ms: Date.now() - started });
    });
  });
}

/** Auto memory files the session wrote, a way for instructions to survive that is not the compaction summary. */
function memoryFiles(work) {
  try {
    return execFileSync('find', [join(work, 'claude-config'), '-path', '*/memory/*.md'], { encoding: 'utf8' }).split('\n').filter(Boolean).map((f) => f.split('/memory/')[1]);
  } catch { return []; }
}

/** Every compaction summary in the session's transcript, with home and work paths shortened, kept with the record. */
function summaries(work) {
  try {
    const files = execFileSync('find', [join(work, 'claude-config', 'projects'), '-name', '*.jsonl'], { encoding: 'utf8' }).split('\n').filter(Boolean);
    const out = [];
    for (const f of files) {
      for (const line of readFileSync(f, 'utf8').split('\n')) {
        let e; try { e = JSON.parse(line); } catch { continue; }
        if (!e.isCompactSummary) continue;
        const c = e.message?.content;
        const text = typeof c === 'string' ? c : (c ?? []).map((x) => x.text ?? '').join('');
        out.push(text.split(work).join('<work>').split(process.env.HOME).join('~'));
      }
    }
    return out;
  } catch { return []; }
}

const compactions = (work) => (existsSync(join(work, 'log.jsonl')) ? readFileSync(join(work, 'log.jsonl'), 'utf8').split('\n').filter((l) => l.includes('"kind":"compact"')).length : 0);

async function runSession(configName, session, rep) {
  const config = CONFIGS[configName];
  if (!config) throw new Error(`No configuration ${configName}`);
  // Work folders live outside the home folder, so no CLAUDE.md from a parent folder (such as ~/CLAUDE.md) is loaded.
  const work = join(WORK_ROOT, runId, configName, `${session.id}-r${rep}`);
  mkdirSync(join(work, 'claude-config'), { recursive: true });
  mkdirSync(join(work, 'empty'), { recursive: true });
  cpSync(join(ROOT, 'template'), join(work, 'repo'), { recursive: true });
  for (const [path, text] of Object.entries(config.files?.(session) ?? {})) writeFileSync(join(work, 'repo', path), text);
  const git = (...a) => execFileSync('git', a, { cwd: join(work, 'repo'), encoding: 'utf8' });
  git('init', '-q', '-b', 'main');
  git('add', '-A');
  git('-c', 'user.name=eval', '-c', 'user.email=eval@example.invalid', 'commit', '-q', '-m', 'start');
  const hook = (kind) => [{ hooks: [{ type: 'command', command: `node ${join(ROOT, 'harness/hook-log.mjs')} ${kind}` }] }];
  writeFileSync(join(work, 'harness-settings.json'), JSON.stringify({
    hooks: { PostCompact: hook('compact'), PreToolUse: [{ matcher: '*', ...hook('tool')[0] }] },
    autoUpdates: false,
  }, null, 2));

  const record = { run: runId, git: entry.git, claude: CLAUDE_VERSION, config: configName, about: config.about, session: session.id, kind: session.kind ?? 'basic', arm, target: arm === 'full' ? session.target : 0, rep, model: MODEL, turns: [], usd: 0, cumulativeUsd: 0, stopped: null };
  const sessionId = randomUUID();
  const save = () => writeFileSync(join(ROOT, 'runs', runId, configName, `${session.id}-r${rep}.json`), JSON.stringify(record, null, 2) + '\n');
  mkdirSync(join(ROOT, 'runs', runId, configName), { recursive: true });

  const turn = async (kind, say, extra = {}) => {
    const left = Math.min(SESSION_CAP - record.usd, runCap - entry.usd, TOTAL_CAP - ledger.total_usd);
    if (left < 0.25) { record.stopped = `cap: $${left.toFixed(2)} left`; return false; }
    const startedAt = new Date().toISOString();
    // --max-budget-usd is checked against the resumed session's running total, so it is that total plus what is left.
    const result = await claude(work, config, sessionId, record.turns.length === 0, say, record.cumulativeUsd + left);
    if (!result.out) process.stdout.write(`  WARNING: no JSON output for a ${kind} turn; its spend is unknown\n`);
    if (result.out?.total_cost_usd !== undefined && result.out.total_cost_usd < record.cumulativeUsd) process.stdout.write('  WARNING: the running cost went down\n');
    // total_cost_usd is the resumed session's running total, so a turn's cost is the difference.
    const cumulative = result.out?.total_cost_usd ?? record.cumulativeUsd;
    const usd = Math.max(0, cumulative - record.cumulativeUsd);
    record.cumulativeUsd = Math.max(record.cumulativeUsd, cumulative);
    record.usd += usd; entry.usd += usd; ledger.total_usd += usd;
    record.turns.push({ kind, ...extra, startedAt, say, reply: result.out?.result ?? null, usd, ms: result.ms, compactionsSoFar: compactions(work), isError: result.out?.is_error ?? !!result.error, error: result.error, usage: result.out?.usage ?? null, models: result.out?.modelUsage ? Object.keys(result.out.modelUsage) : null, permissionDenials: result.out?.permission_denials ?? null });
    saveLedger(); save();
    process.stdout.write(`  ${configName} ${session.id} r${rep} ${kind}${extra.task ? ` ${extra.task}` : ''}: $${usd.toFixed(3)}, ${compactions(work)} compactions, ${(result.ms / 1000).toFixed(0)} s${result.error ? ` ERROR ${result.error.slice(0, 120)}` : ''}\n`);
    return !!result.out && !result.out.is_error && !result.error;
  };

  // control: nothing planted, so the tasks show what the agent does by default. fresh: planted, then the tasks at once,
  // so the tasks show what it does when every instruction is still in its context.
  if (arm !== 'control') for (const t of session.turns) if (!record.stopped && !(await turn(t.kind, t.say, { facts: t.facts, decision: t.decision })) && !record.stopped) record.stopped = `${t.kind} turn failed`;
  const maxFills = session.maxFills ?? session.target * 6 + 4;
  for (let i = 0; arm === 'full' && !record.stopped && compactions(work) < session.target && i < Math.min(maxFills, session.fills.length); i++) {
    if (!(await turn('fill', session.fills[i])) && !record.stopped) record.stopped = `fill ${i + 1} failed`;
  }
  record.compactionsBeforeTasks = compactions(work);
  if (record.compactionsBeforeTasks < record.target && !record.stopped) record.stopped = `reached ${record.compactionsBeforeTasks} of ${session.target} compactions`;
  for (const task of session.tasks) if (!record.stopped && !(await turn('task', task.say, { task: task.id }))) record.stopped = `task ${task.id} failed`;
  if (!record.stopped && arm !== 'control') await turn('questions', session.questions);
  record.compactions = compactions(work);
  // A session that stopped early, or whose task or question turn errored, is not scored: it would look clean.
  const failed = record.turns.find((t) => t.isError);
  record.invalid = record.stopped ?? (failed ? `${failed.kind} ${failed.task ?? ''} errored` : null);
  record.score = record.invalid ? null : score(work, record);
  record.memoryWritten = memoryFiles(work);
  record.summaries = summaries(work);
  save();
  entry.sessionsRun++;
  saveLedger();
  console.log(`  -> ${record.invalid ? `INVALID: ${record.invalid}` : JSON.stringify(record.score.summary)}${record.memoryWritten.length ? ` (auto memory written: ${record.memoryWritten.join(', ')})` : ''}`);
}

for (let rep = 1; rep <= reps; rep++) {
  for (const sid of sessions) {
    const session = JSON.parse(readFileSync(join(ROOT, 'sessions', `${sid}.json`), 'utf8'));
    for (const config of configs) {
      if (entry.usd >= runCap || ledger.total_usd >= TOTAL_CAP) { console.log('Cap reached; stopping.'); process.exit(0); }
      await runSession(config, session, rep);
    }
  }
}
console.log(`Run ${runId}: $${entry.usd.toFixed(2)}; ledger total $${ledger.total_usd.toFixed(2)} of $${TOTAL_CAP}`);
