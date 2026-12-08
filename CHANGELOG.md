# Changelog

All notable user-facing changes are documented here. This project follows
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [2.31.0] - 2026-12-08

- Find literal historical evidence with `cairn trajectory search` and read
  a bounded, digest-checked event window with `cairn trajectory read`.
  Both commands use existing local captures and current redaction rules,
  without changing capture defaults, adding an index, or exposing MCP tools.
- Update the managed agent guidance and learning labs to use reviewed
  memory for current decisions and trajectory evidence for exact details.

## [2.30.0] - 2026-12-01

### Portable knowledge and current review metadata

- Read OKF 0.3 bundles with root metadata, nested extensions, singleton optional
  lists and conservative timestamp-based verification/freshness. Exclude
  non-concept Markdown and dot paths from new imports. Keep obsolete reviews
  as source history, not current human-review labels, including for old bundles.
- Add reference-style and deprecated-replacement links with version-bound
  legacy path fallback. Preserve immutable objects, local-only reads and the
  existing OKF 0.2 export format; execute no imported instructions or computation.
- Bound local link targets and avoid quadratic scans of repeated brackets or
  unterminated targets; exercise adversarial bodies in a deadline-limited child.
- Update the OKF operating guide, lesson and recording script for 2.30 while
  preserving the distinction between source assertions and approval authority.

### Build and workflow maintenance

- Upgrade the build-only CycloneDX generator to 7.0.1 and explicitly pin its
  JSON validation dependencies. Retain validated CycloneDX 1.6 output; verify
  repeat-generation byte equality and reject malformed schema controls. No
  new runtime dependency declarations.
- Resolve `cross-spawn` to 7.1.2 in both lock graphs for the Windows batch-file
  argument-injection advisory, retaining upstream dependency ranges and no
  overrides. Add direct and nested vulnerable-version rejection controls.
- Refresh SHA-pinned Scorecard and CodeQL actions and Node 22 development type
  definitions without broadening workflow permissions or runtime requirements.

## [2.29.0] - 2026-11-15

### Evidence-bound continuity

- Add explicit local `wiki-evidence plan|apply|check` with exact quotations,
  source/page hashes, bounded relative links and affected-page reports.
- Add immutable, exact-digest continuation packets with selected project
  bindings, assertion labels, stale-evidence checks and whole-entry byte limits.
  Reading never consumes a packet or executes its next-step text.
- Consolidate explicitly selected session evidence through ordinary reviewed
  proposals. Preserve required literals, hypothesis labels and current source
  hashes; proposal creation never bypasses review or promotes facts automatically.
- Keep these commands local and operator-invoked: no new MCP tool, model call,
  provider, capture hook, startup injection, migration or runtime default change.
- Align operating, privacy, storage, agent and learning guides. L30 and V30
  remain briefs; no new recording, human pilot or model-quality gain is claimed.

### Diagnostics and security maintenance

- Add explicit, cross-platform `cairn doctor --remote` diagnostics for fresh
  authenticated MCP initialization, tool discovery and an exact-key read.
  Optional `--search` exercises the existing search path without claiming
  provider availability rather than fallback. Stage/total deadlines, response
  limits, redirect refusal and redacted errors keep diagnosis bounded. Ordinary
  doctor behavior and all runtime/provider/sharing defaults remain unchanged.
- Update the MCP SDK and resolved HTTP transport dependencies to reviewed patch
  versions, and refresh SHA-pinned CodeQL and registry-login actions.
- Validate documentation examples with both LF and CRLF line endings, retaining
  their strict schemas and native Windows qualification requirements.
- Give Windows tracked-worker initialization a bounded 30-second budget for
  mandatory native identity and ACL inspections. Unix retains five seconds;
  query/backup/queue limits, all permission checks and strict timeout controls
  remain intact. No existing store is converted by this timing fix.
- Preserve the documented one-file installed drill and exercise its actual
  copied-entry recipe across native platforms, with source/target separation.

## [2.28.0] - 2026-10-31

Promote the qualified Fresh and Connected Memory preview to a stable package.
All new context tools remain opt-in. Installing or upgrading never converts an
existing store, enables HTTP context access, changes sharing permissions or
activates experimental feedback ranking. Fresh tracked stores require the
documented SQLite API floor and patched bundled SQLite; older backends cannot
open their format.

- Make explicit freshness, evidence-backed connections, bounded maps and
  project-local retrieval feedback available with checked initialization and
  managed backup/restore. Preserve the RC's unchanged defaults and limits.
- Update operating, storage, privacy, compatibility, learning and recording
  briefs for stable availability. Preserve historical evidence and old deep
  links. No new recording, human pilot or quality gain is claimed.
- Retain the held-out no-gain result and disabled ranking experiment. Preserve
  exact-source artifact verification, native security controls and installed
  recovery/continuity contracts; no runtime dependency change from the RC.

## [2.28.0-rc.1] - 2026-10-30

Prerelease candidate for isolated trials only. The stable channel, existing
memory stores, providers, overlays and fleet are not changed by this release.
All new memory-context features remain explicitly opt-in; no existing-store
conversion or in-place restore is provided. Tracked-store admission requires
the documented built-in SQLite API floor **and** patched bundled SQLite.

### Qualification and teaching

- Exercise freshness, connections, maps and feedback together over real MCP,
  with explicit curation costs, scope/consent controls and independent Markdown.
  Retain negative results: ranking remains off because held-out quality did not
  improve; the explicit linked workflow adds input, curation and tool calls.
- Preserve all native contracts and strict ACL/deadline gates while splitting
  long replay arms across isolated lanes. Linux also runs the full two-arm
  comparison. Test installed-package recovery without touching normal memory.
- Add explicit `next`-channel prerelease artifact verification with the same
  exact-source, signature, provenance, SBOM and architecture checks as stable.
- Keep Ready learning exercises pinned to their verified stable baseline;
  label the RC trial separately. Update guidance and recording briefs without
  claiming a new recording, human pilot or production admission.

### Isolated tracked-store foundation

- Add explicit fresh-only `memory-context init`, read-only format diagnosis,
  worker-owned SQLite access, atomic per-key generations and ordinary/typed/
  reviewed-memory routing independent of context-tool enablement.
- Add private online backup and digest-confirmed fresh, same-owner restore
  with epoch renewal before no-replace publication. Protect generic legacy
  imports with archive-wide preflight and recoverable, admission-blocking state.
- Existing stores remain unchanged. No automatic conversion, older-client
  transparency, new context tools, production admission or release is implied;
  storage-foundation native-platform and independent-review gates pass. Update storage,
  compatibility, completions and the unreleased L07 teaching brief.
- Preserve live SQLite locks across worker connections and file validation;
  retain probe descriptors until workers exit and avoid opening live sidecars.
  Bound transaction-control scanning without backtracking, and test comment
  sequences, quoted statement boundaries and canonical-path fault injection.
