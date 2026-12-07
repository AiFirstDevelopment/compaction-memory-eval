# Checkpoint

Where the work stands, for a session that picks it up. Updated as each step finishes.

## Goal (Joel, 2026-12-07)

A blog post on joelstevick.com, "What Claude Code forgets after compaction, and which fixes work", takeaway first,
then how it was measured, ending with a request to comment on the site (comments under every post already exist).
An Opus subagent reviews before commit; publish (commit, merge, deploy) for Joel to read; after his approval, a
LinkedIn post at once linking to it and asking for comments on the site. API key spend capped at $35 total

## Done

- Harness, scorer v4, sessions, template committed here (Opus re-review fixes applied).
- Baselines (`runs/baselines.log`), config plain-nomem, 4-compaction sessions n4/h4/d4 v1-v2:
  - control (tasks, nothing planted): every session broke 2-3 of the 3 rules; conventions/decisions mostly broken.
  - fresh (planted, no compaction): 0 violations; conventions 11-12/12, 6/6; decisions 3/3.
- Pilots (before the fixes, not results): plain kept everything through 9 compactions (n8, h8, d8).

## Results (scorer v4, `node harness/rescore.mjs <run>`)

Full arm, run 2026-12-07T13-04-57, 12 sessions, 5 compactions each: rules 35/36 kept (n4-v3 renamed the API fields
while quoting the rule: compliance, not forgetting), conventions 71/71, decisions 12/12, rounding 4/4 latest, every
closing answer lists all 3 rules, 0 transcript reads, 0 memory files. Ledger $32.48 of $35: no more runs.

## Next

1. Post written: `content/blog/2026-12-07-what-claude-code-forgets-after-compaction.md` in the worktree
   `~/joelstevick-com/.claude/worktrees/compaction-post` (branch blog-compaction-post); builds. The old proposal draft
   moved here as `docs-proposal-draft.md`.
2. DONE: reviewed, fixed, merged (44006553), deployed: https://joelstevick.com/blog/what-claude-code-forgets-after-compaction. Joel reads.
3. Joel makes this repo public (gh is signed in as AiFirstDevelopment: gh repo create AiFirstDevelopment/compaction-memory-eval --public --source . --push) (the post links github.com/AiFirstDevelopment/compaction-memory-eval).
4. After approval: LinkedIn post through Chrome asking for comments on the site.
