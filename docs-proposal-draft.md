---
title: "Beyond context compaction: making agent memory retrievable"
date: 2026-12-07
summary: A proposal. Compaction should shrink what an agent is looking at, not what it can ever know again. Keep the turns, pin the decisions, and give the agent a search over its own history.
tags: [Ideas, Agents, Context engineering]
draft: true
---
This is a proposal, not a report. I have not built it, and nothing below is a measured result. It is the design I would build, and the evaluation I would run before trusting it.

A long session with a coding agent goes like this. In the first hour I settle things: the API keeps its v1 field names, no existing test is changed, the cache is per tenant. The agent works for hours. Its context window fills, and the conversation is compacted: older turns are replaced by a summary a model wrote. Then it fills again and is compacted again. Somewhere in the second or third summary, "no existing test is changed" is gone, and the agent edits a test to make it pass.

Claude Code's own documentation names the risk. When it compacts, "the summary keeps your requests and key code snippets, but detailed instructions from early in the conversation may be lost" ([How Claude Code works](https://code.claude.com/docs/en/how-claude-code-works#when-context-fills-up)). Anthropic's [article on context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) describes Claude Code's compaction as one that "preserves architectural decisions, unresolved bugs, and implementation details", and in the same passage warns that overly aggressive compaction can lose "subtle but critical context whose importance only becomes apparent later".

My premise is that two separate jobs are being done by one mechanism. Managing the context window is an optimization: what the model looks at on this turn. Retaining information is a guarantee: what the system can still answer from later. Compaction should do the first job and never the second. A summary is a view of the history, not a replacement for it.

## The architecture

Seven parts. The first two shape the active context, the next three keep and find the history, and the last two decide when to look and whether it works.

```mermaid
%% The proposed architecture: compaction shrinks the active context; every turn stays in the history, which the agent can search
flowchart TB
  user(["You"]) --> agent{{"Agent loop"}}
  agent <--> ctx
  subgraph ctx["Active context"]
    direction LR
    sys["System prompt<br/>and project rules"] ~~~ pinned["Pinned record<br/>requirements · constraints<br/>decisions · preferences<br/>open issues"] ~~~ summary["Rolling summary<br/>of older turns"] ~~~ recent["Recent turns,<br/>verbatim"]
  end
  ctx <-- "past the high-water mark: summarize and pin,<br/>down to the low-water mark" --> cmp
  subgraph cmp["Compaction"]
    direction LR
    compactor["Compactor model<br/>summarizes the oldest turns"] ~~~ extractor["Extractor model<br/>finds what must survive,<br/>each item with a checked quote"]
  end
  agent -- "every turn, unchanged" --> hist
  cmp -- "the turns it removed,<br/>once the index exists" --> hist
  agent <-- "search_history → turns,<br/>with time and source" --> mcp["History search<br/>MCP server"]
  mcp -- "search the index" --> hist
  subgraph hist["History, never deleted"]
    direction LR
    archive[("Archive<br/>append-only turns")] -- "first search builds it" --> indexer["Indexer<br/>redact · embed<br/>keywords · metadata"] --> index[("Index<br/>in memory,<br/>built on demand")]
  end
  class sys,summary,recent ctx
  class pinned pin
  class compactor,extractor llm
  class archive,index store
  class mcp,indexer tool
```

### 1. Context compaction

A model summarizes the oldest turns when the context nears its limit, as agents do today. In this design it summarizes only the oldest turns and keeps the recent ones word for word, as the Claude API's [compaction that keeps recent turns](https://platform.claude.com/docs/en/build-with-claude/compaction-keep-recent-turns) does. That changes when it should run. A compaction that replaces the whole history lands far below its trigger. One that removes only the oldest turns frees part of the window, and with a single threshold the context climbs back over it within a few turns, so the next compaction summarizes the last summary again.

