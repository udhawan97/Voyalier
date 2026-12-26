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

## Amendment · audit the installer separately

The first PR run passed its project audits. The
[setup log](https://github.com/udhawan97/Voyalier/actions/runs/51917421788/job/160516466827)
also showed an npm warning while installing pnpm itself. An isolated lock for
pnpm 11.7.0 reproduced four high-severity advisories on that single package.
11.11.0 is the first v11 release outside all four reported ranges.

Change the root package manager and the six pnpm setup versions in CI, docs,
release and security hygiene together. Require an exact version-only diff,
actionlint, a clean isolated npm audit, a frozen install with the existing lock
and the full checks above on the revised head. Inspect the hosted installer logs.
Verify release pins statically and with the workflow fixtures. Do not dispatch a
release. Keep integration on hold if the patched tool cannot reproduce the build.

## Amendment · verify the setup action's own installer

The [security job](https://github.com/udhawan97/Voyalier/actions/runs/51919583277/job/160523408290)
first installed pnpm 11.7.0, then switched to the requested 11.11.0.
The older release and security action references have the same bootstrap lock.
Update those three action pins to the verified [v6.1.1 commit](https://github.com/pnpm/action-setup/commit/73e46992e05b19abd31f2f3c20e0e7370d762115).
The observed web bootstrap uses 11.28.10. Keep 11.11.0 as the project version.

Compare the three references and retain all other workflow content. Repeat
the checks above. In security, web and live HTTP logs verify the resolved action,
zero installer vulnerabilities and active pnpm. Check the docs job after merge.
Keep the same static-only boundary for the two release steps.
