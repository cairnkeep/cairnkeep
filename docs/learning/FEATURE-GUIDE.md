# Cairnkeep feature guide

**Baseline:** Cairnkeep 2.30.0

This is the step-back map for choosing and operating Cairnkeep features. The
[course labs](https://github.com/cairnkeep/cairnkeep-course-labs) provide one
synthetic Trail Ledger project with tagged states from a plain application to
offline evaluation. Detailed contracts remain in the linked operating,
storage, privacy, and lesson documents.

Guided setup and the maintained Pi memory extension shipped in v2.11. The v2.12
harness registry adds first-class Codex project setup without granting project
trust. See [L03](lessons/L03-first-project.md) and
[L23](lessons/L23-guided-setup.md) for the tested boundaries.
Version 2.13 adds local Git-linked work evidence around all generated harness
launchers; [L13](lessons/L13-session-evidence.md) covers its privacy and
retention contract.
Version 2.14 adds OKF 0.1/0.2 import, structured provenance,
deterministic links, and reviewed OKF 0.2 export; see
[L24](lessons/L24-okf-exchange.md).
Version 2.30 extends L24 with OKF 0.3 current-review timestamp checks, root
metadata and replacement links. The 0.2 export format remains unchanged.
Version 2.15 adds local bounded playbooks and private outcome receipts; see
[L25](lessons/L25-playbooks.md).
Version 2.15.4 makes generic task-derived, project-scoped retrieval the first
tool or command, puts bounded playbook signal values inline, and adds
event-scoped check help to executable receipt guidance. Retrieval remains a
locator and actual tool invocation must be verified from runtime evidence.
Version 2.20 adds OpenCode 2.0.24 plugin and compaction compatibility plus
operator-invoked ecosystem evidence runners; see
[L27](lessons/L27-ecosystem-evidence.md).
Version 2.21 adds the formal threat model, a read-only local security posture
check, portable-path adversarial coverage, bounded HTTP requests, and repository
supply-chain gates; see [L28](lessons/L28-security-assurance.md).

Version 2.22 adds the default-off direct-memory protocol audit, including
explicit native Codex exec exports. See the L16 memory-protocol supplement;
protocol observations and independently verified task correctness remain
separate evidence, not a claim of model improvement.

Version 2.23 adds opt-in hybrid memory retrieval, explicit query aliases and
match/source/conflict explanations without changing legacy defaults. See
[memory retrieval](../memory-retrieval.md), [L04](lessons/L04-memory-fundamentals.md)
and its recording supplement. The synthetic Markdown comparison measures
retrieval policy, not general task quality or a storage-format advantage.

Version 2.24 adds an optional, separately configured ranking
service, not a chat agent or memory authority. It remains default-off. See
[its bounded provider comparison and regression](../memory-retrieval.md#optional-learned-reranking)
before enabling it; L04 and its recording supplement cover the privacy,
doctor and fallback controls.

Version 2.25 adds the separate default-off team-continuity preview: selected
project context, exact human review, revocable project roles and an additional
local stdio MCP bridge. Installing it enables no sharing. L29/V29 cover its
bounded trial and the distinction between preview availability and production
admission; team search does not use personal-memory embeddings or reranking.

Optional 2.28 [explicit memory feedback](../memory-feedback.md)
adds provenance-bearing context search and opt-in, session-bound self-reported
usefulness records. It changes no ranking by collection alone and grants no
truth, approval or sharing authority. L26 covers the project ledger, expiry and
exact-selection forget boundary; production conversion is not provided.
Separate experimental ranking is default off, bounded to same-store adjacent
swaps and showed no held-out gain. Prefer collection-only; do not advertise
self-reported votes as verified facts or a model-quality improvement.

The [combined continuity workflow](../memory-continuity-workflow.md) joins
freshness, explicit links, maps, provenance search and feedback in a disposable
opt-in exercise. It now tests real MCP stdio/HTTP and managed restore
together, with independent Markdown and curation/call costs. Ordinary query
ranking shows no gain; an extra-curated seven-call linked workflow is a different
comparison. Ordinary-memory runtime prerequisites remain unchanged; no production enrollment,
new harness UI qualification or completed video is implied.

## The three-layer model

1. **Memory server:** an MCP process that owns scoped durable storage. The
   default stdio setup runs on the current machine; installation never
   discovers or selects a remote host.
2. **Project scaffold:** launchers, private environment, and `.planning/`
   policy/derived-knowledge files reconciled by `cairn setup`; `cairn bootstrap`
   remains the deterministic compatibility primitive.
3. **Operating layer:** harness commands, agents, and hooks installed by
   `cairn sync --apply` or the harness-specific equivalent.

Run setup in that order, then confirm `cairn doctor`, `cairn sync --check`, and
`cairn memory path` before trusting the installation.

## Recommended adoption sequence

| Stage | Add | Stop here when |
|---|---|---|
| 1 | Local memory, review, recall, history | Durable project context is the only goal |
| 2 | Wiki, alignment, graph, repository/security review | Tracked derived knowledge and quality workflows are sufficient |
| 3 | Backup, migration, multiple-machine routing | Storage placement and recovery are predictable |
| 4 | Document RAG or context exploration | An optional external corpus or faster repository exploration is justified |
| 5 | Trajectories, notes, compaction, artifacts, Git work evidence | Local session evidence has an explicit retention purpose |
| 6 | Typed nodes and capability governance | Filtering and centrally inspectable feature state are needed |
| 7 | Evaluation and ablation | A concrete change needs bounded measurement |
| 8 | Validated skill improvement | Repeated resolved hindsight warrants a measured skill change |
| 9 | Least-authority MCP profiles | A client should receive fewer tools than the default catalog |
| 10 | Immutable context packs and OKF exchange | Reviewed external context should be pinned or exchanged without becoming memory |
| 11 | Bounded project playbooks | Agents should select proportional workflow checks under inspectable local policy |

Every stage is independently useful. Stages 4-8 are opt-in and are not
prerequisites for ordinary memory.

## Core and derived knowledge

| Surface | Interface | Default and storage | Verify or reverse | Course checkpoint |
|---|---|---|---|---|
| Scoped memory | `/remember`, `/recall`, MCP memory tools | Available after MCP registration; named/global DBs under `CAIRN_AGENTFS_BASE_DIR`, project DB under `<server-cwd>/.agentfs/` | Recall in a new session; use reviewed delete/supersession rather than filesystem removal | `course-02-memory` |
| Memory lifecycle | `/memory-review`, `memory_supersede`, `memory_history`, reviewed apply/invalidate tools | Durable history; no automatic promotion | Inspect key history and provenance | `course-02-memory` |
| Wiki and alignment | `/wiki-ingest`, `/wiki-query`, `/wiki-lint`, alignment files | Written only when invoked; reviewable `.planning/` artifacts | Re-run lint, inspect source citations, revert tracked changes normally | `course-02-memory` |
| Local code graph | `cairn graph build|query|status|diff|explain|path`; `/graphify` delegates | Default off; optional isolated `graphify` executable; incremental work under `graphify-out/`, published view under `.planning/graphs/` | Ignore both derived locations; check status and source before trusting a result; use `--force` only after intentional deletion; uninstall adapters separately | `course-08-graph` |
| Repository quality | `/repo-review`, `/security-audit` | On-demand workflow; findings are hypotheses until reproduced | Require file/line evidence and regression tests | `course-03-quality` |
| Security posture | `cairn security doctor [--project PATH] [--json]` | Read-only local configuration and permission inspection; no network; token values never emitted | Resolve failures, decide warnings explicitly, and re-run after exposure or authority changes | Disposable source checkout, L28 |
| Guided project setup | `cairn setup [PATH]` selectors; deterministic `--git`, `--harness`, `--memory`, and `--yes` flags | Arrow-key Git/memory choices and harness checkboxes in capable terminals; text fallback otherwise; reconciles only selected assets; private `.ai/cairnkeep.json`; machine sync is never automatic | Repeat deterministically, run doctor, or replay its recovery command; Git-less mode remains limited | `course-12-guided-setup` |
| Codex project memory | Select `--harness codex --memory local` | Writes `.codex/config.toml` plus POSIX/native Windows launchers; local stdio; user-wide configuration and trust remain untouched | Review the MCP table, accept Codex project trust, run doctor, and relaunch; uninstall is backup-first | `course-01-bootstrap` |
| Workflow playbooks and durable-context guidance | `cairn playbook check start|check|finish`; project `minimal`, `balanced`, or `strict` policy; managed `AGENTS.md` retrieval protocol | Balanced by default; private `.ai/playbooks.json`; one task-derived project search when applicable; optional receipts in `.agentfs/playbooks/`; checks are offline and execute nothing | Verify the actual memory tool event and maintained source, inspect status/digests, enforce truthful `must` evidence, inspect receipts, reset overrides, remove only the managed `AGENTS.md` block | `course-13-playbooks` |

## Storage and optional topology

| Surface | Enable | Data/network boundary | Verify or reverse | Course checkpoint |
|---|---|---|---|---|
| Backup/restore | `cairn memory path|export|import` | Export is WAL-safe for named/global DBs and requires `sqlite3`; import backs up replaced DBs and is not a merge | Restore first into a disposable store, then run doctor/recall | `course-04-operation` |
| Remote memory | Explicit authenticated HTTP server plus explicit client URL/token | Storage belongs to the server host; project headers route but are not authorization | Inspect effective routing and run legacy/project canaries; revert client registration to stdio | `course-04-operation` |
| Multiple machines | Deliberate local-per-machine or shared-server policy | No automatic account, host, or endpoint discovery | Predict the server process and DB path from each launcher before use | `course-04-operation` |
| Document RAG | Configure the optional RAG endpoint/key and workspace | Selected documents may leave the repository for the configured service | Verify citations and sync status; unset configuration to return to standalone memory | `course-04-operation` |
| Context exploration | Configure an operator-owned exploration binary or route endpoint | Source/context goes only to the selected local or remote component | Check citations/cache; remove variables and relaunch | `course-04-operation` |
| Containers | Rootless memory or workspace launcher | Named volumes persist; shared checkout mode is read/write, sandbox mode copies into a volume | Inspect mounts/volumes; remove only explicitly named disposable resources | `course-04-operation` |
| Managed overlays | Separate distribution manifest, wrapper, profile lock, fleet and rollback gates | Policy and secrets belong in the private distribution/machine config, never core | `overlay info`, doctor, fleet dry run/current state, rollback | `course-04-operation` |
| MCP tool profiles | `cairn mcp-tools set full|read-only|custom` | Strict mode-`0600` project config; process overrides take precedence; profile only removes tools | Inspect catalog/status digest; reset and restart MCP | `course-10-trust-context` |
| Context packs | Manual local or commit-pinned Git install plus project enablement | Immutable objects and atomic pointers under `CAIRN_PACK_BASE_DIR`; no background sync | Validate, inspect digest, check/apply update, disable/remove | `course-10-trust-context` |
| OKF exchange | `cairn pack validate-okf`, `import-okf`, and preview-confirm `export-okf` | Local import/export by default; explicit file/shared-note allowlist; redacted output | Inspect diagnostics/provenance/output list; exact-digest apply; disable/remove imported pack | `course-10-trust-context` |
| Pi local stdio memory | Select Pi during setup, then explicitly run `cairn sync-pi --apply` | Local memory-server child; dynamic effective tool catalog; annotations retained in trusted details, not a native Pi field | `cairn sync-pi --check`, `cairn doctor`, cancel one call, then observe awaited shutdown with no orphan | `course-12-guided-setup` |
| OMP local stdio memory | Select OMP during setup, then explicitly run `cairn sync-omp --apply` | Local memory-server child; dynamic effective tool catalog; capture stages candidates for review | `cairn sync-omp --check`, `cairn doctor`, cancel one call, then verify session-stop staging and no orphan | `course-12-guided-setup` |

## Evidence, governance, and measurement

| Surface | Explicit opt-in | Restart | Inspect and clean up | Course checkpoint |
|---|---|---|---|---|
| Trajectories | `CAIRN_TRAJECTORY_CAPTURE=1` | Relaunch harness | `cairn trajectory list|show|prune`; local, redacted, bounded, reasoning omitted | `course-05-evidence` |
| Local session evidence (unreleased) | An existing local capture; no new flag | None | `cairn trajectory search` and `read` with an explicit project; historical evidence only | L13, L30 |
| Hindsight notes | `CAIRN_NOTE_DISTILLATION=1` | No online callback; run job separately | `cairn notes distill|search-error|doctor|promote`; promotion requires corroboration/confirmation | `course-05-evidence` |
| Note enrichment | Distillation plus separate enrichment flag, endpoint, key, and model | No server restart for the offline job | Failure leaves deterministic note usable; unset enrichment flag | `course-05-evidence` |
| Compaction continuity | `CAIRN_COMPACTION_CAPTURE=1` | Sync assets and relaunch harness | Inspect provenance/age; remove retained local artifacts explicitly | `course-05-evidence` |
| Artifact tools | `CAIRN_ARTIFACT_STORE=1`; HTTP needs a second flag and existing HTTP auth | Restart MCP server when tool exposure changes | `cairn artifact list|show|delete|prune` with dry runs | `course-05-evidence` |
| Git-linked work evidence | `CAIRN_WORK_EVIDENCE=1`; optional patch also needs `CAIRN_WORK_EVIDENCE_PATCH=1` and the artifact store | Relaunch through a generated harness launcher | `cairn evidence list|show|delete|prune|doctor`; local only, no restore/apply | `course-05-evidence` |
| Typed nodes/import | `CAIRN_TYPED_MEMORY_NODES=1` | Restart MCP server; tool schema changes | Hard-filter search; dry-run, replay-safe import; `cairn doctor --repair` only for derived state | `course-05-evidence` |
| Capability contract | `CAIRN_CAPABILITY_CONTRACT=1` | MCP changes require restart; operating changes apply next invocation | `cairn capabilities list|status|enable|disable|reset|logging`; digest identifies state only | `course-06-governance` |
| Evaluation | `CAIRN_EVAL=1` for the coordinator process | No harness chosen by Cairnkeep | `validate` before `run`; inspect report, missingness and evidence scope; dry-run prune/delete | `course-07-evaluation` |
| Memory protocol audit | `CAIRN_EVAL=1` for the audit process | No restart; existing normalized trajectory or single-turn Codex exec JSONL export | `eval protocol --trajectory PATH` or `--codex-jsonl PATH`; fixed-code observations, no writes/network; caller-asserted capture authorization; task quality and indirect effects not certified | L16 supplement |
| Validated skill improvement | Reviewed recurring hindsight; proposal adapter; `CAIRN_EVAL=1` for evaluation | No server restart; explicit subprocesses only | `cairn skill list|show`; exact-digest apply; concurrent-edit-safe rollback | `course-09-skill` |
| General meta-agent loop | Not shipped | Not applicable | Playbooks select bounded existing actions; no generic configuration loop, command language, or scheduler | `course-07-evaluation` |
| Pack retrieval and skills | `CAIRN_CONTEXT_PACKS=1`; HTTP needs separate consent; skills need exact-digest approval | Restart MCP server | `cairn pack skills`; revoke approval or disable pack; no automatic execution | `course-10-trust-context` |
| Ecosystem evidence runners | Explicit script invocation plus caller-supplied binaries/model configuration | None; disposable processes only | Temporary state is removed by default; inspect the JSON report and pinned evidence | Disposable source checkout, L27 |
| Security assurance | `cairn security doctor`; repository security workflows and offline gates | No restart for diagnostics; runtime HTTP bounds apply after server restart | Inspect failures/warnings, run security baseline and smoke gates, read residual risks | Disposable source checkout, L28 |

## Harness and maintenance checks

- Use a generated launcher so project environment and hooks are repeatable.
- For Codex, review `.codex/config.toml` and accept project trust; no machine
  sync is required for the memory-only integration.
- Run `cairn sync --check` after every core upgrade; apply only reported drift.
- Run `cairn sync-pi --check` when the Pi memory/trajectory/graph/playbook assets are installed.
- Run `cairn sync-kimi --check` when the optional Kimi graph/playbook Skills are installed.
- Use `cairn doctor --repair` only after preserving the affected store and only
  for repairable derived indexes/metadata.
- Use `cairn uninstall --dry-run` before uninstall; durable memory is retained
  unless purge is explicitly requested.
- Revisit the [storage guide](../storage.md) and
[privacy/data-flow guide](../privacy-and-data-flow.md) before enabling a new
network or retention path.

## Context intelligence

L26 joins five related surfaces without collapsing their authority boundaries:

- the frozen retrieval benchmark measures relevance, context cost, latency,
  mutations, and forbidden leakage offline;
- context-pack trees and hierarchical summaries support progressive disclosure,
  while omitted options retain compatible flat content search;
- opt-in result digests can produce content-free usage receipts linked to work
  evidence;
- trajectory extraction creates an immutable proposal that must be reviewed and
  applied by exact digest before it becomes durable memory;
- the OpenViking adapter is optional read-only domain retrieval, with
  AnythingLLM still the default and Cairnkeep still owning memory and evidence.

See [L26](lessons/L26-context-intelligence.md), its
[video script](video-scripts/V26-context-intelligence.md), and the
[context-intelligence reference](../context-intelligence.md).

L26 also has a clearly separated opt-in 2.28 supplement for
explicit entities, aliases and evidence-backed links in disposable tracked
stores. It covers ambiguity, stale association invalidation, possible conflicts
and equal-information native/Markdown replay, not automatic graph extraction or
general model/human quality gains. See [memory connections](../memory-connections.md).

The same opt-in supplement now includes [compact memory maps](../memory-maps.md):
bounded deterministic prefix/entity orientation, current source provenance and
freshness/ambiguity labels. Legacy data stays untracked. Follow with exact reads;
no automatic startup injection or provider is involved. L04/L05/L07/L14 and V04
explain the 4 KiB default/8 KiB hard complete-frame budget, scope isolation and
private disposable cache. This does not change released course prerequisites.

## Companion evaluation

L27 keeps adjacent tools in separate layers. MemFork is evidence for
branchable speculative state, CLM projects the current request, and Ollaya can
produce advisory typed decisions. None receives Cairnkeep's durable-memory,
approval, project-isolation, or release authority. See
[L27](lessons/L27-ecosystem-evidence.md), its
[video script](video-scripts/V27-ecosystem-evidence.md), and the pinned
[evidence report](../research/ecosystem-evidence-2026-10.md).

## Optional team continuity preview

The `cairn team` surface, included from 2.25.0, is default off and separate from local
memory. It adds project-scoped credentials/roles, immutable selected proposals,
human-only review and an additional local stdio MCP bridge. It never scans
personal memory or automatically installs a harness entry. Serving requires
separate HTTP consent; this JSON API is not OAuth remote MCP HTTP.

From 2.26.0, `cairn team connect` plans an additive project-local connection,
`cairn team doctor --client` checks authenticated metadata, and `disconnect`
supports drift-aware recovery. Both client and team API must be 2.26 or newer.
These commands do not enroll users or enable sharing automatically. See the
[guided recipe](../team-onboarding.md#guided-connection-226-or-newer).

From 2.27.0, [team operations](../team-operations.md) adds optional authenticated
paging, capacity diagnostics and offline, backup-bound audit archival. Upgrade
client/API/admin binaries together. Archival defaults to a no-write plan and
requires exact-digest apply; it alone upgrades the separate team store to v2.
Keep every archive and backup. Installation never compacts or activates a team.

Authority is rechecked per request. Backup/restore validates integrity and
revokes restored credentials; retention is manual, and logical deletion is not
physical erasure. Feature/profile changes require restarting the bridge;
revocation and membership changes take effect on existing clients.
Removing the MCP entry or disabling its service stops team access without
changing personal memory. Uninstall retains the separate store.
Read [the reference](../team.md), [L29](lessons/L29-team-continuity.md) and its
[V29 rehearsal brief](video-scripts/V29-team-continuity.md).
The governed internal review and approved isolated native pilot are complete;
neither substitutes for independent production review and a deployment-specific
approved real-data pilot. This is a bounded experimental preview, not general
production admission.

## Evidence and continuation (since 2.29.0)

See [the local evidence/continuation guide](../evidence-continuity.md) and
[L30](lessons/L30-evidence-continuation.md). Explicit `wiki-evidence` checks,
non-consuming `continuation` packets and `proposals consolidate` are local-only
CLI additions. No startup hook, MCP tool, provider, restart, storage conversion
or automatic durable promotion is added. Private records are retained on uninstall
and require a separate backup; earlier released feature readiness is unchanged.
