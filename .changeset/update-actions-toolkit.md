---
'@graphql-inspector/action': patch
---

Update `@actions/core` to `^2.0.3` and `@actions/github` to `^8.0.1`. They use `undici` 6 instead of `undici` 5,
which resolves its security advisories in the bundled action.
