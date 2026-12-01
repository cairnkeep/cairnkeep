# Releasing

Publishing is driven by a GitHub Release. Maintainers do not publish the package
from a workstation.

## Advisory Scorecard recovery

The repository's Actions policy must allow the exact pinned
`ossf/scorecard-action@<full-SHA-from-scorecard.yml>` reference. An entry ending
in `scorecard-action/*` does not allow the root action. Keep SHA pinning required;
do not enable all third-party actions to recover this one workflow.

If GitHub rejects a run before creating any jobs and refuses to retry it, fix
the repository allowlist and start a fresh advisory analysis explicitly:

```bash
gh workflow run scorecard.yml --ref main
```

This does not bypass required platform, CodeQL or dependency-review gates and
does not require republishing the npm package.

## Release contract

For the [Windows batch-argument advisory](https://github.com/advisories/GHSA-ghv9-86vm-4v8m), both lock graphs must resolve
`cross-spawn` 7.1.0 or newer (2.30 locks 7.1.2). Refresh and audit consumer/overlay
lockfiles too: changing only the core version can retain an older transitive
resolution. Keep upstream dependency ranges and do not add npm overrides.
The native Windows contracts exercise literal batch arguments and PATH lookup;
source and installed-package audits must pass before publication or rollout.

The locked CycloneDX generator and its JSON validator dependencies are build-only
tools. Generator 7 requires explicit `ajv`, `ajv-formats` and
`ajv-formats-draft2019`; keep their exact development pins and `--validate`.
The output contract remains CycloneDX **1.6**, not the generator's 1.7 default.
The release test compares two actual generations byte-for-byte, checks nested
dependency references, and rejects malformed documents with the real schema
validator. Do not restore XML/native validation dependencies for JSON output or
disable schema validation to make a dependency update pass.

1. Update the root `package.json` version and `CHANGELOG.md` on a pull request.
2. Run `npm ci`, `npm run check:public`, and
   `npm --prefix mcp-memory-server test`.
3. Merge only after every required CI and security check passes. CodeQL and
   dependency review are blocking; OpenSSF Scorecard is advisory evidence.
4. Publish a GitHub Release whose tag is exactly `v<package.json version>`.
5. After every platform and runtime job passes, CI builds one release candidate
   keyed by the exact Git tree. It contains the npm tarball, reproducible
   CycloneDX 1.6 SBOM, checksums, and a tree/version manifest. CI retains it for
   30 days.
6. The `Publish release` workflow checks out the immutable tag, resolves its
   tree, and accepts a candidate only from a successful `CI` run for that exact
   tree. It verifies the manifest and checksums instead of rebuilding or
   repeating the complete test suite.
7. After candidate verification, npm publication and the memory-server and
   workspace container publications run in parallel. npm retains provenance;
   the containers retain their per-image SBOM and provenance attestations.
8. The workflow attaches the verified SBOM, npm tarball, and SHA-256 checksums
   to the GitHub Release. It publishes versioned `linux/amd64` and
   `linux/arm64` images to GHCR and updates `latest` for a stable release or
   `next` for a prerelease.
9. Verify both image digests, SBOM attestations, provenance attestations, and an
   anonymous pull before announcing the release.

The native-Windows lanes retain stable check names for branch protection. Each
lane exercises the Windows CLI and packed global install on its Node version.
A bounded, read-only Windows ACL-runtime warm-up precedes the unchanged strict
bounded-input controls, so cold startup and platform-specific failures surface
before the longer smoke shards. The complete memory-server smoke catalog runs
exactly once across ten lanes, preserving Node 22/24/26 coverage and the existing
required check names. Each native job retains its 30-minute limit.

Shard weights use completed native-Windows group timings, with source runs and
inherited measurements recorded in the versioned timing receipt. Unmeasured work
uses an explicit provisional budget. Interrupted groups are never recorded as passes;
timing estimates are scheduling inputs, not qualification evidence. The Linux
Node 22/24/26 matrix independently runs the complete catalog on every supported
runtime, plus the complete two-arm continuity replay. Native joint collection
and ranking arms run separately with all shared-state controls; `--all` retains
the complete comparison. All native lanes, the six focused Windows/macOS runtime lanes, installed
packages, container and shell checks must succeed before candidate creation.

Stable versions must use a stable GitHub Release and publish to npm's `latest`
tag. SemVer prerelease versions must use a GitHub prerelease and publish to
`next`. A mismatch fails before publication.

The workflow is safe to rerun: it re-verifies the same CI candidate, skips
`npm publish` and each versioned OCI image when that exact version is already
present, retries attestations against the resolved image digests, and moves
only the `latest` or `next` channel tag. A versioned image tag is never rebuilt
or moved. If the tree-addressed candidate has expired, rerun CI for the exact
release commit before retrying publication; the workflow never substitutes a
different version or tree.

CI job retries can also regenerate the same tree-addressed candidate. Its
upload explicitly replaces an existing artifact of that name within the same
workflow run, only after all platform/runtime dependencies succeed. This avoids
an artifact-name conflict after a completed job is retried; it does not move
versioned image tags, republish npm versions or replace GitHub Release assets.
Candidate checksums and tree/version binding are verified as usual.

## Repository configuration

### Repeatable post-publication verification

From a source checkout, use the maintained artifact verifier after the normal
publication workflow succeeds:

```sh
node scripts/verify-published-release.mjs \
  --version X.Y.Z --commit RELEASE_COMMIT --tree RELEASE_TREE \
  --ci-run SUCCESSFUL_CI_RUN --security-run SUCCESSFUL_SECURITY_RUN \
  --publish-run SUCCESSFUL_PUBLISH_RUN \
  --out /private/evidence/release-verification.json
```

Provide the exact 40-character commit and tree and numeric run IDs. The output
parent must already exist. The tool refuses to replace an existing report and
writes one only after all checks succeed, with mode `0600` on POSIX. Stable
verification remains the default and requires a stable version and matching
`latest` image tags. For numbered `alpha.N`, `beta.N` or `rc.N` prereleases,
explicitly add `--channel next`; it requires a published GitHub prerelease and
matching `next` image tags. A prerelease cannot pass the stable/default policy,
and a stable version cannot pass `next`. Exact-source, artifact, registry,
signature, provenance and architecture checks are identical in both policies.
The verifier never moves a channel. It does not reinterpret an old release as
the current channel or prove that a deployment was upgraded.

It requires a GitHub CLI supporting `attestation verify` and its exact-source,
workflow, certificate-identity and hosted-runner policy flags, plus a current
npm supporting registry-signature and provenance verification. Use `--gh PATH`
or `--npm PATH` for explicit tool selection; stale trust data or unsupported
flags fail closed rather than skipping a check. No runtime dependency is added.

The npm verification install and signature audit use a fresh cache inside the
disposable verification prefix and explicitly request online metadata. Ambient
offline/prefer-offline settings cannot hide a newly published version behind
an older cached package listing. This writes no global npm configuration and
does not relax exact bytes, registry authority, signatures or provenance checks.

The tool checks successful maintained CI, security and publication workflows, immutable
tag/commit/tree binding, retained CI candidate checksums and exact release-asset
bytes, CycloneDX 1.6, registry bytes/integrity, npm signatures/attestations, both
anonymous OCI architectures, per-architecture bound SPDX documents and signed
exact-source publication provenance. It uses bounded network responses and
subprocess deadlines. Registry blob redirects are limited to the designated
GitHub container storage host, without forwarding registry authorization.

Verification downloads assets and installs the exact registry package into
private disposable staging with lifecycle scripts disabled; staging is removed
on success or failure. It does not publish, move tags, change configuration,
restart a server, enable capture or upgrade a machine. The report explicitly
states `deployment_verified: false`: separately run the maintained backup,
upgrade/rollback, routed/legacy-session and project-doctor procedures. Artifact
verification is not deployment evidence or a security certification.
Anonymous OCI checks read manifests, configuration and bound SBOM blobs, not
every image layer. The report records `full_image_layer_pull_verified: false`;
the separate anonymous full-pull release gate above still applies.

Run the offline positive and mutation controls without network access:

```sh
node scripts/test-release-verification.mjs
```

These controls inject failed workflows, different trees/tags, expired
candidates, tampered assets, unsafe checksum paths, registry mismatches,
signature/provenance failures, missing architectures and unbound SBOMs. They
test policy decisions using synthetic inputs, not real cryptographic signatures;
the live verifier delegates signature validation to npm and the GitHub CLI.

### Publication permissions

The repository must provide an `NPM_TOKEN` Actions secret authorized to publish
`@cairnkeep/cli`. Keep that credential out of local files and rotate it according
to the npm account's security policy. Workflow defaults grant only
`contents: read`; publication authority is explicit and job-scoped:

| Job | Token permissions | Purpose |
|---|---|---|
| `prepare` | `contents: read`, `actions: read` | Check the tag and download the successful exact-tree CI candidate; no publication or signing authority |
| `npm` | `contents: write`, `id-token: write` | Attach verified release assets and request npm provenance; registry publication uses the separate `NPM_TOKEN` |
| `containers` | `contents: read`, `packages: write`, `attestations: write`, `id-token: write`, `artifact-metadata: write` | Read source, publish OCI images, sign/upload provenance and create the pinned action's registry storage record |

Each job declares its complete permission map. Unspecified token permissions
are denied rather than inherited; see [GitHub's permission semantics](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#permissions).
The container grant retains `artifact-metadata: write` because the pinned
[attestation implementation](https://github.com/actions/attest/blob/508db95dd578ae2727ebd6217d5ba78e4fbda05d/README.md#usage)
creates a storage record. Do not remove required provenance permissions merely
to improve an advisory score.

The parsed-YAML baseline rejects workflow-wide writes, unexpected publication
jobs and any missing or excessive grant in these maps. Its positive control
and mutation tests verify the declared contract, not GitHub's execution or a
future privileged publication. Keep the required platform/security gates and
verify the next normal release's publication and attestations separately.
CI-only permission changes do not require republishing an immutable version.

GitHub creates each new GHCR package as private. After the first container
release, a package administrator must change both `cairnkeep` and
`cairnkeep-workspace` to Public in their Package settings. This is a one-time,
irreversible visibility change for each package; subsequent releases remain
automatic. Confirm an unauthenticated pull after changing visibility.

Treat a published version as immutable. If a release is wrong, fix it in a new
version rather than moving its tag or replacing the npm package.

Repository Actions are restricted to the maintained allowlist and every
non-local action reference must use a full commit SHA. `npm run
security:baseline` enforces that contract, rejects `pull_request_target`, and
asserts that CodeQL, dependency review, and advisory Scorecard workflows remain
present. See [Security assurance and threat model](security-assurance.md) for
the wider threat model and residual risks.