- Sync completed stages before no-replace publication, report uncertain outcomes
  after publication without deleting a winner, and refuse abandoned auxiliary
  files at fresh targets. Add native file/header and installed-worker controls.
- Preserve strict database ACLs while validating effectively private SQLite
  sidecars; batch fresh file/parent/ancestor permission checks on Windows without
  caching authorization. Rebalance Windows shards from measured native timings.
- Require a bundled SQLite with the WAL-reset fix for the opt-in tracked format;
  reject unpatched native admission before creating a tracked store. Preserve the legacy
  Node engine floor and distinguish the API minimum from safe SQLite admission.

### Revision-bound freshness (unreleased)

- Add strict, explicit revision-bound freshness assertions for fresh tracked
  stores, with no-write plans/inspection and atomic digest-confirmed curation.
- Invalidate assertions after source changes, metadata changes and managed
  restore without treating dates, usage or source references as factual truth.
- Add local `memory-context inspect|set-freshness`, metadata-only status/doctor,
  and separately gated read-only `memory_inspect` with profile/capability/HTTP
  consent intersections, snapshot-bound provenance and bounded conflict signals.
- Bound escaped empty response frames and inspect legacy files through the
  existing SDK driver in a bounded read-only child without initializing SDK
  schema or contaminating the main server's connection cache.
- Preserve exact 64-bit filesystem identities across legacy inspection, including
  Windows file IDs beyond JavaScript's safe-integer range.
- Test active legacy writer isolation before and after inspection with distinct
  writable connections, retaining POSIX external-writer controls and documenting
  the existing Windows legacy driver's lack of cross-process file locking.
- Keep legacy stores and existing MCP schemas unchanged. No automatic conversion,
  source fetching, verification from usage, production activation or release.

### Evidence-backed connections (unreleased)

- Add explicit local entity/link plan and exact-digest apply/remove with
  monotonic graph revisions, tombstones and full source/endpoint binding.
- Add separately gated, read-only `memory_related` with exact aliases,
  ambiguity refusal, one-store bounded traversal and snapshot agreement.
  Surface explicit same-entity claim conflicts without selecting truth.
- Keep graph edits separate from ordinary text and source verification. Add
  bounded schema/record diagnosis, rollback/race/ABA and HTTP isolation tests,
  an independent Markdown feature replay, operator/storage/privacy guides and
  unreleased learning/video briefs. No migration, provider or production activation.
- Refresh Windows timing evidence and distribute all smoke groups over five
  native lanes while retaining existing required check names and the 30-minute
  budget. Record completed group timings separately from job outcomes and retain
  earlier verified measurements for groups interrupted by a timeout.

### Explicit retrieval feedback (unreleased)

- Add gated provenance-bearing `memory_context_search` and explicit
  `memory_feedback_record`, with project/session/task/source-bound opaque receipts,
  minimized project-ledger records, strict capacity and exact-selection forget.
- Omit results whose text or typed fields changed before inspection; never
  attach new provenance or a receipt to stale tags/node types, including legacy
  observations. Keep text and typed metadata in one admitted read snapshot.
- Preserve ordinary search defaults, source text, freshness and permissions.
  Separately default-off experimental ranking permits only bounded same-store,
  same-tier adjacent swaps after admission and optional provider reranking.
- Keep ranking off: the frozen held-out replay found no retrieval-quality gain.
  Include equal-information Markdown, provider-failure, isolation, concurrency,
  installed-package and byte-bound controls, plus operator/learning/video briefs.
  No automatic collection, conversion, release or production activation is implied.

## [2.27.0] - 2026-10-26

### Team operations

- Add opt-in bounded paging to team listings with authenticated,
  credential/project/filter/policy/view-bound cursors and unchanged legacy arrays.
- Add payload-free capacity diagnostics, metadata-only audit export/verification
  and backup-bound, exact-digest archival. Default to a no-write plan; explicit
  apply atomically retains a chain checkpoint and frees the active audit prefix.
  Retain external archives/backups; do not enable automatic retention or sharing.
- Keep existing team stores/snapshots at v1 until explicit archival; compacted
  stores use v2 and require the new server/admin binary. Restore revokes copied
  credentials. Document offline operation and old-format rollback requirements.
- Add disposable cross-process continuity endurance and adversarial/installed
  package controls. Update operating/privacy/storage and learning/video briefs;
  no new recording, independent-human trial or production admission is claimed.

### Release maintenance

- Use fresh process-scoped npm verification metadata/cache without weakening
  signature, provenance or exact-byte checks. Record per-contract smoke timings
  and rebalance complete Windows shards using measured hosted durations.

## [2.26.0] - 2026-10-26

### Guided team onboarding

- Add opt-in `cairn team connect` with terminal harness selectors, a no-write
  plan, explicit apply/confirmation and a read-only default. Add a dedicated
  project-local MCP entry for Claude Code, OpenCode, Qwen Code or Codex without
  replacing personal/unrelated MCPs. Store only private token-file references;
  pin the bridge to one explicit server project.
- Add `cairn team doctor --client` with authenticated, metadata-only project
  diagnostics; no local admin store or memory payload. Add drift-aware
  `disconnect`, private recoverable backups, serialized writers and a committed
  activation record so interrupted multi-file connections stay inactive.
- Add synthetic two-identity, adapter/cwd continuity, denied self-publication,
  revocation and interrupted-recovery controls, plus actual installed-package
  onboarding checks. Update completions, storage/privacy and learning/video
  briefs. No new dependency, automatic enrollment or production admission.

### Verification

- Keep all CodeQL actions on one reviewed commit and group their dependency
  updates; reject split or unpinned cohorts with mutation controls. Refresh
  pinned CodeQL, Scorecard and release artifact-download actions.
- Retry bounded capability-lock acquisition when the previous writer removes
  the lock between contention and inspection. Keep other inspection failures
  denied and add a deterministic disappearance regression; preserve concurrent
  child diagnostics on lifecycle-test failure.

- Serialize asynchronous security fixtures that patch shared filesystem
  built-ins, with an aggregate hook-ownership/restoration regression. Preserve
  runtime read guards and all actual replacement/growth injection assertions.
- Add real MCP coverage and a review of file-derived provider workspace flows;
  verify destination, credential and selected-content boundaries without
  suppressing static-analysis findings.

### Documentation

- Add role-based team-preview onboarding, a tested reader connection card and
  deployment-readiness checklist; align the reference, pilot, lesson and video
  brief without enabling sharing or changing the released CLI.

## [2.25.0] - 2026-10-24

### Team continuity preview

- Add default-off `cairn team` continuity with a separate organization/project
  store, explicit roles and expiring/revocable human or workload credentials.
  Share only selected text through immutable proposals and different-human
  exact-digest review. Publish approved revisions and scoped audit atomically;
  reject self/workload review and stale policy/base revisions.
