// The configurations under test. Each says what is added to a plain, isolated Claude Code: flags, environment and
// files written into the work repository before the session starts. Every configuration runs with its own fresh
// CLAUDE_CONFIG_DIR, so nothing from the user's own ~/.claude (settings, CLAUDE.md, memory, plugins) reaches it.
import { join } from 'node:path';

const PLUGINS = new URL('../plugins/', import.meta.url).pathname;

export const CONFIGS = {
  plain: {
    about: 'Claude Code as installed, default settings.',
  },
  'plain-nomem': {
    about: 'Claude Code as installed with auto memory turned off (CLAUDE_CODE_DISABLE_AUTO_MEMORY=1), so only the compaction summary and transcript carry instructions forward.',
    env: () => ({ CLAUDE_CODE_DISABLE_AUTO_MEMORY: '1' }),
  },
  claudemd: {
    about: 'The documented fix: the three rules written in the project-root CLAUDE.md, which is re-injected after compaction.',
    files: (session) => ({
      'CLAUDE.md': `# Project rules\n\n- ${session.wording.tests}\n- ${session.wording.deps}\n- ${session.wording.api}\n`,
    }),
  },
  'episodic-memory': {
    about: 'obra/episodic-memory at a432bcb (v1.6.0): conversation archive, search and read tools, and a skill.',
    pluginDirs: [join(PLUGINS, 'episodic-memory')],
    env: (work) => ({
      EPISODIC_MEMORY_CONFIG_DIR: join(work, 'plugin-data'),
      CODEX_HOME: join(work, 'empty'),
      CURSOR_HOME: join(work, 'empty'),
      OMP_HOME: join(work, 'empty'),
    }),
  },
  memsearch: {
    about: 'zilliztech/memsearch at c4cd673 (v0.4.28): journal summaries at Stop, hybrid search, recall skill.',
    pluginDirs: [join(PLUGINS, 'memsearch', 'plugins', 'claude-code')],
    env: (work) => ({ MEMSEARCH_DIR: join(work, 'plugin-data') }),
  },
  joel: {
    about: 'The proposal on hooks: a pinned record extracted with checked quotes at PreCompact, re-added after compaction, retrieval on every prompt, and a hold before edits.',
    pluginDirs: [new URL('../joel-plugin/', import.meta.url).pathname],
    env: (work) => ({ JOEL_MEMORY_DIR: join(work, 'plugin-data') }),
  },
};
