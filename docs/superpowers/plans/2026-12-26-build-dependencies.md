# Refresh build dependencies on the production readiness branch

26 December 2026 · Scheduled packet 0A · Base `66c6f25c6f3689956e8c133691ebe5d290885186`

The November audit covered a different advisory snapshot. Reproduce the current production and Rust audit findings on the existing branch. Preserve the current Rust minimums, SQLite and updater decisions, release checks and product behavior.

1. Move serde_json to the compatible 1.0.157 patch with Cargo. Upgrade Vite to 8.3.7 with Rolldown 1.2.18. Refresh the affected parser and semver patches with pnpm 11.7.0. Inspect both generated locks.
2. Apply [ADR 0033](../../architecture/ADR-0033-docs-svg-selectors.md) only if the docs optimizer still handles representative selectors and embedded style rules on supported Node. Check the processed SVG as well as a full documentation build.
3. Verify frozen installation, production and full JavaScript audits, RustSec, locked metadata, credential checks, `./scripts/check.sh all`, Graphify and the final diff. Use disposable data and loopback services. Verify the exact branch in hosted source CI. Keep any failing gate visible.
4. Roll back through a reviewed revert of the dependency change and keep publication on hold if compatibility fails. Installed recovery, updater, license and accessibility acceptance remain separate.