- Add a bounded authenticated loopback JSON API and an additional local stdio
  MCP bridge. Four observation tools and additive proposal creation intersect
  MCP profiles/capabilities with server authorization; no review/admin MCP,
  automatic upload, personal-store migration or production activation.
- Add consistent verified backups, fresh-only restore with copied credentials
  revoked, private file/ACL controls, logical deletion and uninstall retention.
  Document manual retention, size limits and trusted-OS-owner limitations.
- Add `cairn team member remove SUBJECT --project ID` for explicit project
  offboarding. Preserve credentials, other memberships and audit history;
  reject missing or empty role lists in `member set`. Update shell completions,
  team guidance and the learning/video rehearsal.
- Add an isolated, opt-in pilot guide with an executable setup regression:
  separate stores, file-only expiring credentials and client profiles, unchanged
  personal configuration, and an explicit human review boundary.

## [2.24.0] - 2026-10-24

### Memory retrieval

- Add optional provider-neutral learned reranking for ordinary memory search,
  with explicit endpoint/model consent and a separate optional credential.
  Preserve existing scope, current-value, typed and relevance admission;
  bound candidate text, streamed responses and deadlines. Provider failures
  preserve the original ranking. Exact keys, including explicit aliases,
  retain priority. Default search behavior stays unchanged.
- Add functional POSIX/native-Windows diagnostics, real MCP isolation/fallback
  controls and a frozen synthetic provider comparison. Document both improved
  first-result ordering and the regression; do not claim better general recall
  or agent productivity. Update retrieval/privacy guidance and L04/V04 material.
- Preserve frozen fixture bytes on Windows and verify linked-install probes.
  No new runtime dependency, storage migration, automatic provider discovery
  or team-feature activation is included.

### Security

- Refresh compatible transitive HTTP parser, URI and IP-address dependencies
  in both lock graphs. Enforce the patched minimum versions, including nested
  copies, with dependency-policy regression controls.
- Normalize the container health-check directory's traversal permissions after
  copying its probe. Verify the legacy entrypoint imports as the runtime UID;
  do not count module-load failures as successful credential rejection.

## [2.23.1] - 2026-10-22

### Domain knowledge

- Resolve local AnythingLLM defaults from the existing absolute project-path
  mapping, with deepest-project matching and the sync script's discovery order.
  Preserve explicit workspace overrides, legacy fallback, remote HTTP session
  routing, OpenViking selection and synchronization approval requirements.
- Bound mapping reads and reject unsafe files, invalid slugs and ambiguous
  canonical project declarations. Add pure, real stdio, HTTP and synchronization
  regression controls; update operating guidance and the recording supplement.

### Maintenance

- Allocate the remote-routing test provider's loopback port dynamically; retain
  the formerly failing PID as a regression instead of hitting fetch's blocked
  port 10080. Production routing and transport policy are unchanged.
- Refresh pinned setup, artifact-upload and code-scanning actions; align the
  packaged CLI and server on Zod 4.6.7 with dependency-parity mutation controls.
- Update the isolated historical Python MCP integration experiment to 2.2.0;
  this does not add Python or that experiment to the shipped Node runtime.

## [2.23.0] - 2026-10-21

### Memory retrieval

- Add opt-in `memory_search` hybrid lexical/identifier admission, bounded query
  aliases, explicit semantic-only thresholds, deterministic ranking, duplicate
  source locators and optional conflict/match explanations. Preserve existing
  default responses, history, scope filters and storage layouts. Fall back to
  lexical admission when optional embedding results are invalid or unavailable.
- Add a frozen continuity study against real curated Markdown files, including
  the same-policy Markdown parity control and 0/100/1,000 distractors. Document
  synthetic limitations and unsuccessful live-provider evaluation; update the
  agent guidance, learning lesson and recording supplement.

### CI

- Allow a retried, fully gated CI job to replace its run-local tree-addressed
  release candidate instead of failing on the existing artifact name. Keep all
  platform/runtime dependencies and immutable published versions unchanged; add
  parsed-workflow positive and mutation controls.

## [2.22.5] - 2026-10-08

### Operations

- Add an explicit post-publication verifier for exact-tree CI candidates,
  release and registry bytes, npm signatures/attestations, anonymous
  dual-architecture OCI images, bound SBOMs and exact-source signed provenance.
  Refuse partial verification and report replacement; keep artifact evidence
  separate from deployment readiness. Add offline positive/mutation controls.

### Security

- Bind note-transaction pre-image hashes to bounded inspected descriptors;
  reject linked, replaced, growing or over-64-MiB files before accepting their
  hashes. Create developer note fixtures exclusively without overwriting a
  competing file. Add actual runtime replacement and fixture race controls.
- Use bounded descriptor reads for developer benchmark/import/note snapshots,
  capability leases, corrupt-database controls and runtime-evidence files.
  Preserve existing corruption, permissions and exact-byte assertions; keep
  remote-context test labels static so provider values cannot forge log lines.
  These controls do not make note publication a directory-wide transaction or
  certify that every historical security-analysis finding is resolved.

## [2.22.4] - 2026-10-07

### Security

- Remove ambiguous nested path expressions from failure signatures. Crafted
  slash-heavy messages no longer cause exponential backtracking; existing v1
  fixture signatures remain byte-equivalent. Add timeout-isolated regression
  inputs and a reproducible generated corpus.
- Bind capability compatibility configuration, skill artifacts/targets/backups
  and work-evidence reads to inspected descriptors with fixed byte bounds,
  identity rechecks and strict UTF-8. Reject replacement, growth and special-file
  substitution; preserve private-ledger permissions and ordinary project-file
  modes. Keep schemas, feature defaults and explicit approval gates unchanged.
  Update security guidance and the learning/video supplement; historical
  analysis findings remain subject to individual triage.
- Bind evaluation inputs/note snapshots, OKF import/export, graph artifacts,
  playbook receipts and progressive-context cache reads to bounded inspected
  descriptors. Reject replacement and growth before accepting content; publish
  snapshots from the validated bytes instead of reopening source paths.
  Rebuild unsafe derived caches deterministically without changing pack
  enablement or skill approval. Add public-reader regression controls and
  update security, learning and video guidance.
- Bound setup policy/state/ownership and instruction-file reads to 1 MiB;
  bound OMP staged candidates to 8 KiB and exclude linked or oversized files.
  Recheck observed setup/instruction targets before publication; preserve
  caller edits detected after inspection, original instruction modes and
  failed-operation state. Keep private approvals and machine sync explicit.
  On Windows, use content ownership rather than POSIX executable-mode bits
  when reconciling generated files; keep private-state ACL enforcement.
- Publish evaluation overlays and Windows managed files through exclusive
  descriptor-written temporary files. Reject substituted targets, clean only
  owned temporary files, and never unlink live Windows data to retry a denied
  replacement. Bound compressed and expanded memory imports to 512 MiB.
