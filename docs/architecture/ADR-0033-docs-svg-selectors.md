# ADR-0033 · Scope selector updates to the documentation optimizer

26 December 2026 · Build tooling

## Context

The documentation build reaches the CSS selector engine through Astro and SVGO 4.1.0. The current SVGO ranges select css-select 6 and css-what 7. Updating the lock within those ranges cannot move the selector engine to the newer DOM utilities.

## Decision

Limit the selector overrides to SVGO 4.1.0. Use css-select 7 with a compatible css-what 8 parser for both consumers. Keep the application and the optimizer on their existing APIs. Exercise the optimizer with selectors and embedded styles on the repository's supported Node versions. Require the normal production build and audit.

## Consequences

These versions cross the optimizer's declared major ranges. Remove the overrides once an upstream release selects compatible versions by default. Revert the change and retain the verification hold if selector matching, style preservation or module loading regresses.
