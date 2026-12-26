# Voyalier scheduled update run record

Canonical queue: [Scheduled update phases](2026-10-20-scheduled-update-phases.md).

## Current state

The main branch includes [PR 131](https://github.com/udhawan97/Voyalier/pull/131),
the [planning queue](https://github.com/udhawan97/Voyalier/pull/132) and
[PR 144](https://github.com/udhawan97/Voyalier/pull/144). See the December 26
checkpoint for the later dependency findings.

The existing native plan records restore staging failure under isolation,
blocked OS-keychain access and no separate WebKit datastore identity. These
are previous limitations to revalidate, not new test results. Failed or blocked
required native cases prevent 0B acceptance even when evidence collection ends.

| Packet | State                           | Next action                                                             |
| ------ | ------------------------------- | ----------------------------------------------------------------------- |
| 0A     | Implementing                    | Check the integration PR for final review and merge status              |
| 0B     | Verification blocked            | Complete isolated native restore and the remaining platform evidence    |
| 1A     | Ready                           | Populate the shared profile fixture without duplicating revision checks |
| 1B     | Pending 1A                      | Extend wallet/money nested transport coverage                           |
| 2A     | Ready                           | Inventory interface strings for the named EN/ES form journey            |
| 2B     | Pending 2A                      | Write the required ADR for localized guidance identifiers before code   |
| 3A     | Pending 1A, 1B, 2A              | Specify a deterministic agenda from existing authored dates             |
| 3B     | Pending 3A                      | Add exact-record offline review actions                                 |
| 4A     | Pending 1A, 2A                  | Verify one existing provider's carried fields with synthetic data       |
| 4B     | Pending 4A                      | Demonstrate and repair one return-to-import continuity gap              |
| 5A     | Pending selected product slices | Measure one bottleneck before choosing an optimization                  |
| 5B     | Pending 0B and selected slices  | Qualify the exact candidate; retain unmet release gates                 |

## Entry format for each run

Append one concise entry and update the state row. Do not store traveler data,
credentials, raw attachment bytes, provider prompts or private reviewer transcripts.

- Run ID, date/time in America/Chicago, packet and owner.
- Worktree, branch, base SHA, current candidate SHA/tree and plan SHA-256.
- Existing work reconciled; concrete reproduced limitation or verified no-op.
- For 5A/5B, the explicit selected product packets and their prerequisite evidence
  before declaring readiness; a preserved release candidate with holds remains
  `verification blocked`.
- Plan council: both rounds' four role verdicts and material corrections.
- Changes and acceptance cases; commands, exit status and evidence locations.
- Implementation or final-evidence council: both rounds' four role verdicts,
  candidate/evidence binding and material corrections. For reconciliation-only,
  evidence-only or no-op runs, review the completion evidence with the same
  two-round gate; label it final-evidence review, not product implementation.
- CI/PR URL, exact head, merge ancestry; installed artifact identity and observed
  cases separately; release/public-site state only when actually verified.
- Remaining blockers, attempted remedies, rollback/recovery state.
- Claim released or still owned, and the single next ready action.

Allowed states: pending, ready, claimed, implementing, verification blocked,
source verified, integrated, accepted, or satisfied by existing evidence.
“Accepted” requires the packet's own exit criteria; source verified does not
silently become installed accepted. Never expire ownership solely by timestamp.

## Planning council on October 20 2026

Scope: all twelve packets, the run protocol, this record, the roadmap pointer and
the proposed CAPO queue handoff. Planning baseline:
`042ed9b23ee3c3a709c534010726f9c9329abea6`.
Reviewed phase-plan SHA-256:
`3bc95339033016a5da60562ea6fd3d1736fc05112a0532dc0100b39f24b013d6`.

| Round | Evidence          | Coverage                             | Risk                        | Outcome                              |
| ----- | ----------------- | ------------------------------------ | --------------------------- | ------------------------------------ |
| 1     | APPROVE_WITH_NITS | APPROVE_WITH_NITS                    | BLOCK, corrected in Round 2 | APPROVE_WITH_NITS                    |
| 2     | APPROVE           | APPROVE after targeted clarification | APPROVE                     | APPROVE after targeted clarification |

Material corrections: required native failures and blocked cases both hold
acceptance; ownership uses an atomic shared Git-common-directory claim;
verification-only and no-op packets retain final evidence review; packet
prerequisites and earliest-ready ordering are explicit; native isolation limits
and the owning plan are named; held release candidates remain verification
blocked. The final outcome nit was resolved by allowing 2B selection after 2A,
with its ADR mandatory before code.

No valid council blocker remains. This is approval of the phase plans. Each
future packet still needs its current-tree detailed design and implementation
or final-evidence gates. No product, native, release or deployment acceptance is
conferred by this planning council.

## Security reconciliation on October 20 2026

Run: `2026-10-20-pr131-132-integration`. The 0A claim is recorded atomically in
Git's shared `voyalier-scheduled-claims/0A` directory during this run and released
after checkpointing. The planning branch is
`stay-calm-its-codex/scheduled-update-phases`; its original plan commit is
`e0aa60de2098d1fbf8f5f51bdaec07971c56463a`. The phase-plan digest above is unchanged.

- PR 131's merged tree matches its accepted source tree. Its local full gate,
  hosted required checks and Windows source/recovery checks passed. Its bounded
  installed macOS observations cover fictional trip creation/editing, synthetic
  confirmation review, Today, restart persistence and native backup export and
  inspection. These are existing candidate-bound observations, not new tests.
- Repeating production JavaScript and Rust audits after incorporating main found
  zero vulnerabilities in both. Rust retains four unmaintained warnings, one
  unsoundness warning for `glib` 0.18.5 and one yanked `chacha20` 0.10.1 warning.
  No advisory ignore or feature suppression was added.
- The previously untested desktop compiler declaration was checked on macOS
  Apple Silicon with `cargo +1.90.0 check --locked -p voyalier-desktop --all-targets`.
  It passed. This is minimum-compiler type checking for that host, not Windows
  minimum-compiler or installed-package acceptance.
- The immutable upstream updater pin remains the approved security repair under
  ADR-0031. Replacing it with a patched registry release is a separate reviewed
  dependency update; do not silently broaden this integration into other open
  dependency PRs.
- Full native restore, real keychain/provider/updater behavior, VoiceOver and
  PDF acceptance remain open. The earlier restore-isolation failure has no
  captured root-cause diagnosis. No separate WebKit datastore identity was
  established. These limits hold 0B and release qualification; they do not waive
  PR 132's required source/security checks.

Private verification evidence for this run is under
`/Users/umang/.codex/review-reports/voyalier-pr131-132-20261020-r11gvmx5`.
The next ready product packet is 1A; 2A is independently ready if ownership or
another concrete blocker prevents 1A. Do not replay already-delivered work.

## Weekly CAPO security maintenance — October 25, 2026

Owner `weekly-capo-2026-10-25`; scope 0A new ctutils advisory; shared atomic claim at `.git/voyalier-scheduled-claims/0A`. Base `22373aa7dabf4a338c7d05916469d8da2da178dc`. Isolated worktree `/Users/umang/.codex/worktrees/capo-20261025/Voyalier`. Plan: [2026-10-25-ctutils-security](2026-10-25-ctutils-security.md). Reviewed plan packet digest `6d2af17496fd24d3ec3f3bbeb495cdd6328642d769a8b9d719a0e1e5fe166496`; both council rounds complete, four actual independent roles per round, no remaining plan blockers. Implementation and final-candidate review pending. Native acceptance, software publication and deployed-site verification are not claimed.

### Source verification checkpoint

Baseline audit: ctutils0.4.2, one vulnerability RUSTSEC-2026-0385. Targeted resolver changed only ctutils to0.4.4 and its checksum. Advisory database commit `21d909e4c8bd4e14c7aea58bf980c881a0053ab1` (updated October24); candidate audit reports zero vulnerabilities, four unmaintained warnings, one glib unsoundness warning and one yanked chacha20 warning. No ignores or supported-stack removals.

`./scripts/check.sh all` passed on the repaired source: web/contracts/docs, Rust core/app/server, desktop including optimized updater-disabled assertion, live HTTP, and26 Chromium/WebKit end-to-end cases. Production JavaScript audit found no known vulnerabilities; locked metadata, credential-pattern scan and whitespace check passed. Initial docs formatting failure was fixed with repository Prettier, then the full gate reran successfully. Graphify code refresh and scoped dependency/security query succeeded with48 zero-node source warnings; generated graph is ignored and its AST/navigation evidence is not behavioral acceptance.

Private evidence: `/Users/umang/Documents/Codex/2026-10-13/new-chat/work/capo-2026-10-25/voyalier-*`. Final exact SHA, hosted checks and implementation council remain pending at this checkpoint. All0B native, keychain, provider, updater, PDF, VoiceOver and Windows installer acceptance holds remain. No release tag or publication. Next action: verify the exact PR candidate, then integrate only after current protected source checks and council gates pass; verify its documentation deployment separately.

### 26 December 2026 · 01:35 CST · 0A dependency integration checkpoint

CAPO MaR8Sd claimed 0A for the isolated `codex/voyalier-dependency-fixes-20261226`
worktree on `8735c90924375d10800c571c49b18060a504edaf`. The
[integration plan](2026-12-26-integrate-dependencies.md) reconciles the overlapping
dependency PRs. Original plan SHA-256
`4d405d00845d28ca7a6666b7a22b304f5b6e6e987d0dfc9ae486d0622b678bbb`.
Both plan rounds returned APPROVE_WITH_NITS from evidence, coverage, risk
and outcome. Confirmed the Cargo path from the failed job, checked the unchanged
harness list too, kept the parser macro resolution and tested both Rust minimums.

The source checkpoint passed frozen install, production and full pnpm audits,
Cargo audit, Rust 1.89 default and 1.90 desktop locked checks, the SVG fixture
on Node 24 and 26, lint and both affected suites (23 tests). Development lint
updates within existing ranges cleared the last two minimatch advisories.
Cargo has 11 warnings and zero vulnerabilities. Complete the full gate, both
implementation review rounds and current PR checks before integration.
The PR records the final head, checks and outcome.

Keep 0B open. Verify recovery on an installed Windows build, repeat restore on
macOS in isolation and qualify the packaged updater on the exact artifacts
before considering a release.

The first review of [PR 174](https://github.com/udhawan97/Voyalier/pull/174)
found four high advisories in the separately installed pnpm tool despite green
project checks. The amended plan covers seven version pins. Its SHA-256 is
`ca9393565772494f48c58dd0749e54eeadec816aa2f38480d2ce9be453b3f791`.
The amendment received APPROVE_WITH_NITS in all four roles, then APPROVE
in all four after separating the installer audit, static release checks and
post-merge docs verification. Recheck the revised candidate before merging.

The security job then exposed a separate bootstrap dependency. Its setup
action installed 11.7.0 before selecting the requested CLI. The updated plan
(SHA-256 `c432ce6ade9021b09b59396750537dfd3a88ed96a67cf6111a8a7c5a93b4f3dc`)
covers the three affected action references. The plan review returned
APPROVE_WITH_NITS from all four roles in round one. Evidence and risk
returned APPROVE_WITH_NITS in round two, coverage and outcome APPROVE.
Check the observed installer and final CLI separately on each hosted path.