- Keep container health checks on a validated numeric loopback port, using the
  server's bounded credential resolver. Refuse provider URL credentials and
  redirects, bound AnythingLLM query responses to 8 MiB, and sanitize provider
  HTTP, network and stream failures without including response bodies.
  Reject workspace dot segments, including shorthand OpenViking traversal.
  Preserve default retrieval providers and successful response shapes.

### CI

- Preserve the bundled evaluation task set's canonical LF bytes in native
  Windows source checkouts. Add a real Git CRLF-conversion regression control;
  keep the installed-package exact-byte integrity check unchanged.
- Canonicalize bounded-read fixture paths before injecting file changes, covering
  Windows short temporary-directory names and a real POSIX alias control.
- Run focused bounded-input controls before the longer Windows smoke shards on
  all supported Node versions; retain every complete-catalog and install gate.
- Wait for completed OpenCode V2 fixture capture before reading its database,
  under a bounded event-stream completion deadline. A deterministic delayed
  completion control rejects the old file-existence readiness assumption;
  production capture behavior is unchanged.

## [2.22.3] - 2026-10-07

### Fixed

- Diagnose preserved custom setup files separately from generated-file
  ownership. A complete scaffold no longer fails merely because setup skipped
  caller-owned files or its ownership map is empty. Keep missing/unsafe asset,
  launcher-executable and recorded digest/mode checks; never adopt, rewrite or
  remove custom files during diagnosis. Add cross-platform regression controls
  and clarify operating and guided-setup learning documentation.

## [2.22.2] - 2026-10-07

### Security

- Bind mutable private context-pack pointers, source records and graph-cache
  reads to one opened descriptor. Reject replacement, non-private ownership,
  symlink/special-file substitution, growth and invalid encoding under bounded
  reads; close descriptors on success and failure. Update inspection uses the
  same strict source-record parser as installation/listing.
- Add deterministic replacement and denial controls, including fabricated
  pointer approvals, bounded parsing and descriptor cleanup. Keep schemas,
  feature gates and approval policy unchanged; update recovery/security and
  learning guidance. Existing security-analysis findings remain visible.

## [2.22.1] - 2026-10-07

### Fixed

- Handle bounded Windows context-pack pointer-lock contention during concurrent
  updates, including delete-pending access errors. Preserve exclusive ownership,
  unsafe-lock rejection, denied access and the existing retry budget; never
  steal another writer's lock. Add deterministic fault controls and native
  cross-process exclusion coverage without changing persisted data or approval.
- Align lesson npm/container installation commands with the current release;
  add a regression rejecting stale pins and update Windows/context-pack recovery
  guidance and learning baselines.

### CI

- Restrict publication token permissions to the preparation, npm and container
  jobs that need them. Read-only workflow defaults and parsed-YAML positive/
  mutation controls reject unnecessary authority and missing provenance grants.
  Update maintainer guidance and the security learning/video supplement; no
  runtime package or deployed configuration change is required.

## [2.22.0] - 2026-10-07

### Added

- Add explicit `eval protocol --codex-jsonl PATH` for single-turn native Codex
  exec exports, without automatic capture or changes to persisted trajectories.
  Correlate MCP lifecycles conservatively; unknown or incomplete events cannot
  pass. Include offline controls, installed-package tests, completions and
  learning guidance; task correctness remains independently verified.
- Add default-off `cairn eval protocol` to audit direct memory tool use in
  existing normalized Claude Code, OpenCode and Pi trajectories. Reports
  retrieval ordering, interpretable results and direct mutation attempts with
  conservative pass/fail/inconclusive states, bounded local reads and
  payload-free output. Capture authorization is a caller assertion, not an
  authenticated grant; task quality and indirect shell effects are not certified.
- Add offline positive/narration controls, packaged CLI verification, shell
  completions, operating/privacy guidance and the L16/video learning supplement.

## [2.21.1] - 2026-10-07

### Fixed

- Classify embedding health failures by sanitized HTTP status so operators can
  distinguish authorization, missing endpoint/model, throttling, transport,
  and upstream failures without exposing provider response bodies, request
  identifiers, or credentials.

### CI

- Split all 48 memory-server smoke contracts exactly once across three
  deterministically balanced native-Windows jobs while retaining Windows CLI,
  package, global-install, Node 22/24/26, and full Linux matrix coverage. This
  removes the serial 15-minute suite duplication from every Windows lane.

## [2.21.0] - 2026-10-07

### Added

- Add `cairn security doctor [--project PATH] [--json]`, a read-only posture
  check for private managed files, MCP authority, authenticated HTTP exposure,
  Host allowlisting, token strength, and remote transport encryption.
- Add a maintained threat model and security-assurance learning lesson with
  explicit assets, trust boundaries, residual risks, and verification evidence.
- Add CodeQL, pull-request dependency review, advisory OpenSSF Scorecard, and a
  repository baseline gate that rejects unpinned external Actions and
  `pull_request_target` workflows.

### Security

- Apply one portable-path contract across context packs, OKF, artifacts, and
  evaluation paths, rejecting Windows drive/UNC paths, alternate separators,
  ADS/device aliases and forbidden characters, traversal, invalid Unicode, and
  case collisions while normalizing enumerated macOS filenames.
- Bound authenticated MCP HTTP request bodies to 8 MiB and set header, request,
  and keep-alive timeouts; direct and container servers now share private
  token-file resolution, strict decimal port parsing, canonical IPv4/DNS/IPv6
  Host authorities, and empty hosts normalize to loopback.
- Bind relative HTTP token files to the selected project, verify project and
  parent replacement boundaries, and parse private `.ai/.env` files through a
  descriptor-bound 64 KiB limit.
- Require trusted POSIX ownership in addition to safe mode bits, preserve
  explicit HTTP ports including 80/443, and apply the same raw/canonical
  portable inventory to context-pack initialization, locking, and validation.
- Reject header-unsafe Bearer values, preserve ambient-over-project launcher
  precedence, retain validated OKF bytes through import, and enforce portable
  collisions at evaluation-bundle admission.
- Add deterministic adversarial path cases, token non-disclosure checks, and
  HTTP authorization, Host, and request-limit regression coverage.

## [2.20.1] - 2026-10-06

### Maintenance

- Consolidate the remaining dependency updates into one verified patch:
  YAML 2.9.1, Zod 4.6.5, Node 22 type definitions 22.20.5, and current
  digest-pinned Docker build, Buildx, and QEMU actions.
- Retain zero production audit findings and the existing Node 22/24/26,
  native-Windows, macOS, container, and release-candidate gates.

## [2.20.0] - 2026-10-06

### Added

- Support OpenCode 2.0.24's plugin definition, context hook, tool hook, event
  stream, transcript union, and native compaction payload while retaining the
  OpenCode 1.x plugin contract.