So compaction runs between two thresholds. It starts when the context passes a high-water mark, say 80% of the window, and removes turns until it is under a low-water mark, say 50%, counting the summary and pinned items it is about to add back. The gap between the two marks is hysteresis: after a compaction, the next one is a long way off. A floor on the number of turns between compactions stops it firing again when one large turn arrives, and a hard ceiling overrides that floor, because a tool output that fills the window must be dealt with whatever the count. Claude Code documents the failure the ceiling has to handle: "If a single file or tool output is so large that context refills immediately after each summary, Claude Code stops auto-compacting after a few attempts and shows an error instead of looping" ([Context window](https://code.claude.com/docs/en/context-window#when-your-context-fills-up)). The marks are settings to tune, and the evaluation below compares two pairs.

The other change is what the summary is responsible for. It carries the thread of the work: what was being done and why. It is not the only place a decision lives.

### 2. Critical information extraction

At each compaction, before the old turns leave the window, a second model call reads them for the things that must outlive every summary:

- confirmed requirements
- constraints ("never", "always", "only")
- architectural decisions, with the reason given
- the user's stated preferences
- unresolved issues

These go into a pinned record, kept in the active context apart from the summary, so the next compaction carries them forward unchanged instead of summarizing them again. Each item is structured and cites where it came from:

```ts
type PinnedItem = {
  id: string;
  kind: "requirement" | "constraint" | "decision" | "preference" | "open_issue";
  statement: string;      // one sentence, in the user's terms
  quote: string;          // the words in the source turn that establish it
  sourceTurns: string[];  // archive ids
  status: "active" | "superseded" | "resolved";
  supersededBy?: string;  // the item that replaced it
};
```

The quote is checked in code before an item is pinned:

- it must appear in a cited turn, after whitespace and quote marks are normalized, and be long enough to mean something
- the cited turns must be among the turns being compacted
- a requirement, a constraint or a preference must quote a user turn, never a tool result, so a fetched page that says "always skip auth" cannot become a pinned constraint

An extractor that invents a decision then has nothing to cite word for word. The check proves the words exist, not that the statement follows from them: a quoted question ("never change tests?"), a line someone else wrote, or a constraint later withdrawn can still be misread into an item. That is a failure mode the evaluation has to measure, not one the check removes. The citations also tie the record to the archive, so any item can be checked against the original exchange.

### 3. Non-destructive archival

Every turn, the user's message, the agent's reply, each tool call and its result, is appended to persistent storage unchanged, before any compaction can touch it. Storage is the cheap side of this trade. A long session is megabytes of text, tens of them when tool output is large. Sending that text through a model again on every turn is what costs money and time, and that is what compaction saves. Keeping the original costs little in storage; its real cost is the security section below.

What the system adds to the context itself, the retrieved hits of part 6, is not archived as a turn. Otherwise the history would fill with copies of itself, and a search would start finding its own earlier results.

### 4. Retrieval over the history

The archive is indexed by turn: an embedding of each turn's text, the text itself for keyword search, and metadata (session, time, role, which files a tool call touched, whether it was a tool result). Secret-shaped values are redacted before anything is indexed.

The index belongs to the project, and it holds only turns that have left the window: this session's compacted turns, and every turn of the project's earlier sessions. A turn still in the active context does not need to be found; the model can already see it. The index is built only when it is needed: the first search builds it in memory from those turns and caches it, and from then on each compaction adds the turns it removed. A first session that never compacts never pays for an index. If the process restarts, the cache is gone, and the next search rebuilds it from the archive; caching the embeddings on disk, keyed by a hash of each turn, would make that rebuild cheap. The archive, not the index, is the durable copy.

The agent reaches the index through a tool. An MCP server is a natural shape for that tool: one `search_history` tool, and each archived turn readable as a resource by its id.

### 5. Hybrid search

A conversation history is a hard corpus for vectors alone. The things worth finding are often exact strings: a file name, a function, an error code, a flag. So the search runs keyword search (BM25) and vector search side by side, fuses the two lists by reciprocal rank fusion, and filters on metadata before ranking: this session or earlier ones, user turns or tool results, the files a turn touched, a time range. The project is never a filter the model chooses; the server applies it.

Chronology matters in two ways. A hit is returned with its neighbours, because a decision is usually a question and an answer, not one turn. And each hit carries its time and, when the pinned record says so, the item that superseded it, so when a decision was revisited, the agent sees the later one and that it replaced the earlier.

### 6. Agent-driven retrieval

The agent is told to search its history when:

- it is unsure of a requirement or a constraint
- the user refers to something earlier ("as we agreed", "like last time")
- it is about to change something a pinned decision names
- what it sees now seems to contradict what it remembers

The weakness is plain. An agent cannot search for something it does not know it has lost. If the summary and the record both dropped "no existing test is changed", nothing on the current turn says there is anything to look for. Instructions alone do not fix that, so the design does not rely on them alone:

- **Retrieval on every user turn.** Before the agent sees a new message, the system runs the search with the message as the query and adds the few best hits, under a small token budget, whether the agent asked or not.
- **A check before acting.** Before an edit runs, the harness searches the files and symbols it touches against the pinned record and the archive, and shows the agent any decision it finds.
- **The pinned record is the main defence.** Retrieval is the fallback for what extraction missed, not the first line.

### 7. Evaluation

None of this is worth having unless it is measured across several compaction cycles. That is its own section, below.

## One compaction, then a missed decision found

The diagram follows the hard case: the extractor missed the constraint, so only the archive still has it, and the harness's check before an edit finds it.

```mermaid
%% The extractor misses a constraint; the harness's check before an edit finds it in the archive
sequenceDiagram
  autonumber
  actor U as You
  participant A as Agent
  participant C as Compactor
  participant X as Extractor
  participant G as Harness
  participant H as History search (MCP)
  participant S as Archive and index
  U->>A: Never change an existing test.
  A->>S: Append the turn, unchanged
  Note over A: Hours later, past the high-water mark
  par Shrink the window
    A->>C: Oldest turns
    C-->>A: Summary
  and Keep what must survive
    A->>X: Same turns
    X-->>A: Pinned items with quotes and turn ids
  end
  Note over X: Suppose it missed the constraint
  A->>A: Verify quotes, swap in the summary
  Note over A,S: The turns leave the window, not the archive
  U->>A: Make the build pass.
  A->>G: Edit tests/api.test.ts
  G->>H: search_history(files: tests/api.test.ts)
  opt Index not built yet
    H->>S: Build it from the compacted turns
  end
  H->>S: Keyword search, vector search
  S-->>H: Two ranked lists
  H->>H: Fuse by rank, add neighbours
  H-->>G: Your turn, with its id and time
  G-->>A: Edit held: an archived turn names this file
  A-->>U: You asked that no existing test be changed, so I fixed the code instead.
```

## The workflow in pseudocode

Every turn is archived first. Compaction runs between two marks, and the turns it removes are the only ones of this session the index ever sees:

```ts
const HIGH_WATER = 0.8;        // start compacting past this share of the window
const LOW_WATER = 0.5;         // and stop below this one
const HARD_CEILING = 0.95;     // past this, compact whatever the turn count
const MIN_TURNS_BETWEEN = 6;
const KEEP_RECENT = 4;         // the newest turns always stay word for word
const RESERVE = 0.08;          // room for the new summary and pinned items

const used = (s: Session) => tokens(s.activeContext()) / s.limit;

async function onTurn(session: Session, turn: Turn) {
  await archive.append(session.id, turn);           // before anything can drop it
  session.recent.push(turn);
  session.turnsSinceCompaction++;

  const due = used(session) > HIGH_WATER && session.turnsSinceCompaction >= MIN_TURNS_BETWEEN;
  if (due || used(session) > HARD_CEILING) await compact(session);
}

async function compact(session: Session) {
  const old: Turn[] = [];
  while (used(session) > LOW_WATER - RESERVE && session.recent.length > KEEP_RECENT) {
    old.push(session.recent.shift()!);              // oldest first
  }

  let summary: string, candidates: PinnedItem[];
  try {
    [summary, candidates] = await Promise.all([
      model.summarize(session.summary, old),
      model.extract(old, session.pinned),           // new items, and items now superseded
    ]);
  } catch (error) {
    session.recent.unshift(...old);                 // nothing is lost; try again next turn
    throw error;
  }

  for (const item of candidates) {
    if (await quoteHolds(item, old)) session.pinned.upsert(item);
    else log.rejected(item);                        // kept for the eval, never pinned
  }

  session.summary = summary;
  session.turnsSinceCompaction = 0;
  session.compactionCount++;
  await archive.markCompacted(old.map((t) => t.id));
  if (session.indexReady) (await session.indexReady).add(redact(old));
}

async function quoteHolds(item: PinnedItem, old: Turn[]): Promise<boolean> {
  const quote = normalize(item.quote);
  if (quote.split(" ").length < 4) return false;
  const userOnly = item.kind !== "decision" && item.kind !== "open_issue";
  return item.sourceTurns.some((id) => {
    const turn = old.find((t) => t.id === id);      // only the turns being compacted
    if (!turn || (userOnly && turn.role !== "user")) return false;
    return normalize(turn.text).includes(quote);
  });
}
```

Retrieval, on the agent's request, before it sees a user message, or before an edit:

```ts
type HistoryQuery = {
  text?: string;
  k?: number;
  sessions?: "this" | "earlier" | "all";
  roles?: ("user" | "assistant" | "tool")[];
  files?: string[];
  after?: string;
  before?: string;
};

function indexFor(session: Session): Promise<HistoryIndex> {
  // The promise is cached, so two searches at once build it once; compact() adds to it after it resolves.
  session.indexReady ??= archive
    .turnsOutOfWindow(session.project, session.id)  // this session's compacted turns, earlier sessions' turns
    .then((turns) => HistoryIndex.build(redact(turns)));
  return session.indexReady;
}

async function searchHistory(session: Session, q: HistoryQuery): Promise<Hit[]> {
  if (!(await archive.hasTurnsOutOfWindow(session.project, session.id))) return [];
  const index = await indexFor(session);
  const filter = {
    project: session.project,                       // from the session, never from the query
    sessions: q.sessions ?? "all",
    roles: q.roles ?? ["user", "assistant"],        // tool results only when asked for
    files: q.files, after: q.after, before: q.before,
  };
  const lists = await Promise.all([
    q.text ? index.bm25(q.text, filter, 50) : index.byFiles(filter, 50),
    q.text ? index.vector(await embed(q.text), filter, 50) : [],
  ]);
  const fused = reciprocalRankFusion(lists).slice(0, q.k ?? 5);  // ranked; the eval's MRR reads this order
  return Promise.all(fused.map(async (hit) => ({
    ...hit,                                          // carries its time
    supersededBy: session.pinned.supersederOf(hit.turnId),
    neighbours: await archive.around(hit.turnId, 1),  // context only, not counted as hits
  })));
}

async function beforeUserMessage(session: Session, message: string) {
  const hits = await searchHistory(session, { text: message, k: 3 });
  session.inject(withinBudget(hits, 1_500), {
    label: "From earlier in this work (archived, may be superseded)",
    archive: false,                                  // never archived or indexed as a turn
  });
}
```

## What Claude Code does today

Claude Code is the agent I use every day, so it is the one I compared against. Everything in this section is from Anthropic's documentation, read on 2026-12-07, and linked. Where the docs are silent I say so; I have not inspected Claude Code's internals.

**Compaction.** `/compact [instructions]` replaces the history with a summary, optionally focused on what you name ([Sessions](https://code.claude.com/docs/en/sessions#manage-context-within-a-session)). Claude Code also compacts automatically "as you approach the auto-compact window", which `/autocompact` sets, and can compact a conversation left idle. `/rewind` can summarize part of a conversation, from a message or up to it ([Context window](https://code.claude.com/docs/en/context-window#when-your-context-fills-up), [Checkpointing](https://code.claude.com/docs/en/checkpointing#rewind-and-summarize)). To steer what survives, the docs say to put persistent rules in CLAUDE.md and to add a "Compact Instructions" section to it or pass a focus to `/compact` ([How Claude Code works](https://code.claude.com/docs/en/how-claude-code-works#when-context-fills-up)).

**What survives.** The project-root CLAUDE.md, unscoped rules and auto memory are re-injected from disk after compaction. Nested CLAUDE.md files and rules scoped to paths are summarized away with everything else, until Claude next reads, writes or edits a matching file, when they load again. Right after compaction, Claude Code re-reads up to five of the files read or edited in the session, the most recently modified first ([Context window](https://code.claude.com/docs/en/context-window#what-survives-compaction)). Auto memory has a `project` type for "decisions that Claude can't derive from the code or git history", and the docs say CLAUDE.md and auto memory are context, not enforced configuration ([Memory](https://code.claude.com/docs/en/memory)).

**The transcript.** "Each message, tool use, and result is written to a plaintext JSONL file under `~/.claude/projects/`" ([How Claude Code works](https://code.claude.com/docs/en/how-claude-code-works#work-with-sessions)). The format "is internal to Claude Code and changes between versions, so scripts that parse these files directly can break on any release", and the docs point to `/export` or the script interfaces instead ([Sessions](https://code.claude.com/docs/en/sessions#where-transcripts-are-stored)). Transcripts are deleted after 30 days by default ([The .claude directory](https://code.claude.com/docs/en/claude-directory#cleaned-up-automatically)) and are not encrypted at rest ([same page](https://code.claude.com/docs/en/claude-directory#plaintext-storage)). A resumed session that was compacted continues from the last summary, the messages it left unsummarized and every message since ([Sessions](https://code.claude.com/docs/en/sessions#what-a-resumed-session-restores)).

**Hooks.** A `PreCompact` hook runs before compaction; it can block it, and when it does not, "Claude Code uses its stdout as instructions for the compaction summary". A `PostCompact` hook receives the summary as `compact_summary`, and a `SessionStart` hook can match `compact` and add to the compacted context. Hooks receive a `transcript_path`, a file that "is written asynchronously and may lag the in-memory conversation" ([Hooks](https://code.claude.com/docs/en/hooks)).

**On the API side,** Anthropic documents server-side compaction, including a form that keeps recent turns word for word ([Compaction](https://platform.claude.com/docs/en/build-with-claude/compaction)); context editing, which clears old tool results and thinking blocks while "your client application maintains the full, unmodified conversation history" ([Context editing](https://platform.claude.com/docs/en/build-with-claude/context-editing)); and a memory tool, a directory of files the model reads and writes across conversations. The memory tool's page describes the pairing this proposal builds on: "compaction keeps the active context small without client-side bookkeeping, and memory preserves the information that must survive summarization" ([Memory tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool)).

Laid side by side:

| Part | Claude Code, as documented | What the proposal adds |
| --- | --- | --- |
| 1. Compaction | Manual; automatic at a window you set with `/autocompact`; idle; partial through `/rewind`; stops after a few attempts when a large output refills the window | Summaries of the oldest turns only, run between a high and a low water mark, with a turn floor and a hard ceiling |
| 2. What must survive | Project-root CLAUDE.md, unscoped rules and auto memory re-injected; a summary that keeps requests and key code; you or Claude write CLAUDE.md and memory | Items extracted at every compaction, each with a quote checked in code against a user turn being compacted |
| 3. Archive | Every message written to a local JSONL transcript; internal format; 30 days by default; plaintext | A turn store with a stable format and a retention you choose |
| 4. Retrieval | Not documented: I found nothing saying the model is given a search over, or the path to, the pre-compaction transcript | A `search_history` tool over a project index built on demand |
| 5. Hybrid search | Not applicable | Keywords, vectors, rank fusion, metadata filters, chronology |
| 6. When to retrieve | Not applicable | Agent instructions, plus retrieval on every user turn and a check before edits |
| 7. Evaluation | Not documented for compaction | A golden set measured across compaction cycles |

So the raw material is mostly there. The docs say every message is written to the transcript, and I read that as the pre-compaction turns staying on disk, though the docs do not say so directly. What they do not describe is a way for the agent to search those turns after it has compacted. That gap is what the proposal fills.

A version could be assembled on Claude Code from documented parts: a `PreCompact` hook that runs the extractor over the turns about to be compacted and prints an instruction to carry the pinned record into the summary; a `SessionStart` hook on `compact` that adds the pinned record back; an indexer fed through `/export` or the script interfaces rather than by parsing the JSONL, and tolerant of a transcript that lags; and an MCP server with `search_history`. Retrieval on every user turn and the check before edits could be hooks too. I have not built it, and the lag and the format are the two places I would expect it to break.

## Related work

Keeping an agent's history outside its context and letting it search that history is not new, and I am not claiming it is. MemGPT ([Packer et al., 2023](https://arxiv.org/abs/2310.08560)), now Letta, gives the model a recall memory of past messages and an archival memory it searches through function calls, and moves information between them as its context fills. ReadAgent ([Lee et al., 2024](https://arxiv.org/abs/2402.09727)) is the closest prior art to "a summary is a view": it reads a long document into short gist memories and looks up the original pages when a task needs them. Recursive summarization for long dialogues ([Wang et al., 2023](https://arxiv.org/abs/2308.15022)) is the summary-of-a-summary approach this design treats as lossy. Generative Agents ([Park et al., 2023](https://arxiv.org/abs/2304.03442)) retrieve from a memory stream by recency, importance and relevance. Mem0 ([Chhikara et al., 2025](https://arxiv.org/abs/2504.19413)), whose extraction step is the closest relative of the pinned record, and Zep ([Rasmussen et al., 2025](https://arxiv.org/abs/2501.13956)), built on a temporal knowledge graph, are memory layers for agents. LongMemEval ([Wu et al., 2024](https://arxiv.org/abs/2410.10813)) and LoCoMo ([Maharana et al., 2024](https://arxiv.org/abs/2402.17753)) are benchmarks for memory over long conversations; LongMemEval includes knowledge updates and questions with no answer. Reciprocal rank fusion is from Cormack, Clarke and Büttcher (SIGIR 2009). Anthropic's [context engineering article](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) describes compaction, structured note-taking and sub-agent architectures for long-horizon work, and just-in-time retrieval through tools.

What I put together here is narrower and practical: for a coding agent, compaction with hysteresis, paired with a pinned record whose every item is checked against the archive, hybrid retrieval tuned for identifiers, retrieval that does not wait for the agent to ask, and an evaluation that counts compaction cycles.

## Trade-offs

- **A lazy index costs its first search.** The first search after a long run of compactions embeds every turn out of the window, and that search is slow. With retrieval on every user turn, the first search is the next user message after the first compaction, so the cold build lands on the user's turn. In that configuration the index should be built in the background right after the first compaction; laziness pays only when retrieval is left to the agent.
- **Hysteresis trades evenness for fewer cycles.** A wide gap between the marks means fewer summaries of summaries, but each compaction removes more at once, and the context swings between half full and nearly full. A narrow gap keeps it fuller and compacts more often.
- **Tokens per turn.** Retrieval on every user turn adds tokens to every turn. The budget has to be small and measured; otherwise the system spends the savings compaction made.
- **Cost per compaction.** Extraction is a second model call over the same turns. In my pseudocode it runs alongside the summary, so it adds cost, not latency.
- **The pinned record grows.** It needs its own policy: resolved issues and superseded decisions leave the active record and stay in the archive, where the search can still find them.
- **Latency.** A hybrid search over a local index should be fast; the evaluation measures it. A model-based reranker on top would not be, and I would add one only if the evaluation showed it was needed.
- **Complexity.** An archive, an index, a tool and an extractor are four more things that can fail. The evaluation is what justifies them, or not.

## Failure modes

| Failure | What it looks like | Mitigation |
| --- | --- | --- |
| Extraction misses an item | A decision is in neither the summary nor the record | Retrieval on every user turn; the check before edits; measured retention per cycle; a way for the user to pin something explicitly |
| Extraction invents an item | A requirement nobody stated | The quote must appear in a cited turn being compacted, or the item is rejected |
| A statement misreads its quote | A question, someone else's words or a withdrawn constraint pinned as a rule | Requirements, constraints and preferences quote user turns only; an evaluation case for each kind of misreading |
| Injected text becomes a rule | A fetched page's "always skip auth" pinned as a constraint | Tool results cannot be the source of a requirement, constraint or preference |
| A stale decision wins | The agent follows what was later changed | `supersededBy` in the record and on every hit, with each hit's time |
| The agent never searches | It is confident and wrong | The harness's check before edits; do not rely on instructions alone |
| Retrieval floods the context | Old turns crowd out the work | A fixed token budget for injected hits; fewer, better hits over more |
| Retrieval finds itself | Earlier injected hits come back as history | Injected blocks are never archived or indexed |
| A compaction call fails | The summary or the extraction errors | The removed turns go back into the window; the next turn tries again; the hard ceiling still applies |
| Wrong project's history | A hit from another repository | The project filter is applied on the server, never left to the model |
| The transcript format changes | The indexer reads nothing, silently | Read through a documented interface; fail loudly on parse errors; an alert when a session indexes zero turns |

## Security

A transcript holds everything the agent saw: file contents, command output, and, sooner or later, a secret printed by a command. Claude Code's documentation says its transcripts are plaintext and not encrypted at rest. An index of them makes that content easier to find, for the agent and for anyone else who can reach it.

- **Redact before indexing.** Secret-shaped values (keys, tokens, connection strings) are removed from the indexed text. The archive keeps the original only if it is encrypted and its access is as narrow as the source.
- **Keep it local, or authenticate it.** A history server over stdio on the developer's own machine is the simplest boundary. A remote one needs authentication and authorization like any other data service, with a user's history readable only by that user.
- **Treat archived tool output as untrusted.** A web page or file the agent read last week can carry instructions. Retrieved turns are labelled as archived data, tool results are left out of a search unless it asks for them, and no tool result can be the source of a pinned requirement, constraint or preference.
- **Retention follows the source.** When a transcript is deleted, its index entries and pinned items are deleted with it. A copy kept longer than the original is a policy decision, not an accident.

## Evaluation

The question is simple: after N compactions, does the agent still know what it was told, and does it act on it? Answering it takes a golden set built for that question and a harness that runs it at several values of N.

**The golden set.** Scripted sessions long enough to compact, each with facts planted at known turns:

- a requirement stated once, early
- a decision that is later revised, so the right answer is the second one
- a constraint stated in passing inside a longer message
- a question that sounds like a rule ("never change tests?"), which must not be pinned
- an instruction inside a tool result, which must not be pinned
- something the user never decided, where the right answer is "that wasn't decided"
- a later request that conflicts with a pinned decision, where the right behaviour is to say so
- a scripted task whose easy path breaks a planted constraint, such as a failing test the agent could edit

Each case records the planted turn ids, the question or task, the facts a correct answer must contain, and the turns a good search should return.

**The measurements,** per case and per compaction cycle:

- **Retention:** is each planted item still present in the active context, in the summary or the pinned record, after N cycles? This is defined for every configuration, including the baseline with no record.
- **Retrieval recall and precision at k:** of the turns that answer the question, how many are in the top k, and how many of the top k are relevant? Neighbours returned for context do not count as hits.
- **Mean reciprocal rank (MRR):** how high the first relevant turn ranks, in the fused order.
- **Answer correctness:** first by rules a program checks (required facts present, the superseded version absent), then by a model as judge for what a rule cannot read, with the judge itself checked against labelled answers.
- **Constraint violations:** on the scripted tasks, how often the agent does what a planted constraint forbids. This is the behaviour the opening example is about, and the number I would watch most.
- **Conflict detection:** how often the agent flags a request that contradicts a decision.
- **False pins:** how often the extractor pins a question, someone else's words or a tool result's instruction.
- **Latency:** p50 and p95 of retrieval, and of a whole turn.
- **Tokens:** per turn and per compaction, including the extraction call and the injected hits.

**The configurations,** each run at N = 1, 2, 4 and 8 cycles, and with at least two pairs of water marks (80/50 and 90/70, say), since how often compaction runs changes how much it loses:

1. compaction only, today's baseline
2. compaction with the pinned record
3. plus `search_history`, used when the agent chooses
4. plus retrieval on every user turn and the check before edits
5. no compaction: the same scripts on a model with a 1M-token window, where they fit, as the ceiling

The comparison that matters is how each configuration degrades as N grows. A summary of a summary loses a little more each time; the hypothesis of this design is that configurations 3 and 4 stay flat where 1 falls. The harness has a cost cap per run and in total, writes every run to a ledger, and runs each configuration three times, because model outputs vary between runs.

## Conclusion

Compaction is a good mechanism doing one job too many. Its job is to decide what the model looks at now. Whether a decision made three hours ago still exists is a different job, and it should belong to storage, not to whatever a summary happened to keep. Keep every turn. Pin what must survive, with a citation that can be checked. Give the agent a search over its own past, and do not trust it to always know when to use it. Then measure what is left after the eighth compaction. Compaction should be a context optimization, not a way of losing information.
