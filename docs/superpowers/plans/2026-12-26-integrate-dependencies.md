# Integrate the dependency repairs on main

26 December 2026 · [Packet 0A](2026-10-20-scheduled-update-phases.md) · Base `8735c90924375d10800c571c49b18060a504edaf`

## Scope

Production pnpm audit reports 14 advisories and Cargo reports six vulnerabilities.
PRs #131, #132 and #144 are already in this base. Reuse the tested dependency selections
from the readiness work without its product, storage or release changes. PRs #135 and #173 retain
libsqlite3-sys 0.38.2. PR #173 already selects the target JSON and URL fixes.
PR #149 locks rusqlite 0.41.1 but leaves cookie 0.18.1, JSON and URL unchanged.
PR #167 retains Vite 8.3.3 and css-what 7. Leave those PRs and the overlapping
test work in #156 alone.

- Update the Cargo manifests and lock for bundled SQLite, cookies, URLs and JSON.
  Patch rustix for RUSTSEC-2026-0486 and keep unrelated lock entries stable.
  Restore the published updater per [ADR-0031](../../architecture/ADR-0031-updater-security-source-pin.md).
  Compare its Rust sources with the previous pin and verify Windows still resolves zip 9.
  The selected rusqlite and locked uuid require Rust 1.89. Align the workspace,
  README and getting-started guide. Apply only required Clippy rewrites with
  unchanged guards and evaluation order. Desktop stays at 1.90.
- Update pnpm resolutions, the PostCSS minimum and the docs Astro pin. Scope the selector pair per
  [ADR-0033](../../architecture/ADR-0033-docs-svg-selectors.md). Exercise inline styles
  on matching and nonmatching paths in the actual optimizer.
- Fix the two failing Today scenarios in the performance and planning workflow
  tests. Set only Date to the fixture's local November 3 noon and restore it after each case.
- Windows [job 145264789896](https://github.com/udhawan97/Voyalier/actions/runs/47396917980/job/145264789896)
  rejected a Cargo test executable in the package build directory.
  Validate the exact target, path, hash and harness list in the activation runner.
  Test allowed and rejected paths, junctions and the empty binary case in the shared desktop gate.

## Acceptance and rollback

Require frozen install, Node 24 and 26 SVG checks, both date tests, locked Rust
1.89 default and 1.90 desktop checks, production audit, high-severity full pnpm
audit, Cargo audit, locked metadata and the credential scan. Report remaining
warnings. Run `./scripts/check.sh all` with disposable data, refresh the graph,
query it and check the diff. Confirm actual Windows tests and optimized source
updater behavior on CI. Require two review rounds on the final candidate, a
current base and every check green before merge.

Verify main and the regular docs workflow. Keep installed Windows recovery,
isolated macOS restore and packaged updater verification separate. No application
release or migration. Revert the integrated change through review if it regresses
behavior and reopen affected advisories.