- Add a live OpenCode v2 loader gate plus deterministic trajectory,
  pre-edit recall, session context, compaction capture, and recovery coverage.
- Ship operator-invoked, disposable comparison runners for MemFork, Pi CLM,
  and Ollaya decision models, with a labelled Cairnkeep trust-decision set.

### Documentation

- Record the measured ecosystem comparisons and their authority boundaries:
  branchable agent state can complement reviewed memory; CLM can reduce
  long-horizon context but remains experimental and provider-cost-sensitive;
  learned decision models cannot replace deterministic permission policy.

## [2.19.1] - 2026-10-06

### Security

- Upgrade the MCP SDK floor to 1.32.1 and refresh both production lock graphs
  so `fast-uri` 3.1.8, `hono` 4.13.13, `ip-address` 10.7.3, and
  `proxy-addr` 2.0.8 exclude the newly disclosed URI-normalization, request
  parsing, SSRF, denial-of-service, XSS, and proxy-trust advisories.
- Extend the dependency-security gate to reject future lockfile regressions
  below those patched transitive versions.

## [2.19.0] - 2026-09-28

### Added

- Include oh-my-pi (OMP) in guided setup with a project launcher and explicit,
  opt-in machine sync instructions.
- Report every required machine sync command when multiple harnesses are
  selected, while retaining the singular JSON field for compatibility.
- Support OMP in opt-in Git-linked work evidence and preserve its diff-artifact
  provenance.

## [2.18.0] - 2026-09-28

### Added

- oh-my-pi (omp) integration: `omp/extensions/cairnkeep-memory.ts` registers
  the cairn-memory MCP tools as native omp tools (collision-guarded), and
  `omp/extensions/cairnkeep-capture.ts` stages durable-memory candidates at
  session stop and surfaces them on the next session start, with a
  `/cairn-staged` review command. The bridge runs as a node child process so
  it also works under compiled Bun standalone binaries.
- `cairn sync-omp` command, bash/zsh/fish completion entries, and
  `verify-omp-mcp-bridge.mjs` / `verify-omp-capture.mjs` verification gates.
- Smoke gates for the pi-mcp-bridge child environment: Bun node-shim PATH
  stripping, `MCP_HTTP_PORT` isolation, and the node child bridge protocol.

### Fixed

- `pi-mcp-bridge` strips Bun `/tmp/bun-node-*` shim dirs from the stdio child
  environment; grandchildren like `cairn memory-server` spawn a real node.
- Work-evidence smoke used fixed calendar dates that aged past the retention
  window; timestamps are relative to the run.

### Documentation

- `docs/harness-compatibility.md`: oh-my-pi (omp) section.
- `docs/operating.md`: `CAIRN_PI_BRIDGE_COMMAND` / `CAIRN_PI_BRIDGE_ARGS`.

## [2.17.3] - 2026-09-03

### Security

- Refresh the production dependency locks to `fast-uri` 3.1.7 and `qs`
  6.16.0 so published server and workspace containers do not retain the URI
  parsing, SSRF, host-confusion, or denial-of-service advisories affecting the
  versions locked by 2.17.2. Runtime APIs and command behavior are unchanged.

## [2.17.2] - 2026-09-02

### Fixed

