---
'@graphql-inspector/action': patch
---

Remove the unused `probot`, `js-yaml` and `dataloader` dependencies. They were only used by GitHub App helpers
that nothing has called since the GitHub App was removed, and those helpers are deleted too.
