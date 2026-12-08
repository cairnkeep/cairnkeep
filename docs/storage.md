# Memory storage and deployment

Since 2.29.0, explicit local [evidence and continuation records](evidence-continuity.md#storage-rollback-and-qualification)
live privately under `.agentfs/local-context/{wiki-evidence,continuations}/`.
Multi-session proposals reuse `.agentfs/memory-proposals/`. Generic memory export
does not include these directories; back them up separately. Ordinary uninstall
retains them. No existing store migration or automatic data transfer is added.

## The placement rule

Cairnkeep stores memory on the filesystem of the machine running the
`cairn-memory` server process. It does not discover a cloud service, VPS, or
shared host, and installing the npm package does not contact one.

The standard registration is local:

```bash
claude mcp add cairn-memory -s user -- cairn memory-server
```

This starts `cairn memory-server` as a local stdio child process. With that
registration, memory remains on that computer.

| Scope | Database path |
|---|---|
| `project` | `<server working directory>/.agentfs/project.db` |
| Opt-in session trajectories and capability callback state | `<harness project root>/.agentfs/trajectory.db` |
| Opt-in local artifacts and compaction revisions | `<project root>/.agentfs/artifacts.db` |
| Opt-in Git-linked work evidence | `<Git root>/.agentfs/work-evidence/v1/` |
| Opt-in evaluation reports and note snapshots | `<project root>/.agentfs/eval/experiments/<experiment-id>/` |
| Immutable context-pack objects and source records | `${CAIRN_PACK_BASE_DIR:-~/.cairnkeep/packs}/objects/` and `sources/` |
| Digest-pinned context-pack project pointers and approvals | `${CAIRN_PACK_BASE_DIR:-~/.cairnkeep/packs}/projects/` |
| Optional context-pack embedding cache | `${CAIRN_PACK_BASE_DIR:-~/.cairnkeep/packs}/cache/` (outside immutable objects) |
| Opt-in derived hindsight notes | `${CAIRN_AGENTFS_BASE_DIR:-~/.cairnkeep}/notes/` |
| Any named/global scope, such as `identity` or `work` | `${CAIRN_AGENTFS_BASE_DIR:-~/.cairnkeep}/<scope>.db` |

For the local launchers, the server working directory is normally the project
root. Bootstrap installs `.agentfs/.gitignore` so private project memory is not
accidentally committed. SQLite may also create `-wal` and `-shm` sidecar files.

Private-file protection is platform-equivalent rather than mode-identical.
Linux and macOS use `0600` files and `0700` directories. Native Windows removes
inherited ACLs and grants access only to the current SID, Local System, and the
built-in Administrators group. `cairn doctor` fails closed when a managed MCP
profile or context-pack pointer has broader access. Context-pack objects also
receive a read-only attribute after their content digest is verified.

Where this document names a generated `revert.sh`, native Windows produces the
equivalent backup manifest and `revert.ps1`; it restores exact bytes and the
Windows ACL contract rather than emulating POSIX mode bits.

`CAIRN_LLM_API_URL` and `CAIRN_MEMORY_EMBEDDING_URL` select optional model
services used to process/search memory. They do not change where the SQLite
databases are stored. Git-provider and routing configuration do not change
storage either.

`memory_search` can optionally select [hybrid retrieval](memory-retrieval.md).
This changes read-time ranking only: aliases are request hints, explanations
are returned to the caller without a new log, and original memory text remains
authoritative. No new store, migration or automatic memory capture is introduced.

Trajectory storage is deliberately separate from MCP memory. The harness hook
writes `.agentfs/trajectory.db` on the client machine where Claude Code,
OpenCode, or Pi is running; it is never redirected to the remote HTTP memory server.
The database contains versioned full-session records and small time-ordered
indexes. Defaults are 5 MiB per serialized session, 256 MiB logical total and
30 days retention. Capture and `cairn trajectory prune` remove expired records
and then the oldest records needed to meet the logical budget. `prune
--dry-run` reports the same decision without changing the database.

`trajectory search` and `trajectory read` (since 2.31.0) use a read-only
snapshot of this same store. There is no extra evidence index, cache or
export. A search scans up to 256 sessions or 32 MiB of serialized records,
with an 8 MiB per-session evidence ceiling. If the ceiling is reached, narrow
the date or session filter: the command does not silently skip an oversized
record and continue. Later reads see completed prune or replacement
transactions; a concurrent read already in progress may finish against its
earlier snapshot. The session digest identifies the stored revision but is
not an authenticity or current-state guarantee.

## Playbook policy and receipt storage

The project policy is `.ai/playbooks.json`, a strict schema-versioned file with
private permissions. It contains a built-in profile name and bounded overrides
for canonical actions only. The effective policy digest is derived from its
canonical meaning, so formatting changes do not create a different policy.

Recorded outcomes are immutable JSON files under
`.agentfs/playbooks/receipts/`. Each receipt is at most 8 KiB and binds the
canonical project identity, policy and decision digests, local actor assertion,
session, event, action, outcome, bounded reason, and timestamp. The store is
private, capped at 10,000 receipts, and rejects symlinks, unsafe file kinds,
unsafe permissions, and malformed bytes. It deliberately contains no prompts,
source bodies, diffs, credentials, or environment snapshots.

Back up `.ai/playbooks.json` with project configuration and
`.agentfs/playbooks/` with other project-local evidence. Copying receipts does
not make their actor authenticated. Run `cairn playbook doctor --project PATH`
after a restore. Ordinary uninstall removes the setup-owned policy and managed
instruction block backup-first, while retained `.agentfs` evidence follows the
normal project-data retention choice.

## Capability callback storage

Managed operating callbacks use two separate versioned KV namespaces inside
the existing project-local `.agentfs/trajectory.db`:

- `capability-callback/v1/pending/` contains bounded transient issuance
  markers for operating starts.
- `capability-callback/v1/record/` contains immutable retained final callback
  records.

No capability state exists in exact legacy master-off operation. With the
master contract on, a target-enabled invocation creates no lease or final when
either measurement consent is off. A target-disabled invocation still blocks
before owner I/O in that unmeasured branch, but likewise writes no state. Only
all three consents may create the recoverable lease and, for a disabled target,
atomically settle it as exactly one value-free `disabled` final.

An issuance marker contains only the strict operating-handle allow-list:
schema version, capability/invocation/correlation identifiers,
harness/source/transport classifications, start time, effective state source,
and configuration digest. It contains no arguments, results, errors, paths,
prompts, queries, secrets, or arbitrary metadata. A marker is not a trajectory
session, trajectory start, or callback start record. It is consumed once by a
matching finish or defensive invalidation and is never exposed as final
callback evidence.

Both namespaces are project-local state, not trajectory sessions: the existing
`trajectory/v1` session envelopes, keys, indexes, CLI, and path are unchanged.
There is no database migration, mirror, or second callback database. The file
is created with mode `0600`; its SQLite `-wal` and `-shm` files remain in the
same sensitive backup boundary.

Each eligible completed invocation consumes its exact recoverable lease and
appends one immutable final record in the same immediate transaction. This
settlement is atomic and idempotent: duplicate success, error, timeout,
disabled, or abandonment attempts cannot append or rewrite another final.
Crash recovery and SessionEnd/plugin-disposal cleanup consume only unfinished
leases as abandonment; they never replace a settled terminal. Callback age retention reuses
`CAIRN_TRAJECTORY_RETENTION_DAYS` (default 30 days). Each namespace has an
independent 10,000-record cap that prunes its oldest keys.
Expired issuance is consumed without a final record, and a final record older
than the current retention cutoff is not appended. Existing trajectory session
byte limits and total-store accounting remain session contracts; callback
state does not change their schema or path.

The namespaces are strictly local. Stdio MCP callbacks, offline notes, and
guarded local harness commands may persist final evidence only after all three
consents pass. Pending issuance and final records are never redirected through
HTTP or remote project storage. Authenticated HTTP callbacks are skipped:
there is no remote/HTTP callback persistence, server-base-directory mapping,
payload delivery, telemetry, export, or network delivery. Disabling logging
stops future records, invalidates an already-issued operating marker at finish,
and does not delete retained final rows.

Default uninstall retains `.agentfs/trajectory.db` and its sidecars exactly.
It removes the managed `.ai/capabilities.json` only after backing it up, and
the generated `revert.sh` restores the exact bytes and mode. An explicit
`cairn uninstall --purge-memory PROJECT` backs up and removes the entire
project `.agentfs/` boundary, including trajectory sessions and callback rows;
its `revert.sh` restores that boundary byte-for-byte. Back up the database and
sidecars together while moving or inspecting a project.

Hindsight notes are also separate derived data. They are human-readable
Markdown below `notes/projects/` and `notes/shared/`, with a local schema-v1
manifest and lock directories below `notes/.cairnkeep/`. Project paths are
represented in visible filenames by readable slugs plus stable local hashes;
the hidden local manifest retains the canonical project root needed for later
all-project runs. Occurrence provenance is capped at 1024 entries per note and
the processed-session ledger at 4096 digests per project. Note bodies do not
expire automatically: inspect/delete them according to your own retention
policy. Trajectory pruning does not delete already-derived notes.

## Git-linked work evidence

`CAIRN_WORK_EVIDENCE=1` stores private, atomic JSON records below
`<Git root>/.agentfs/work-evidence/v1/records/` and append-only link sets below
`links/`. The root is resolved with the system Git executable; ancestor
symlinks, non-regular records and malformed data fail closed. Files and
directories are hardened with the same platform-specific private-permission
boundary used by other local stores.

Each record is immutable after it moves from pending to complete. Completion
captures the final Git observation and an overall digest; it never rewrites the
start observation. A crash can leave a pending record, which `cairn evidence
doctor` reports. Doctor may report permissions, corruption and temporary
remnants, but does not infer or manufacture a missing end state.

Defaults are 30 days, 64 MiB of local metadata, 4,096 touched path labels and a
1 MiB optional patch cap. Capture and `cairn evidence prune` apply the age and
budget policy. `delete` and `prune` support dry runs. Patch bodies, when doubly
enabled, are ordinary redacted artifacts in `.agentfs/artifacts.db`; the
evidence record keeps only the artifact identifier and digest relationship.

Default uninstall retains the project `.agentfs` tree. Explicit
`--purge-memory` follows the existing backup-first project-store boundary and
therefore includes work evidence. Memory export does not include it.

## Artifact storage

Artifacts are deliberately separate from memory and trajectories. Local
compaction hooks, recovery, operator commands, and stdio MCP tools use
`<project>/.agentfs/artifacts.db` with restrictive permissions. Existing
memory/trajectory databases are not migrated, rewritten, or mirrored into it.
SQLite `-wal` and `-shm` sidecars share the same sensitive backup boundary.

The schema-v1 authoritative rows are immutable full envelopes containing ID,
kind, creation time, stable session reference, optional typed-node reference,
media type, logical/stored bytes, digest, provenance, redaction/truncation
metadata, optional supersession, and bounded content. Small derived namespaces
hold created/session/kind indexes, request-dedupe bindings, monotonic
`compaction/sequence/<session>` counters, and latest session/project pointers.
Artifact indexes contain value-minimized metadata and references, never bodies.
Full record, indexes, dedupe, counter, and pointer updates share one immediate
transaction. An identical retry returns the existing ID; changed content
appends a new immutable revision. Deleted revision numbers are never reused.

Defaults are 1 MiB per artifact, 16 MiB per session, 256 MiB total, 30 days,
eight compaction revisions per session, and a 256 KiB generated-file snapshot
cap (or the lower artifact cap). Automatic retention applies age and revision
limits, then removes the oldest eligible records to meet session/store budgets.
It protects the newest valid project compaction. Explicit delete or
`cairn artifact prune --include-protected` may remove that record. Hard delete
removes content, indexes, dedupe rows, and affected pointers; there is no
tombstone or hidden retained body.

`cairn doctor` validates SQLite integrity, schema, authoritative envelopes and
digests, derived indexes, dedupe state, revision pointers, and retention state.
`--repair` rebuilds only safely derived indexes/dedupe/pointers from valid full
records. Unsupported schema, invalid full records, digest mismatch, or SQLite
corruption remains failed and untouched; preserve `.agentfs/artifacts.db` and
its sidecars before manual inspection.

Generated-file `path_label` values are contained project-relative labels only.
They are never dereferenced by MCP, CLI, capture, doctor, or recovery. Binary
or oversized candidates become metadata-only; optional inline text is bounded.

For separately enabled HTTP artifact access, the server requires a validated
`X-Cairn-Project` and derives the database under the server-side configured
base directory as `${CAIRN_AGENTFS_BASE_DIR}/<project-id>/.agentfs/artifacts.db`.
Clients cannot supply a filesystem path, and different project identities use
separate derived roots. The bearer token still defines the trust domain.
Neither `CAIRN_ARTIFACT_HTTP` nor remote memory registration redirects local
compaction hooks or trajectories.
Artifact backup follows the project `.agentfs/` backup boundary described below.

## Evaluation report and note-snapshot storage

Evaluation is disabled by default. When `CAIRN_EVAL` is explicitly enabled and
an operator confirms a run, each experiment is stored below
`<project>/.agentfs/eval/experiments/<experiment-id>/`. `report.json` is the
canonical complete replacement checkpoint; it is rewritten atomically after
schedule creation and every terminal, distillation, cancellation, and cleanup
transition. An interrupted run therefore remains an inspectable `partial`
report rather than an inferred success or failure.

The eval root and experiment directories are mode `0700`; `report.json` is
mode `0600`. A report is limited to 16 MiB by default (64 MiB is the hard
implementation ceiling), and one root admits at most 10,000 experiment
directories. Task sets contain at most 10,000 tasks and input/configuration
files at most 4 MiB. Experiment-owned note snapshots live under
`<experiment-id>/snapshots/`; one snapshot contains at most 10,000 files and
16 MiB. Snapshot files are mode `0400` and their directories are made
read-only after creation. Each Run 2 receives a separate read-only task-local
copy; digests are checked before and after exposure.

Reports contain versioned observations, reproducibility digests, optional
metrics, populations, missingness, warnings, and strict component identifiers.
Snapshots contain only the same task's distilled note files plus their
relative-path/byte/digest manifest. Both remain sensitive local data even
though prompts, model outputs, arbitrary stdout/stderr, environment snapshots,
and secret values are structurally excluded from reports.

There is no automatic age deletion. Operators inspect with `cairn eval report`,
remove one validated contained experiment with `cairn eval delete`, or apply
oldest-eligible removal with `cairn eval prune --older-than-days N` (default
30 days). Both destructive commands have `--dry-run`; malformed, tampered,
unsafe-mode, symlinked, or path-escaping trees fail closed. A hard delete or
prune removes the selected experiment directory, including its report and note
snapshots, without a hidden tombstone. Cancellation retains the partial report
and completed snapshot checkpoints until one of these explicit operations or
an uninstall purge removes them.

Normal `cairn uninstall PROJECT` retains the entire `.agentfs/` tree, including
evaluation reports and snapshots, byte-for-byte. `--dry-run` changes no file,
mode, or directory entry. Explicit `cairn uninstall --purge-memory PROJECT`
backs up the complete project `.agentfs/` boundary before removing it; the
generated `revert.sh` restores the exact evaluation bytes, modes, and layout
alongside adjacent project memory, trajectory, and artifact data. Evaluation
has no separate destructive uninstall shortcut.

When the memory server runs in the official container, the same rule applies:
the process stores databases below `/data`, normally backed by the
`cairnkeep-data` named volume. Replacing the container preserves that volume;
removing the volume removes the databases. See [Containers](containers.md) for
the exact paths and backup boundary.

## Validated skill storage

The skill-improvement lifecycle stores private JSON artifacts below
`<project>/.agentfs/skills/`: `candidates/`, `proposals/`, `evaluations/`, and
`applications/`. Pre-application target backups live in `backups/`; isolated
proposal-adapter homes are created temporarily in `adapter-tmp/` and removed
after every invocation. Directories are mode `0700`, JSON and backup files are
mode `0600`, artifacts are bounded to 2 MiB, and candidate target content is
bounded to 256 KiB.

Candidate and proposal artifacts can contain hindsight excerpts and full skill
content, so the entire directory is sensitive. Evaluation reports and
experiment-owned snapshots remain in `.agentfs/eval/experiments/` under the
existing evaluation retention rules. No skill artifact is written to global or
remote memory, and remote MCP configuration does not redirect this project
state.

`apply` writes the original target to a unique private backup before atomically
replacing the target. If replacement, digest verification, or ledger storage
fails, Cairnkeep restores the original and removes the incomplete backup.
`rollback` restores only when both the current target and backup match the
application ledger, preventing an unrelated later edit from being overwritten.
Default uninstall retains `.agentfs/`; explicit purge uses the existing
backup-first project boundary.

## Remote HTTP mode

Remote storage is explicit. An operator starts Cairnkeep in HTTP mode on a
server, configures storage in that server process's environment, and registers
the resulting URL in each client harness. For example:

```bash
# On the server host. Put TLS in front of this listener before remote use.
CAIRN_AGENTFS_BASE_DIR=/var/lib/cairnkeep \
CAIRN_MEMORY_HTTP_TOKEN="$(openssl rand -hex 32)" \
CAIRN_MEMORY_HTTP_ALLOWED_HOSTS=memory.example.com \
MCP_HTTP_HOST=127.0.0.1 MCP_HTTP_PORT=7801 \
cairn memory-server

# On a client. CAIRN_MEMORY_HTTP_TOKEN must contain the server's token.
claude mcp add --transport http -s user \
  --header "Authorization: Bearer $CAIRN_MEMORY_HTTP_TOKEN" \
  cairn-memory https://memory.example.com/mcp
```

With this topology, the databases are on the server host, not the client PC.
Setting `CAIRN_AGENTFS_BASE_DIR` on the client does not redirect a remote
server; set it in the server service environment.

### Per-project remote sessions

Remote clients can bind an MCP session to a stable project identity and send
the memory configuration that a local server would read from `memory.json`:

| Header | Purpose |
|---|---|
| `X-Cairn-Project` | Kebab-case project identity, up to 64 characters |
| `X-Cairn-Scopes` | Comma-separated scopes used when a tool reads scope `all` |
| `X-Cairn-AnythingLLM-Workspaces` | Comma-separated AnythingLLM workspace slugs; the first non-`engineering-patterns` workspace is the default |

When `X-Cairn-Project` is present, `project` scope is stored at
`${CAIRN_AGENTFS_BASE_DIR}/projects/<project-id>.db`. Sessions with different
project identities therefore do not share project memory. Without the header,
HTTP mode retains the legacy behavior and resolves `project` from the server
working directory.

These headers are session routing metadata, not authorization. The bearer
token still grants access to the entire server, including the ability to choose
another valid project identity. Use separate server instances for separate
trust domains.

HTTP mode is one trusted storage domain:

- One bearer token grants access to every exposed memory tool.
- There is no per-user ACL, tenant isolation, or client-specific filesystem.
- Sessions without `X-Cairn-Project` share the project database resolved from
  the server process's working directory.
- Use one server instance per isolation boundary. Do not offer one instance to
  mutually untrusted users.
- Keep the Cairnkeep listener on loopback behind a TLS reverse proxy, or use an
  encrypted private network. Do not expose its raw HTTP listener publicly.

## Inspecting and moving memory

<a id="unreleased-tracked-store-foundation-source-checkout-only"></a>

### Tracked-store foundation (opt-in since 2.28.0)

Existing stores keep their original backend. From 2.28.0, the optional
`cairn memory-context` administration CLI supports explicitly initialized fresh
tracked stores, not existing-store migration or automatic production admission.
The foundation passed native-platform, recovery and independent-review gates;
start with disposable stores before a deployment-specific admission decision.

The [opt-in continuity lab](memory-continuity-workflow.md) combines the verified
storage/metadata surfaces without changing normal installation defaults. Use
`cairn` from 2.28.0 or newer; contributors can use the matching `node bin/cairn`.

`init --scope SCOPE --project PATH --json` prints a no-write digest-bound plan.
Only `init ... --apply --confirm DIGEST` creates the inspected absent target.
Every existing file, including an empty or zero-byte file, refuses conversion.
Creation uses a private sibling stage and no-replace publication. There is no
`--force` option and no automatic enrollment. `status` and `doctor` diagnose
format and tracking infrastructure without SDK initialization or source text.

This format requires the Node **22.16 or newer API** and a bundled SQLite with
the [WAL-reset fix](https://www.sqlite.org/wal.html#walresetbug): **3.51.3+**, or
the documented **3.50.7/3.44.6** maintenance backports. The guard checks the actual
bundled SQLite, not just the Node version; Node 22.16's original SQLite is refused
before new-format writes. Use a current patched Node release. The ordinary legacy
runtime requirement is unchanged. SQLite runs only in a bounded
worker. A dead/timed-out worker makes its connection unusable; an uncertain
commit is reported as `MEMORY_COMMIT_UNCERTAIN`, never silently retried. Read
back the current state before deciding whether a mutation should be attempted
again. Older database clients refuse this format. The persistent format, not
`CAIRN_MEMORY_CONTEXT`, selects its backend: disabling tools is not rollback.

Since 2.29.0, the tracked worker's own startup deadline is 30 seconds on Windows
and remains five seconds on Unix. Windows performs a native identity lookup and
two fresh ACL batches before readiness; each native command is independently
bounded to ten seconds. ACL/identity checks are not skipped or cached across
opens. Statement/transaction and backup budgets remain 30 and 120 seconds,
respectively; internal instance overrides can only tighten the platform caps.
The worker-startup timer is not an end-to-end MCP request budget: caller-side
path admission also has bounded native checks. A startup timeout still poisons
and terminates the worker. This does not convert or reopen any legacy store.

Database validation retains one shared probe descriptor until the last owning
SQLite worker exits. While connections are live, sidecar checks inspect metadata
only: opening and closing another descriptor for a database or SHM inode can
cancel SQLite's process-wide POSIX locks. Do not inspect live files with raw
file-reading helpers; use the format-aware access and online backup paths.

On Windows, the tracked-format ancestor check distinguishes permission to create
a new directory from permission to replace an existing one. Inherit-only rules
are evaluated on the descendant where they apply; effective write/delete or
permission-changing grants remain refused. Only volume-root ownership recognizes
the OS installer service. Private-file ACLs and other stores' policies are unchanged.
SQLite-created WAL/SHM files may inherit an effectively private ACL from their
checked parent; any grant exposing sidecar bytes to another user is refused.
Snapshot planning refuses a file held by another SQLite connection in the same
process (`MEMORY_SNAPSHOT_IN_USE`); close that connection before retrying.
Completed stages are explicitly synced before no-replace publication; directory
metadata is synced where supported. A later sync or cleanup error reports
`MEMORY_PUBLICATION_UNCERTAIN`: a complete object may already exist. Inspect it
with `memory-context status`/`doctor` and preserve recovery files; do not blindly
retry or delete the destination. This is not a power-loss durability guarantee.
An absent destination with existing WAL/SHM/journal files is not fresh:
`MEMORY_AUXILIARY_PRESENT` refuses initialization, backup or restore. Doctor
reports orphaned auxiliary files but never deletes or adopts them automatically.
If lease cleanup fails, `MEMORY_ADMISSION_RELEASE_PENDING` preserves the operation
result and the admission remnant for diagnosis; it does not guess a stale lease
or discard a returned database connection. Resolve the remnant before new opens.

For a disposable tracked store:

```bash
cairn memory-context backup --scope project --project /path/to/disposable-project --output /safe/path/snapshot.db
# Stop clients, preserve the current store separately, and use an absent target.
cairn memory-context restore --scope project --project /path/to/disposable-project --input /safe/path/snapshot.db --json
# Inspect the plan, then repeat with --apply --confirm DIGEST.
```

Backup is an online, integrity-checked, standalone snapshot, at most 512 MiB
with a 120-second operation deadline. Its output must not exist. Restore also
requires an absent destination and the original canonical owner/scope; it does
not rebind another project or move an existing store. It commits a new restore
epoch before publication, retaining store identity, text and key generations.
The snapshot remains unchanged. Integrity digests are not publisher authenticity.
Raw file copies can replay old evidence; they are not detected or supported as
managed recovery. In-place restore and existing-store conversion are deferred.

Read-only database access makes no application/schema writes, but SQLite may
need auxiliary WAL/SHM access. A filesystem that denies required auxiliary-file
access fails closed; do not make private files world-readable to bypass it.
Private stages and `.cairn-admission` leases left by a crash are retained for
diagnosis; no stale-lock guessing, trigger repair or epoch repair is automatic.

Generic `cairn memory import` is for offline legacy stores only. It preflights
every archive member and destination before mutation, refuses tracked/unknown
formats even with context tools disabled, and directs tracked recovery to
`memory-context restore`. It rejects links, traversal, duplicate names, unsafe
archive types and live WAL sidecars. Stop all clients before legacy import.
Pre-images and previous backup versions are retained. A failed replacement is
rolled back where verifiable; an interrupted import leaves a private journal
and stage, blocks ordinary admission, and requires manual recovery with clients
stopped. Preserve these files; doctor never guesses the intended state.
Generic export uses the managed online snapshot path for tracked global stores
and keeps the SQLite CLI path for legacy stores. A mixed export is not a generic
import authorization: tracked members still require explicit managed recovery.

<a id="development-only-freshness-assertions"></a>

### Optional freshness assertions

From 2.28.0, the optional freshness API and local `set-freshness` CLI add explicit assertions
to a fresh tracked store. They do not convert legacy stores. The separately gated
read-only `memory_inspect` MCP tool observes these assertions; no curation tool is
available through MCP. Inspection never initializes legacy SDK schema, including
empty files; its isolated SDK-resolved read-only child requires private
file/sidecar and parent-path admission. Process isolation prevents the SDK's
readonly cache from poisoning later ordinary writes. Child input/output and time
are bounded, with a V8 old-space limit rather than a total process-memory cap;
no writable fallback is attempted. Existing legacy commands remain unchanged.
The child exchange preserves exact filesystem identities, including unsigned
64-bit Windows file IDs that cannot be represented safely as JavaScript numbers.
Node's signed native stat view is normalized by its exact 64-bit pattern; the
wire format remains canonical unsigned decimal, with malformed/overflow IDs refused.
This does not upgrade the legacy driver's concurrency guarantees: its pinned
Windows backend provides no cross-process file locking. Do not run simultaneous
writer processes against one legacy store on Windows. Inspection remains
read-only and untracked; fresh tracked stores use the separate SQLite backend.
Tests preserve active-writer isolation with distinct connections on every
platform and additionally require external-process exclusion on POSIX.
Planning and inspection do not create assertion tables. Only a confirmed
curation apply writes them, atomically with that key's metadata revision.
Source generations, content digests, store identity and restore epoch are checked
separately; identical text after A→B→A or delete/recreate cannot revive an old
assertion. Editing another key's metadata does not invalidate this one.

Assertions retain up to eight opaque source references (512 UTF-8 bytes each),
optional UTC effective/verified/review dates and a separate capture timestamp.
References are never fetched. Future verification is rejected; future effectiveness
is labeled. `unknown`, `unverified`, `current` and `needs_review` describe the
assertion's status, not factual truth. Stale metadata retains its asserted-source
provenance but is not current evidence. Reads never advance verification dates.
Managed restore retains assertions in the snapshot but the renewed epoch makes
old assertions stale. Missing or malformed initialized assertion infrastructure
fails closed rather than silently rebuilding it. `memory-context status|doctor`
report whether assertion metadata is initialized and its bounded row count, not
source text or reference values. CLI/MCP verification is distinct
from production admission; use disposable stores. See
[freshness operations](operating.md#revision-bound-freshness-opt-in-since-2280).

<a id="development-only-connection-metadata"></a>

### Optional connection metadata

Opt-in explicit entities and links use two additional tables in the same
tracked database, not a graph backend or sidecar. Graph rows retain independent
monotonic revisions and removal tombstones. Their full source references and
endpoint digests prevent stale association revival without changing ordinary
text or the source's freshness assertion. Backup includes these tables; managed
restore renews the epoch, leaving prior references inactive. No existing-store
conversion or automatic metadata repair is added. See
[evidence-backed connections](memory-connections.md) for exact bounds, atomic
curation and read-only observations.

<a id="development-only-feedback-metadata"></a>

### Optional feedback metadata

Opt-in [explicit feedback](memory-feedback.md) adds a minimized
`cairn_memory_feedback_v1` table only on explicit recording in the tracked project
database, not in shared source stores or an authoritative sidecar. Managed backups
include it; renewed restore epochs invalidate old receipts and eligibility while
retaining history. The 10,000-row cap includes stale/expired records; no automatic
purge. Local exact-selection forget removes only confirmed record IDs. Search and
doctor never initialize or repair the table. No ordinary text or freshness changes.
The separately opted-in bounded ranking experiment reads current eligible votes
directly, with no persistent aggregate or ranking cache. Forget is therefore
effective on the next read; expiry affects eligibility, not retained history.

The combined restore control preserves the entire stopped store directory and
uses the same receipt secret across managed fresh-destination recovery. It checks
epoch rejection independently of restart, retains old feedback rows and makes
even unchanged shared-source votes ineligible when their project ledger is
restored. See the [workflow and limitations](memory-continuity-workflow.md).

<a id="development-only-map-cache"></a>

### Optional map cache

Opt-in [memory maps](memory-maps.md) optionally keep a bounded disposable
preview in `.memory-map-cache/` beside an existing ordinary database. It is not
an authoritative sidecar or part of managed backups. Private modes/ACLs and safe
atomic publication apply; every use revalidates visible source/epoch/context
revisions. Corruption/unsafe paths degrade to uncached navigation, never schema
repair or writable fallback. Legacy maps use the isolated read-only observer and
remain untracked. No existing store is converted and no provider is called.

### Released legacy memory commands

For a local server, these commands report and move named/global scopes only:

```bash
cairn memory path
cairn memory export global-memory.tgz
cairn memory import global-memory.tgz
```

`cairn memory path` reports the local process's global-scope directory; it
cannot inspect a harness's remote HTTP registration. Export uses SQLite's
online backup operation and requires the `sqlite3` CLI.

Project memory is separate at `<project>/.agentfs/project.db` and is not
included in `cairn memory export`. Back it up while the server is stopped, or
take an online snapshot with SQLite:

```bash
sqlite3 /path/to/project/.agentfs/project.db \
  ".backup '/safe/path/project-memory.db'"
```

Treat every database and export archive as sensitive. They may contain source
paths, decisions, incident details, and other project context.

The same backup boundary applies to `<project>/.agentfs/trajectory.db`, which
is not included in `cairn memory export`. `cairn uninstall PROJECT` retains the
whole `.agentfs/` directory by default. `cairn uninstall --purge-memory PROJECT`
backs it up and removes it, including memory and trajectories; the generated
`revert.sh` can restore it.

The same boundary includes `<project>/.agentfs/artifacts.db` and its sidecars.
`cairn memory export` does not include artifacts. Default uninstall retains the
whole `.agentfs/` tree. `cairn uninstall --purge-memory PROJECT` backs it up
before removal, and the generated `revert.sh` restores the exact durable bytes.
No automatic export or migration of existing artifact stores is performed.

The same boundary includes `<project>/.agentfs/eval/experiments/`. `cairn
memory export` does not include reports or note snapshots. Default uninstall
retains them; `--purge-memory PROJECT` backs them up with the whole project
`.agentfs/` tree before removal, and the generated `revert.sh` restores their
exact bytes, modes, and directory layout.

Global hindsight notes share the `${CAIRN_AGENTFS_BASE_DIR}` durable-store
boundary. `cairn uninstall` keeps them by default. `cairn uninstall
--purge-memory` backs up and removes the entire boundary, including `notes/`,
and the generated bundle's `revert.sh` restores the exact files. Back up both
the global store and each project's `.agentfs/` when moving a complete setup;
`cairn memory export` covers SQLite memory scopes, not the Markdown note tree.

## Typed metadata, import replay, and history

With `CAIRN_TYPED_MEMORY_NODES=1`, each concrete AgentFS database keeps raw
live values in the existing `kv_store`. The same SQLite transaction stores
only additive metadata in `cairn_node_metadata_v1` and optional import-ID
bindings in `cairn_node_import_replays_v1`. A legacy row with no metadata is
projected as schema-v1 type `memory` with no tags; reading it creates no table,
row, cache, or rewritten value. There is no ORM or schema-push step: tables are
created lazily only by enabled mutations.
The public portable contract is `schemas/memory-node.schema.json`; matching
runtime validation lives in the packaged server.

Supersede, metadata-only supersede, reviewed changes, import replacement, and
delete write complete value/type/tag snapshots under hidden `__history__` keys
in the same immediate transaction. Delete removes the live metadata row but
retains its final snapshot; recreating the key is supported. Import commit
rechecks conflicts and replay inside one concrete store transaction. Dry-run
does not create the database or metadata tables.

SQLite backups and `cairn memory export` include metadata, replay bindings, and
history. `cairn doctor` treats absent tables as healthy legacy state. Repair
may remove provably orphaned derived metadata, but never rewrites raw KV,
infers non-default types, discards corrupt authoritative metadata, or repairs
a divergent replay digest.

## Canonical note lifecycle and recovery

Note address spaces remain file-backed. The canonical set includes Markdown
leaves, `README.md` indexes, `.cairnkeep/manifest-v1.json`, typed history,
`note-import-replays-v1.json`, and transaction directories below
`notes/.cairnkeep/transactions/<transaction-id>/`. Create, supersede, delete,
and import render immutable path/byte/pre-image/hash plans and install them
through one journal primitive, with the manifest last. There is no AgentFS
mirror and clients never supply filesystem paths.

Staged same-filesystem bytes, backups, and a `prepared` journal are durable
before live replacement. `committing` records completed paths; `committed`
records intended final hashes. Any pending journal blocks later mutations.
Doctor repair restores verified pre-images for prepared/committing state. For
committed-before-cleanup state it verifies final hashes, preserves the completed
operation, and removes only transaction artifacts. Failed verification leaves
the journal and live state untouched; a committed operation is never treated
as an uncommitted rollback candidate.

Generated managed blocks may change, but unmarked maintainer bytes after the
managed marker are preserved exactly. Default uninstall retains databases,
note history, replay ledgers, and journals. `--purge-memory` uses the existing
backup-first whole-store boundary; `revert.sh` restores their exact bytes.

## Reviewed-memory integration

External review systems should not compose `memory_write`, `memory_read`, and
`memory_delete` into their own promotion protocol. That sequence is not atomic
and can delete a newer manual revision during lifecycle invalidation.

Cairnkeep exposes two additive MCP tools for reviewed integrations:

- `memory_apply_reviewed` takes `scope`, `review_id`, `key`, and `value`. It is
  idempotent for the same review and content, preserves a displaced live value
  in memory history, and rejects reuse of the review ID with different content.
- `memory_invalidate_reviewed` takes `scope`, `review_id`, `key`, and an optional
  `reason`. It removes the live value only when it still matches that reviewed
  revision. If apply has not arrived yet, it records a tombstone so a delayed
  apply cannot resurrect invalid memory.

Provenance and tombstones use a hidden reserved namespace in the same scoped
database. Generic memory writes and deletes cannot modify those records. Review
IDs must be stable, non-secret idempotency identifiers; evidence payloads and
credentials do not belong in them.

These tools are for an explicit, trusted integration. Cairnkeep itself does not
approve candidates, discover an evidence service, or promote memory
automatically. Existing clients and the original memory tools remain unchanged.

## Automating trusted personal clients

Keep fleet-specific values in a private dotfiles repository or secret manager,
not in Cairnkeep. A personal bootstrap can install the public package and then
perform the explicit remote registration:

```bash
# Populate these from a private secret manager on each trusted PC.
export CAIRN_MEMORY_REMOTE_URL=https://memory.example.com/mcp
export CAIRN_MEMORY_HTTP_TOKEN=replace-from-secret-manager

npm install -g @cairnkeep/cli

claude mcp remove cairn-memory -s user 2>/dev/null || true
claude mcp add --transport http -s user \
  cairn-memory "$CAIRN_MEMORY_REMOTE_URL" \
  --header "Authorization: Bearer $CAIRN_MEMORY_HTTP_TOKEN"

codex mcp remove cairn-memory 2>/dev/null || true
codex mcp add cairn-memory \
  --url "$CAIRN_MEMORY_REMOTE_URL" \
  --bearer-token-env-var CAIRN_MEMORY_HTTP_TOKEN
```

Codex reads the bearer token from the named environment variable when it
starts. Do not run `codex mcp login cairn-memory`: that command starts an OAuth
flow, while Cairnkeep intentionally uses a static bearer token and advertises
no OAuth authorization endpoint.

OpenCode is configured separately in its per-user `opencode.json`. It supports
environment references in remote MCP headers, so the token does not need to be
written literally into the JSON:

```json
{
  "mcp": {
    "cairn-memory": {
      "type": "remote",
      "url": "https://memory.example.com/mcp",
      "oauth": false,
      "headers": {
        "Authorization": "Bearer {env:CAIRN_MEMORY_HTTP_TOKEN}"
      }
    }
  }
}
```

Ensure the secret-manager bootstrap exports `CAIRN_MEMORY_HTTP_TOKEN` before
OpenCode starts. Preserve any other keys already present in `opencode.json`
rather than replacing the whole file. The URL, token, private host names, and
device-specific configuration must never be committed to this public project.

For distinct project memory, install a project-local MCP entry with the same
URL and authorization header plus the three routing headers. Claude Code
expands `${VAR}` references in project `.mcp.json` URL and header values;
OpenCode uses `{env:VAR}` references. A private overlay should generate and
merge these files so secrets remain in the process environment rather than the
repository.

For Codex, put the routing configuration in the trusted project's private
`.codex/config.toml` and exclude it from version control:

```toml
[mcp_servers.cairn-memory]
url = "https://memory.example.com/mcp"
bearer_token_env_var = "CAIRN_MEMORY_HTTP_TOKEN"

[mcp_servers.cairn-memory.http_headers]
"X-Cairn-Project" = "example-project"
"X-Cairn-Scopes" = "identity,personal,project"
"X-Cairn-AnythingLLM-Workspaces" = "engineering-patterns"
```

## Context-pack storage

Context-pack objects are content-addressed, immutable directories. Installation
copies verified content through a temporary directory and atomically publishes
the digest; a failed or concurrent install never changes project enablement.
Project pointers are separate atomic private files (`0600` on POSIX, restricted
ACLs on Windows) keyed by canonical local project identity or a validated
remote project ID. Updates retain old objects
and switch only the named project after exact-digest confirmation.

`cairn doctor` verifies objects, pointers, and interrupted-install remnants.
It never chooses a pack version or grants a skill approval. `cairn pack remove`
refuses any referenced digest. Ordinary uninstall retains this directory even
when memory is removed; `--purge-packs` is the separate backup-first consent.

Imported OKF files live inside the same immutable object. The deterministic
link index is derived data under `cache/graphs/<pack-digest>.json`; corruption
or deletion does not affect identity and causes a rebuild from the object. OKF
exports are not stored automatically: `export-okf --apply` creates a new
operator-selected directory only after its preview digest is confirmed.

## Context-intelligence derived and review state

Progressive context-pack abstracts and overviews live below
`${CAIRN_PACK_BASE_DIR:-~/.cairnkeep/packs}/cache/context/<pack-digest>/` as
digest-named JSON. This cache is derived, permission-restricted, outside
immutable pack objects, and safe to discard or deterministically rebuild.
Validation rejects symlinks, invalid names, oversized records, digest mismatches,
and temporary remnants. Repair removes invalid derived entries only; it never
changes a project pointer or skill approval.

Review-gated memory proposals live under
`<project>/.agentfs/memory-proposals/<proposal-digest>.json`. The directory is mode
`0700` and files are mode `0600` on POSIX. Proposals are immutable and include
the source trajectory digest and base reviewed-memory hashes used to reject stale
application. Applying a proposal writes through the existing reviewed-memory
store; it does not turn the proposal directory into a second memory authority.

Context-usage receipts are strict links in the existing work-evidence store.
They inherit work-evidence inspection, retention, and doctor behavior; there is
no separate prompt or retrieved-content log.

## Separate team store (opt-in 2.25 preview)

From 2.27.0, [team operations](team-operations.md) keep unarchived stores/snapshots
at v1. Only explicit offline archive/apply changes this team database to v2,
retaining the terminal sequence/hash and archive/backup digests. All exported
segments/backups remain external private files. New snapshots include the
checkpoint; restore revokes credentials and invalidates paging cursors. The
cursor signing key is local metadata, not exported as a credential. Ordinary
memory, trajectories, context packs and their layouts are unchanged. Old server
binaries cannot reopen the v2 store; retain a pre-archive v1 backup for rollback.

[Team continuity](team.md) keeps organization/project records in a separate
`team.db` under `CAIRN_TEAM_BASE_DIR` (default `~/.cairnkeep/team`). Built-in
SQLite transactions serialize state and audit across processes; personal
AgentFS stores and layouts are unchanged. No migration or automatic copying
of personal memory occurs. The OS owner is trusted; stored text is unencrypted.

Use `cairn team backup`, not a live directory copy, for a verified consistent
snapshot. Restore publishes only a new directory, requires its exact digest,
and revokes all copied credentials. Doctor verifies references, object hashes,
audit links and temporary remnants without choosing a recovery state.
Manual logical key deletion retains audit metadata and does not erase free
pages, WAL or backup copies. Uninstall retains team data and refuses purge
targets overlapping its configured directory. Independently selected
`--data` stores must be outside purge targets or also configured through
`CAIRN_TEAM_BASE_DIR`. Keep encrypted backups separately protected.

Guided client connection state is separate from the organization database:
`~/.cairnkeep/team-clients/<sha256-of-canonical-project-path>/` holds a strict
versioned connection, private recovery receipt/original config snapshots and
an exclusive sibling `<project-path-hash>.operation.lock`. Keeping the open lock
outside the archived directory preserves native Windows rename semantics and
continuous writer exclusion. Records contain token-file paths, not raw tokens.
Original MCP configs can contain other secrets, so protect these backups.
Activation is committed only after all selected entries are written. An
interrupted connect stays inactive; interrupted disconnect can resume without
overwriting unrelated edits. There is no automatic stale-lock cleanup.
Disconnect archives state in a unique `.disconnected-*` sibling and retains
credentials; uninstall/purge refuses to delete team client state/backups.
See [client diagnostics/recovery](team-onboarding.md#client-diagnosis-and-recovery).
