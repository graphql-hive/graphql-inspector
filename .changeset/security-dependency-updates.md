---
'@graphql-inspector/action': patch
'@graphql-inspector/cli': patch
---

Update dependencies to patched versions to resolve security advisories. No major versions changed.

- `@graphql-inspector/action`: `js-yaml` `^4.3.2` (from `^4.1.1`), `@actions/core` `^1.11.1` (from
  `^1.10.1`) and `@actions/github` `^6.0.1` (from `^6.0.0`). `@actions/github@6.0.0` used `undici`
  without declaring it as a dependency, so the version it loaded depended on how the package manager
  hoisted it; `6.0.1` declares it.
- `@graphql-inspector/cli`: `@babel/core` `^7.29.6` (from `^7.26.10`).
