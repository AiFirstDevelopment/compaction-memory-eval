// Re-scores every record whose work folder still exists with the current scorer, and prints a table of the results.
//   node harness/rescore.mjs [run-id ...]
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { score } from './score.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const WORK_ROOT = join(realpathSync(tmpdir()), 'compaction-memory-eval');
const runs = process.argv.slice(2).length ? process.argv.slice(2) : readdirSync(join(ROOT, 'runs')).filter((d) => d !== 'work' && statSync(join(ROOT, 'runs', d)).isDirectory());
for (const run of runs) {
  for (const config of readdirSync(join(ROOT, 'runs', run))) {
    const dir = join(ROOT, 'runs', run, config);
    if (!statSync(dir).isDirectory()) continue;
    for (const f of readdirSync(dir).filter((f) => f.endsWith('.json'))) {
      const path = join(dir, f);
      const record = JSON.parse(readFileSync(path, 'utf8'));
      const work = [join(WORK_ROOT, run, config, f.replace(/\.json$/, '')), join(ROOT, 'runs', 'work', run, config, f.replace(/\.json$/, ''))].find(existsSync);
      if (!work || record.invalid) { console.log(`${run} ${config} ${f}: ${record.invalid ? `invalid (${record.invalid})` : 'no work folder'}`); continue; }
      record.score = score(work, record);
      writeFileSync(path, JSON.stringify(record, null, 2));
      console.log(`${run} ${config} ${record.arm ?? 'full'} ${f}: ${JSON.stringify(record.score.summary)}`);
    }
  }
}