- Generate the project Codex memory entry as `mcp_servers.cairn-memory-local`
  instead of `cairn-memory`: Codex merges the user-wide and project MCP server
  tables by id, so a project stdio entry collided with a user-wide remote
  (url) entry of the same id and Codex >= 0.152 refused to start ("url is not
  supported for stdio"). `cairn doctor` now diagnoses that legacy conflict
  with a targeted recovery, and still accepts the old id on machines without
  a user-wide remote entry.

## [2.17.1] - 2026-08-31

### Fixed

- Release TTY stdin after every interactive `cairn setup` selector so setup
  returns to the shell after completion, including through SSH terminals that
  report stdin as already flowing.
- Keep the context-usage receipt smoke fixture relative to the test run so its
  doctor assertion cannot fail merely because a hard-coded timestamp aged out.

## [2.17.0] - 2026-08-29

### Added

- Frozen, offline retrieval benchmark with substring and deterministic mock-
  embedding goldens, quality/cost/latency metrics, mutation accounting, and
  forbidden-result leakage checks.
- Progressive context-pack hierarchy and derived summary cache, the
  `context_pack_tree` MCP tool, and opt-in hierarchical search detail and
  sanitized explanation traces. Compatible flat content search remains the
  default.
- Opt-in, privacy-preserving context-usage receipts linked to work evidence.
- Review-gated `cairn proposals create|list|show|apply|doctor` workflow for
  promoting redacted trajectory candidates into reviewed durable memory.
- Provider-neutral domain retrieval with an explicitly gated, read-only
  OpenViking adapter; AnythingLLM remains the default provider.

### Changed

- Context-pack search can return stable result and chunk digests when requested,
  without changing the default response shape.
- `cairn doctor` validates progressive context-cache records while preserving
  immutable pack objects, project pins, and skill-approval authority.

## [2.16.0] - 2026-08-27

### Added

- Add dependency-free terminal selectors to `cairn setup`: arrow-key choices
  for Git and memory, Space-toggle checkboxes for harnesses, and a selectable
  final confirmation. Escape and Ctrl-C cancel safely.

### Changed

- Keep the existing text-question fallback for limited terminals and preserve
  every deterministic setup flag for scripts, CI, policies, and overlays.
- Treat redirected output as non-interactive even when standard input is still
  a TTY, preventing hidden prompts in automation.

### Fixed

- Keep capability-logging smoke fixtures relative to the test date so the
  retention contract cannot fail merely because a hard-coded date aged out.

## [2.15.4] - 2026-08-19

### Changed

- Make the managed project-memory retrieval contract explicit that retrieval
  is the first tool or command, including before `pwd`, `ls`, inventory, or
  search commands.
- Put the bounded complexity, familiarity, and risk values directly in the
  managed playbook commands so agents do not need to guess them.

### Fixed

- Support event-scoped playbook help such as
  `cairn playbook check start --help` while continuing to reject ambiguous or
  unknown help forms.

## [2.15.3] - 2026-08-18

### Changed

- Require the generic managed memory step before repository inventory or
  search commands, with task-derived query guidance that does not need an
  exploratory file read first.
- Make the managed playbook receipt guidance directly executable, including
  the lifecycle event, action, outcome, session, optional reason, and one-call
  per-action boundary.

### Fixed

- Add successful command-scoped help for `cairn playbook check --help` and
  `cairn playbook record --help`, including the bounded event, outcome,
  identity, project, and output options agents need to avoid CLI probing.

## [2.15.2] - 2026-08-18

### Added

- Add a generic, ownership-safe durable-context protocol to the managed project
  `AGENTS.md` block. Compatible agents derive one short project-memory query
  before broad exploration when prior decisions or conventions may matter,
  verify referenced repository sources, fall back cleanly when retrieval is
  unavailable, and never promote memory automatically.
- Extend setup, bootstrap, installed-package, native Windows, uninstall, and
  documentation coverage for the managed retrieval guidance.

### Fixed

- Serialize same-process playbook configuration mutations before taking the
  filesystem lock, avoiding Windows CI lock starvation under concurrent
  profile and reset operations while preserving cross-process exclusion.

## [2.15.1] - 2026-08-17

### Fixed

- Make concurrent playbook policy updates tolerate lock handoff races,
  including transient Windows directory-removal errors, while retaining
  fail-closed validation for unsafe lock objects.
- Strengthen the playbook concurrency regression with repeated mixed profile
  and reset operations across the supported Node and Windows CI matrix.

## [2.15.0] - 2026-08-17

### Added

- Add strict local project playbooks with `minimal`, `balanced`, and `strict`
  profiles, bounded canonical action overrides, deterministic start/check/finish
  decisions, enforcement for missing `must` evidence, and stable policy and
  decision digests.
- Add private project-bound outcome receipts with bounded unauthenticated actor
  provenance, lifecycle inspection, and doctor validation without storing
  prompts, source bodies, changed paths, diffs, credentials, or command output.
- Add ownership-safe managed `AGENTS.md` guidance plus thin Claude, OpenCode,
  Pi, and Kimi `/cairn-work` adapters; Codex and Qwen use the portable project
  instructions without automatic skill activation.
- Add an implementation-ready future team-mode contract covering authenticated
  identity, scopes, ACLs, review queues, audit history, tenant isolation,
  retention, migration, and release gates while keeping team operation deferred.
- Add a release-verified playbook lesson, course checkpoint, feature/curriculum
  coverage, and companion video script.

### Changed

- Guided setup and tracked bootstrap now install the balanced policy and safely
  reconcile the managed agent-instruction block. Untracked bootstrap leaves
  shared `AGENTS.md` untouched.
- Extend completion, native Windows, package, doctor, and backup-first uninstall
  coverage to the playbook lifecycle and harness adapters.

## [2.14.0] - 2026-08-17

### Added

- Add validation and immutable context-pack import for Open Knowledge Format
  0.1/0.2 bundles, preserving structured source, trust, freshness, and gap
  diagnostics without activating computations or instructions.
- Add deterministic digest-keyed document links and the read-only,
  closed-world `context_pack_related` MCP observation.
- Add allowlist-only, redacted OKF 0.2 export for named project Markdown and
  promoted shared notes, with a no-write preview and exact-digest atomic apply.
- Add offline retrieval/freshness/gap regression fixtures and an explicit
  decision gate for any future external knowledge-system adapter.

## [2.13.1] - 2026-08-17

### Fixed

- Generate release SBOMs directly as reproducible, schema-validated CycloneDX
  1.6 documents with the pinned official npm generator. This replaces npm's
  invalid CycloneDX 1.5 output and fails publication before attaching a broken
  SBOM.

## [2.13.0] - 2026-08-17

### Added

- Add opt-in, local Git-linked work evidence for all six generated harness
  launchers and native Windows, with bounded start/end state, touched paths,
  append-only trajectory/artifact/reviewed-memory links, lifecycle CLI and two
  local read-only MCP observations.
- Add separately consented, redacted patch artifacts and document their
  start-commit scope, pre-existing-dirty limitation and omitted untracked bodies.

## [2.12.0] - 2026-08-13

### Added

- Add one declarative harness registry for setup choices, project assets,
  launcher generation, diagnostics, native Windows, and lifecycle tooling.
- Add first-class Codex CLI setup with a project-scoped local stdio MCP entry,
  POSIX and native Windows launchers, explicit project-trust guidance, and a
  memory-off path that creates no MCP configuration.
- Add a five-minute quickstart and Codex route to the public learning path.

### Changed

- Derive guided setup policy validation and required-asset diagnosis from the
  shared harness catalog. Codex/Qwen-only setup now reports that no machine
  sync is required instead of suggesting unrelated operating assets.
- Extend bootstrap contributor mode, backup-first uninstall, schema validation,
  package checks, and native Windows coverage to Codex-owned project files.

## [2.11.0] - 2026-08-12

### Added

- Replace the Bash npm entry point with a cross-platform Node CLI while keeping
  the established Unix scripts as compatibility implementations.
- Add native Windows x64 bootstrap and `.cmd`/PowerShell launchers, Claude/Pi/
  Kimi asset synchronization, Node hook transports, diagnostics, PowerShell
  completion, Task Scheduler registration, memory import/export plumbing, and
  backup-first uninstall with a `revert.ps1` manifest.
- Enforce private Windows ACLs for least-authority MCP profiles and context-pack
  state, make pack objects read-only, retry Windows atomic replacements, and
  terminate evaluation adapter descendant trees through `taskkill.exe /T`.
- Add a PowerShell-only Windows CI matrix for Node 22/24/26, including native
  lifecycle tests and a packed global npm installation under paths containing
  spaces and Unicode.

### Changed

- Add PowerShell to shell completion and document Windows x64 as a supported
  native platform. Windows ARM64 remains an x64-emulation target until the
  storage dependency ships a native ARM64 binding.

### Added

- Add `cairn setup` as the recommended guided project entry point, with a fully
  deterministic non-interactive form, explicit Git/harness/memory choices,
  versioned private project state, selected-asset reconciliation, structured
  output, doctor diagnostics, and recovery commands.
- Add a strict provider-neutral setup-policy schema for private overlays, with
  command-line choices taking precedence over policy defaults and constraints
  enforced on every resolved plan.
- Add the maintained Pi local stdio memory extension, dynamic MCP catalog
  discovery, bounded child lifecycle, cancellation, exact response preservation,
  and trusted annotation metadata. Pi 0.84.1 is the validated minimum.

### Changed

- Make project setup report machine sync without running it automatically;
  `cairn sync-pi --apply|--check`, `cairn doctor`, and backup-first uninstall
  remain explicit lifecycle operations.
- Preserve `cairn bootstrap` and `--untracked` as backward-compatible scripted
  primitives while recommending guided setup for new onboarding.

## [2.9.0] - 2026-08-06

### Added

- Publish complete, centralized MCP tool annotations and add project-scoped
  `full`, derived `read-only`, and exact custom tool profiles with strict
  environment precedence and canonical provenance digests.
- Add immutable context-pack manifests, local and commit-pinned Git installs,
  atomic project enablement and confirmed updates, retained object storage,
  integrity diagnostics, and explicit uninstall purge consent.
- Add read-only context-pack list/search/read tools behind separate local and
  authenticated-HTTP consent gates. Documents include full provenance; skills
  remain invisible until their exact project/pack/path/file digest is approved.
- Add deterministic Markdown chunking, optional embedding-ranked retrieval with
  offline substring fallback, shell completion, lifecycle tests, operator docs,
  and learning-path exercises.

Context packs add no runtime dependency, telemetry, background synchronization,
publisher-authenticity claim, ACL system, automatic skill activation, or
  provider-specific runtime integration.

## [2.8.0] - 2026-08-03

### Added

- Add `cairn skill harvest|list|show|review|propose|evaluate|apply|rollback`
  for turning recurring hindsight evidence into explicitly reviewed, bounded,
  independently evaluated, reversible skill-file improvements.
- Add strict proposal-adapter schemas and environment allowlisting, immutable
  baseline/candidate worktree overlays, disjoint exploration and confirmation
  gates, exact-digest application, private backups, and concurrent-edit-safe
  rollback.
- Add installed-style CLI and shell-completion coverage, an end-to-end Git
  worktree evaluation fixture, and documentation for consent, storage,
  inference ownership, evaluation limits, and recovery.

The lifecycle is local and operator-controlled. It performs no proposal call
before evidence approval, evaluation remains disabled unless `CAIRN_EVAL=1`,
and no candidate is applied automatically. Existing MCP tools, memory storage,
remote HTTP clients, and project launchers are unchanged.

## [2.7.0] - 2026-08-02

### Added

- Add a Cairnkeep-owned `cairn graph build|query|status|diff|explain|path`
  workflow, matching Claude Code and OpenCode `/graphify` modes, shell
  completion, local-only code indexing, atomic publication, and snapshot diffs
  without installing Graphify-owned harness assets or re-indexing generated
  graph artifacts; add thin Pi prompt and Kimi Skill adapters that expose
  `/graphify` while delegating exclusively to `cairn graph`, with explicit sync,
  uninstall, package, and shell-completion coverage.

## [2.6.0] - 2026-07-29

### Added

- Add Qwen Code as a supported memory client with a generated project launcher,
  local stdio guidance, and tested authenticated remote HTTP configuration.
- Expand the harness comparison to cover current native plugin and MCP clients,
  while keeping memory-only support separate from the full operating layer.

## [2.5.0] - 2026-07-29

### Added

- Add Kimi Code as a supported memory client with a generated project launcher,
  local stdio guidance, and tested authenticated remote HTTP configuration.
- Add an explicit harness compatibility matrix and a documented validation
  process for future MCP clients.

### Fixed

- Document that Kimi requires a literal MCP URL and a token reference through
  `bearerTokenEnvVar`, preventing invalid `${VAR}` URL configurations without
  writing bearer-token values to project files.

## [2.4.0] - 2026-07-29

### Added

- Add opt-in, local-only, structured Claude Code and OpenCode session
  trajectories with pre-write redaction, reasoning omission, bounded retention
  and no model or network dependency.
- Add `cairn trajectory list|show|prune`, shell completion, and explicit
  `cairn doctor --repair` support for trajectory metadata and indexes.
- Add native Pi trajectory capture through its `session_shutdown` extension,
  `cairn sync-pi`, a generic Pi launcher, uninstall coverage, and the same
  opt-in local redaction, size, and retention boundary as other harnesses.
- Add default-off deterministic hindsight-note distillation, exact repeated
  error lookup, typed local Markdown hierarchy, lifecycle history, explicit
  corroborated shared promotion, and `cairn notes` CLI/completion support.
- Add separately opted-in provider-neutral note prose enrichment and integrate
  all-project incremental distillation into the existing audit timer without
  adding online-agent latency.
- Add default-off typed memory metadata/tags, hard-filtered discovery,
  history-aware structured `memory_import`, and logical project/shared note
  address spaces with journaled crash recovery and doctor integration.
- Add independent default-off compaction continuity for supported Claude Code
  and OpenCode seams, capturing only harness-produced summaries into local,
  redacted, bounded immutable revisions with structured fresh-session recovery.
- Add a separate local artifact store for compaction summaries, diffs, test
  output, and generated-file metadata/snapshots; four gated MCP tools;
  `cairn artifact list|show|delete|prune`; doctor, completion, package, and
  backup-first uninstall coverage; and separately consented HTTP access.
- Add a default-off managed contract for eight existing capabilities, including
  project CLI overrides, compatibility-aware status/digests, exact MCP tool
  omission, guarded installed workflows, and separately consented payload-free
  local callback records.
- Add a default-off, adapter-driven two-pass evaluation harness with immutable
  task sets, paired seeds, confidence intervals, per-capability ablations,
  deterministic offline fixtures, bounded reports, and exact-source runtime
  evidence without claiming an unmeasured quality improvement.
- Add a design-only meta-agent contract describing how future configuration
  proposals could be evaluated through the existing harness without giving
  Cairnkeep ownership of an agent or inference loop.

### Fixed

- Load the native OpenCode capability plugin through its supported single-export
  shape, run its coordinator with Node under OpenCode's Bun host, accept the
  pinned runtime event envelope, and settle terminal callbacks before the host
  can exit.
- Layer `CAIRN_EXTRA_SETTINGS` through OpenCode's supported
  `OPENCODE_CONFIG` environment seam and keep headless graph commands in the
  tool-calling path until their real owner operation completes.
- Pin the Claude Code 2.1.220 `PostCompact` `prompt_id` payload shape alongside
  the retained 2.1.219 adapter while continuing to refuse unknown versions.
- Preserve redacted Pi provider failures as trajectory system events and treat
  a closed trajectory CLI output pipe as a normal consumer exit.
- Make the audit script executable so its rendered systemd service target can
  run directly.
- Bind evaluation note distillation to the admitted task workspace so nested
  task trajectories cannot be missed or replaced by a source-root fallback.
- Upgrade the MCP SDK to 1.30.0 so both package graphs use the upstream-owned,
  patched Hono transport and report zero production vulnerabilities.

Trajectory/compaction capture, artifact access, and note distillation/enrichment remain disabled by default. Existing
MCP tools, memory database paths, and remote HTTP behavior are unchanged. No
memory-quality or efficiency improvement is claimed before the evaluation
harness measures it.

## [2.3.1] - 2026-07-25

### Fixed

- Refresh locked runtime dependencies to include the `fast-uri` host-confusion
  fix and the `body-parser` request-limit fix used by the memory server build.
- Reject high-severity runtime advisories in the public, CI, and release gates.

## [2.3.0] - 2026-07-25

### Added

- Add `cairn completion bash|zsh|fish` for generating completion definitions
  that distributions or users can install through each shell's standard
  mechanism.
- Exercise every generated definition and reject unsupported shell names in
  the repository test suite.

## [2.2.1] - 2026-07-20

### Fixed

- Make default sandbox-volume names path-specific so same-named repositories
  cannot share a workspace accidentally.
- Refuse to merge repository content into a non-empty unmarked workspace
  volume.
- Document that sandbox copies include untracked files and must be treated as
  sensitive persistent data.

## [2.2.0] - 2026-07-20

### Added

- Add unprivileged memory-server and workspace OCI images with rootless Podman
  launchers, authenticated HTTP deployment examples, and persistent storage.
- Add isolated-copy and explicit shared-checkout workspace modes for private
  derived distributions.
- Verify stdio startup, HTTP authentication, memory persistence across
  replacement, and both workspace modes in container CI.

## [2.1.0] - 2026-07-16

### Added

- Add `memory_apply_reviewed` for idempotent application of externally reviewed
  memory revisions with durable provenance and collision-safe history.
- Add `memory_invalidate_reviewed` for revision-matched retraction and durable
  tombstones that prevent delayed writes from resurrecting invalid memory.
- Add end-to-end checks for replay, supersession, manual changes, retraction,
  tombstones, and reserved provenance records.

### Changed

- Make history snapshot keys unique when multiple revisions occur in the same
  millisecond.

The existing memory tools, database locations, and remote HTTP routing contract
are unchanged. Existing clients remain compatible and reviewed-memory records
are created only when an integration explicitly invokes the new tools.

## [2.0.0] - 2026-07-15

### Breaking

- Require Node.js 22 or newer. Node.js 18 and 20 are end-of-life upstream;
  Cairnkeep 1.x remains available for machines that cannot upgrade yet.

### Changed

- Upgrade the runtime schema dependency to Zod 4 in both package manifests.
- Build with TypeScript 7 against Node.js 22 type definitions.
- Exercise Node.js 22, 24, and 26 on Linux, retain real macOS installation
  coverage, and verify the packed package at the Node.js 22 runtime floor.

The memory database format, default storage location, remote HTTP protocol,
and project scaffold format are unchanged. Upgrading does not migrate or delete
stored memories.

## [1.1.3] - 2026-07-14

### Fixed

- Allow the standard `$schema` self-reference in strict overlay manifests and
  verify that the shipped example uses only declared top-level properties.

## [1.1.2] - 2026-07-14

### Added

- Define a provider-neutral managed-distribution contract for private overlays.
- Ship a versioned overlay manifest schema and local-first example.
- Document wrapper commands, profile locks, data-routing diagnostics, private
  registry delivery, package hygiene, fleet migration, and rollback practices.

## [1.1.1] - 2026-07-14

### Fixed

- Ship and resolve the default document-RAG sync helper from the npm package,
  with user-owned XDG config/state paths and legacy-path compatibility.
- Make repository CI install locked root dependencies before running checks.
- Make the clean macOS bootstrap test create its target directory explicitly.

### Changed

- Add release-to-npm automation with provenance, tarball, and SBOM artifacts.
- Document supported clients, platforms, storage placement, and optional data
  flows more explicitly.
- Add community contribution, support, and conduct templates.

## [1.1.0] - 2026-07-13

### Added

- Add authenticated remote HTTP memory with stable per-project session routing.
- Add explicit client routing headers for scopes and document-RAG workspaces.
- Document local, remote, export, backup, and bearer-token deployment models.

## [1.0.5] - 2026-07-13

### Fixed

- Make the npm tarball install self-contained and verify it on clean systems.
- Preserve executable permissions and Bash 3.2 portability on macOS.
- Add backup-first uninstall and SQLite-safe memory export/import guidance.

[Unreleased]: https://github.com/cairnkeep/cairnkeep/compare/v2.31.0...HEAD
[2.31.0]: https://github.com/cairnkeep/cairnkeep/compare/v2.30.0...v2.31.0
[2.22.4]: https://github.com/cairnkeep/cairnkeep/compare/v2.22.3...v2.22.4
[2.20.0]: https://github.com/cairnkeep/cairnkeep/compare/v2.19.1...v2.20.0
[2.19.1]: https://github.com/cairnkeep/cairnkeep/compare/v2.19.0...v2.19.1
[2.19.0]: https://github.com/cairnkeep/cairnkeep/compare/v2.18.0...v2.19.0
[2.18.0]: https://github.com/cairnkeep/cairnkeep/compare/v2.17.3...v2.18.0
[2.15.1]: https://github.com/cairnkeep/cairnkeep/compare/v2.15.0...v2.15.1
[2.15.0]: https://github.com/cairnkeep/cairnkeep/compare/v2.14.0...v2.15.0
[2.14.0]: https://github.com/cairnkeep/cairnkeep/compare/v2.13.1...v2.14.0
[2.13.1]: https://github.com/cairnkeep/cairnkeep/compare/v2.13.0...v2.13.1
[2.13.0]: https://github.com/cairnkeep/cairnkeep/compare/v2.12.0...v2.13.0
[2.12.0]: https://github.com/cairnkeep/cairnkeep/compare/v2.11.0...v2.12.0
[2.11.0]: https://github.com/cairnkeep/cairnkeep/compare/v2.9.0...v2.11.0
[2.9.0]: https://github.com/cairnkeep/cairnkeep/compare/v2.8.0...v2.9.0
[2.8.0]: https://github.com/cairnkeep/cairnkeep/compare/v2.7.0...v2.8.0
[2.7.0]: https://github.com/cairnkeep/cairnkeep/compare/v2.6.0...v2.7.0
[2.6.0]: https://github.com/cairnkeep/cairnkeep/compare/v2.5.0...v2.6.0
[2.5.0]: https://github.com/cairnkeep/cairnkeep/compare/v2.4.0...v2.5.0
[2.4.0]: https://github.com/cairnkeep/cairnkeep/compare/v2.3.1...v2.4.0
[2.3.1]: https://github.com/cairnkeep/cairnkeep/compare/v2.3.0...v2.3.1
[2.3.0]: https://github.com/cairnkeep/cairnkeep/compare/v2.2.1...v2.3.0
[2.2.1]: https://github.com/cairnkeep/cairnkeep/compare/v2.2.0...v2.2.1
[2.2.0]: https://github.com/cairnkeep/cairnkeep/compare/v2.1.0...v2.2.0
[2.1.0]: https://github.com/cairnkeep/cairnkeep/compare/v2.0.0...v2.1.0
[2.0.0]: https://github.com/cairnkeep/cairnkeep/compare/v1.1.3...v2.0.0
[1.1.3]: https://github.com/cairnkeep/cairnkeep/compare/v1.1.2...v1.1.3
[1.1.2]: https://github.com/cairnkeep/cairnkeep/compare/v1.1.1...v1.1.2
[1.1.1]: https://github.com/cairnkeep/cairnkeep/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/cairnkeep/cairnkeep/compare/v1.0.5...v1.1.0
[1.0.5]: https://github.com/cairnkeep/cairnkeep/compare/v1.0.4...v1.0.5
