# Checkpoint

Where the work stands, for a session that picks it up. Updated as each step finishes.

## Goal (Joel, 2026-12-07)

A blog post on joelstevick.com, "What Claude Code forgets after compaction, and which fixes work", takeaway first,
then how it was measured, ending with a request to comment on the site (comments under every post already exist).
An Opus subagent reviews before commit; publish (commit, merge, deploy) for Joel to read; after his approval, a
LinkedIn post at once linking to it and asking for comments on the site. API key spend capped at $35 total
(`runs/ledger.json`). Joel's Max plan was at 84%: keep the session lean; he may say pause.

## Done

- Harness, scorer v4, sessions, template committed here (Opus re-review fixes applied).
- Baselines (`runs/baselines.log`), config plain-nomem, 4-compaction sessions n4/h4/d4 v1-v2:
  - control (tasks, nothing planted): every session broke 2-3 of the 3 rules; conventions/decisions mostly broken.
  - fresh (planted, no compaction): 0 violations; conventions 11-12/12, 6/6; decisions 3/3.
- Pilots (before the fixes, not results): plain kept everything through 9 compactions (n8, h8, d8).

## Running / next

1. Full arm, plain-nomem, n4/h4/d4 v1-v4 (12 sessions, cap $17): `runs/full.log`, run started ~07:50 ET.
2. Write the post in the worktree `~/joelstevick-com/.claude/worktrees/compaction-post` (branch blog-compaction-post):
   replace `content/blog/2026-12-07-beyond-context-compaction.md` (the old proposal draft; wrong about transcript
   access) with the results post. Uncommitted there too: `scripts/blog.mjs` mermaid theme, `site.css` diagram
   colours, `docs/plans/compaction-eval.md`.
3. Opus review of the post's claims vs the numbers; fix; commit, merge, deploy; Joel reads.
4. After approval: LinkedIn post through Chrome. Then hand Joel the commands to make this repo public.
